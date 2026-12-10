import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { assertPortFree, removeStale, serverEnv, waitForHealthy, workerDb, workerPort, workerProtonDir } from './e2e-server';

let dir: string;
let http: Server | undefined;

beforeEach(() => {
	dir = mkdtempSync(join(tmpdir(), 'lm-e2e-server-'));
});

afterEach(() => {
	http?.close();
	http = undefined;
	rmSync(dir, { recursive: true, force: true });
});

function listen(status: () => number): Promise<number> {
	return new Promise((done) => {
		http = createServer((_, res) => res.writeHead(status()).end('ok')).listen(0, () => done((http!.address() as { port: number }).port));
	});
}

const closed = (server: Server) => new Promise((done) => server.close(done));

test('Scenario: A replacement worker starts on its own port', () => {
	const port = workerPort(4500, 3);
	const env = serverEnv(port, workerDb('.e2e', port), workerProtonDir('.e2e', port));

	expect(port).toBe(4503);
	expect(env).toEqual({
		PORT: '4503',
		PROTOCOL_HEADER: 'x-forwarded-proto',
		DATABASE_PATH: resolve('.e2e/4503.db'),
		LM_TEST: '1',
		FAKE_PROTON_DIR: resolve('.e2e/4503-proton')
	});
});

test('Scenario: A stale worker database is removed', () => {
	const e2e = join(dir, '.e2e');
	const db = workerDb(e2e, 4501);
	const proton = workerProtonDir(e2e, 4501);
	mkdirSync(join(proton, 'calendars'), { recursive: true });
	writeFileSync(join(proton, 'state.json'), '{}');
	for (const suffix of ['', '-wal', '-shm']) writeFileSync(db + suffix, 'old');
	writeFileSync(workerDb(e2e, 4502), 'other worker');
	mkdirSync(workerProtonDir(e2e, 4502));
	writeFileSync(join(workerProtonDir(e2e, 4502), 'state.json'), '{}');

	removeStale(db, proton);

	for (const suffix of ['', '-wal', '-shm']) expect(existsSync(db + suffix), suffix).toBe(false);
	expect(readdirSync(proton)).toEqual([]);
	expect(existsSync(workerDb(e2e, 4502))).toBe(true);
	expect(readdirSync(workerProtonDir(e2e, 4502))).toEqual(['state.json']);
});

test('Scenario: A stale worker database is removed, even when the directory is new', () => {
	const e2e = join(dir, 'fresh', '.e2e');

	removeStale(workerDb(e2e, 4501), workerProtonDir(e2e, 4501));

	expect(existsSync(e2e)).toBe(true);
	expect(readdirSync(workerProtonDir(e2e, 4501))).toEqual([]);
});

test("Scenario: Tests wait until the worker's server answers", async () => {
	let answers = 0;
	const port = await listen(() => (++answers < 3 ? 503 : 200));

	await waitForHealthy(`http://127.0.0.1:${port}/healthz`, { timeoutMs: 5000, intervalMs: 10, output: () => '' });

	expect(answers).toBe(3);
});

test("Scenario: Tests wait until the worker's server answers, and a silent one fails with its output", async () => {
	const port = await listen(() => 200);
	await closed(http!);

	await expect(
		waitForHealthy(`http://127.0.0.1:${port}/healthz`, { timeoutMs: 200, intervalMs: 10, output: () => 'Error: no such table' })
	).rejects.toThrow(/did not answer.*no such table/s);
});

test('Scenario: A taken port is refused', async () => {
	const port = await listen(() => 200);

	await expect(assertPortFree(port)).rejects.toThrow(new RegExp(`port ${port} is already taken`));
	await closed(http!);
	await expect(assertPortFree(port)).resolves.toBeUndefined();
});

test("Scenario: A taken port is refused, and a foreign server's answer is not taken for the worker's own", async () => {
	const port = await listen(() => 200);

	await expect(
		waitForHealthy(`http://127.0.0.1:${port}/healthz`, {
			timeoutMs: 200,
			intervalMs: 10,
			output: () => 'Error: EADDRINUSE',
			ready: () => false
		})
	).rejects.toThrow(/did not answer.*EADDRINUSE/s);
});
