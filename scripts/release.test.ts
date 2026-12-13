import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const root = mkdtempSync(join(tmpdir(), 'release-test-'));
afterAll(() => rmSync(root, { recursive: true, force: true }));

const checkTag = resolve('scripts/release/check-tag.sh');

const git = (cwd: string, ...args: string[]) => {
	const run = spawnSync('git', args, { cwd, encoding: 'utf8' });
	if (run.status !== 0) throw new Error(`git ${args.join(' ')}: ${run.stderr}`);
	return run.stdout.trim();
};

// a work clone whose origin/main holds one commit with `version`, plus a feature branch commit that origin/main lacks
function fixture(version: string) {
	const dir = mkdtempSync(join(root, 'repo-'));
	git(dir, 'init', '-q', '--bare', 'origin');
	const work = join(dir, 'work');
	git(dir, 'clone', '-q', 'origin', 'work');
	git(work, 'config', 'user.email', 't@example.com');
	git(work, 'config', 'user.name', 't');
	git(work, 'checkout', '-q', '-b', 'main');
	writeFileSync(join(work, 'package.json'), JSON.stringify({ name: 'app', version }));
	git(work, 'add', 'package.json');
	git(work, 'commit', '-q', '-m', 'release');
	git(work, 'push', '-q', 'origin', 'main');
	const onMain = git(work, 'rev-parse', 'HEAD');
	git(work, 'checkout', '-q', '-b', 'feature');
	writeFileSync(join(work, 'extra.txt'), 'x');
	git(work, 'add', 'extra.txt');
	git(work, 'commit', '-q', '-m', 'feature');
	const onFeature = git(work, 'rev-parse', 'HEAD');
	git(work, 'fetch', '-q', '--no-tags', 'origin', 'main');
	return { work, onMain, onFeature };
}

const run = (cwd: string, tag: string, sha: string) =>
	spawnSync('bash', [checkTag, tag, sha], { cwd, encoding: 'utf8' });

describe('check-tag', () => {
	it("Scenario: A tag that doesn't match the version fails", () => {
		const { work, onMain } = fixture('0.4.2');
		const result = run(work, 'v0.9.9', onMain);
		expect(result.status).not.toBe(0);
		expect(result.stderr + result.stdout).toContain('check-tag: v0.9.9 does not match package.json version 0.4.2');
	});

	it('Scenario: A tag on a feature branch fails', () => {
		const { work, onFeature } = fixture('0.4.2');
		const result = run(work, 'v0.4.2', onFeature);
		expect(result.status).not.toBe(0);
		expect(result.stderr + result.stdout).toContain(`check-tag: v0.4.2 (${onFeature}) is not on origin/main`);
	});

	it('Scenario: A matching tag on main passes', () => {
		const { work, onMain } = fixture('0.4.2');
		const result = run(work, 'v0.4.2', onMain);
		expect(result.status).toBe(0);
	});
});

const smoke = resolve('scripts/release/smoke.sh');

const freePort = () =>
	new Promise<number>((done) => {
		const probe = createServer().listen(0, '127.0.0.1', () => {
			const { port } = probe.address() as { port: number };
			probe.close(() => done(port));
		});
	});

// a stand-in for the unpacked tarball: build/index.js reads PORT, HOST and DATABASE_PATH like adapter-node does
function app(body: string) {
	const dir = mkdtempSync(join(root, 'app-'));
	mkdirSync(join(dir, 'build'));
	writeFileSync(join(dir, 'build', 'index.js'), body);
	return dir;
}

const record = (dir: string) => `
const { writeFileSync } = require('node:fs');
writeFileSync(${JSON.stringify(join(dir, 'seen.json'))}, JSON.stringify({ pid: process.pid, env: process.env }));
`;

const serving = (dir: string, status: number) =>
	record(dir) +
	`require('node:http').createServer((req, res) => {
	res.statusCode = req.url === '/healthz' ? ${status} : 404;
	res.end('x');
}).listen(Number(process.env.PORT), process.env.HOST, () => console.log('fixture listening'));`;

const runSmoke = async (dir: string, extra: Record<string, string | undefined> = {}) => {
	const tmp = mkdtempSync(join(root, 'tmp-'));
	const port = await freePort();
	const result = spawnSync('bash', [smoke, dir], {
		encoding: 'utf8',
		env: { ...process.env, SMOKE_PORT: String(port), SMOKE_TIMEOUT: '5', TMPDIR: tmp, ...extra }
	});
	return { ...result, tmp, port, out: result.stdout + result.stderr };
};

const seen = (dir: string) => JSON.parse(readFileSync(join(dir, 'seen.json'), 'utf8'));

describe('smoke', () => {
	it('Scenario: A booting tarball passes the smoke', async () => {
		const dir = app('');
		writeFileSync(join(dir, 'build', 'index.js'), serving(dir, 200));
		const result = await runSmoke(dir);
		expect(result.out).toContain('smoke: ok');
		expect(result.status).toBe(0);
		const { pid, env } = seen(dir);
		expect(env.HOST).toBe('127.0.0.1');
		expect(env.PORT).toBe(String(result.port));
		expect(() => process.kill(pid, 0)).toThrow();
	});

	it('Scenario: A server that never comes up fails the smoke', async () => {
		const exits = app('console.log("fixture boom"); process.exit(3);');
		const early = await runSmoke(exits);
		expect(early.status).not.toBe(0);
		expect(early.out).toContain('fixture boom');

		const sick = app('');
		writeFileSync(join(sick, 'build', 'index.js'), serving(sick, 500));
		const started = Date.now();
		const late = await runSmoke(sick, { SMOKE_TIMEOUT: '2' });
		expect(late.status).not.toBe(0);
		expect(late.out).toContain('fixture listening');
		expect(Date.now() - started).toBeLessThan(8000);
		expect(() => process.kill(seen(sick).pid, 0)).toThrow();
	});

	it('Scenario: The smoke defaults to port 3000 and a 60 s timeout', async () => {
		const booted = app('');
		writeFileSync(join(booted, 'build', 'index.js'), record(booted) + 'process.exit(3);');
		await runSmoke(booted, { SMOKE_PORT: undefined });
		expect(seen(booted).env.PORT).toBe('3000');

		// bash imports SECONDS from the environment, so a server that never answers is judged at its 60 s limit within seconds
		const silent = app('');
		writeFileSync(join(silent, 'build', 'index.js'), 'setInterval(() => {}, 1000);');
		const result = await runSmoke(silent, { SMOKE_TIMEOUT: undefined, SECONDS: '57' });
		expect(result.status).not.toBe(0);
		expect(result.out).toContain('within 60s');
	});

	it('Scenario: The database path is always explicit', async () => {
		const dir = app('');
		writeFileSync(join(dir, 'build', 'index.js'), serving(dir, 200));
		const result = await runSmoke(dir, { DATABASE_PATH: '/should/be/ignored.db' });
		expect(result.status).toBe(0);
		const path: string = seen(dir).env.DATABASE_PATH;
		expect(path.startsWith(result.tmp + '/')).toBe(true);
		expect(path.endsWith('.db')).toBe(true);
		expect(existsSync(dirname(path))).toBe(false);
	});
});
