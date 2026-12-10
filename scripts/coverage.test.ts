import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
// @ts-expect-error plain .mjs script, no declarations
import { convert } from './e2e-coverage.mjs';

const walk = (dir: string): string[] =>
	readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
		e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
	);

test('Scenario: The release build carries no sourcemaps', () => {
	const files = walk('build');
	expect(files.length).toBeGreaterThan(0);
	expect(files.filter((f) => f.endsWith('.map'))).toEqual([]);
});

test('Scenario: Coverage is not a CI gate', () => {
	for (const f of readdirSync('.github/workflows')) {
		const text = readFileSync(`.github/workflows/${f}`, 'utf8');
		expect(text, f).not.toMatch(/npm run coverage/);
	}
});

// one VLQ digit string per generated line: each segment is [generated column, source, source line, source column]
const vlq = (n: number) => {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
	let v = n < 0 ? (-n << 1) | 1 : n << 1;
	let out = '';
	do {
		let digit = v & 31;
		v >>>= 5;
		if (v > 0) digit |= 32;
		out += chars[digit];
	} while (v > 0);
	return out;
};

test('Scenario: Raw Chromium coverage maps to source files', () => {
	const dir = mkdtempSync(join(tmpdir(), 'cov-'));
	try {
		const code = 'one();\nif (a) {\n  two();\n}\nthree();\n';
		// generated line n maps to original src line n+10 of src/lib/a.ts; sources outside src/ are ignored
		const lines = code.split('\n').slice(0, 5);
		const mappings = lines.map((_, i) => vlq(0) + vlq(0) + vlq(i === 0 ? 10 : 1) + vlq(0)).join(';');
		const map = { version: 3, sources: ['../src/lib/a.ts'], names: [], mappings };
		const script = `${code}//# sourceMappingURL=a.js.map\n`;
		writeFileSync(join(dir, 'a.js'), script);
		writeFileSync(join(dir, 'a.js.map'), JSON.stringify(map));
		const start = code.indexOf('  two');
		const end = code.indexOf('}');
		const entries = [
			{
				url: 'http://localhost:4173/a.js',
				source: script,
				functions: [
					{
						functionName: '',
						isBlockCoverage: true,
						ranges: [
							{ startOffset: 0, endOffset: script.length, count: 1 },
							{ startOffset: start, endOffset: end, count: 0 }
						]
					}
				]
			}
		];
		const out = convert(entries, { resolve: (url: string) => join(dir, new URL(url).pathname), root: join(dir, '..') });
		const files = Object.keys(out);
		expect(files).toHaveLength(1);
		const file = out[files[0]];
		expect(file.path).toMatch(/src\/lib\/a\.ts$/);
		const status: Record<number, number> = {};
		for (const [id, s] of Object.entries<{ start: { line: number } }>(file.statementMap))
			status[s.start.line] = file.s[id];
		expect(status[11]).toBeGreaterThan(0);
		expect(status[12]).toBeGreaterThan(0);
		expect(status[13]).toBe(0);
		expect(status[15]).toBeGreaterThan(0);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});

const istanbul = (path: string, covered: number[], uncovered: number[]) => {
	const statementMap: Record<string, unknown> = {};
	const s: Record<string, number> = {};
	[...covered, ...uncovered].forEach((line, i) => {
		statementMap[i] = { start: { line, column: 0 }, end: { line, column: 1 } };
		s[i] = i < covered.length ? 1 : 0;
	});
	return { [path]: { path, statementMap, s, fnMap: {}, f: {}, branchMap: {}, b: {} } };
};

test('Scenario: Coverage diff names lines lost by a replacement', () => {
	const dir = mkdtempSync(join(tmpdir(), 'cov-'));
	try {
		const src = join(process.cwd(), 'src/lib/a.ts');
		const e2e = join(dir, 'e2e.json');
		const lost = join(dir, 'lost.json');
		const kept = join(dir, 'kept.json');
		writeFileSync(e2e, JSON.stringify(istanbul(src, [1, 2, 3], [4])));
		writeFileSync(lost, JSON.stringify(istanbul(src, [1, 3], [2, 4])));
		writeFileSync(kept, JSON.stringify(istanbul(src, [1, 2, 3, 4], [])));
		const run = (b: string) => spawnSync('node', ['scripts/coverage-diff.mjs', e2e, b], { encoding: 'utf8' });
		const red = run(lost);
		expect(red.status).toBe(1);
		expect(red.stdout.split('\n')).toContain('src/lib/a.ts:2');
		expect(red.stdout).not.toMatch(/src\/lib\/a\.ts:[134]\b/);
		const green = run(kept);
		expect(green.status, green.stdout + green.stderr).toBe(0);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});

test('Scenario: Coverage baselines are path-independent', () => {
	const dir = mkdtempSync(join(tmpdir(), 'cov-'));
	try {
		const e2e = join(dir, 'e2e.json');
		const lost = join(dir, 'lost.json');
		const kept = join(dir, 'kept.json');
		writeFileSync(e2e, JSON.stringify(istanbul('/work/wt-a/src/lib/a.ts', [1, 2, 3], [4])));
		writeFileSync(lost, JSON.stringify(istanbul('/work/wt-b/src/lib/a.ts', [1, 3], [2, 4])));
		writeFileSync(kept, JSON.stringify(istanbul('/work/wt-b/src/lib/a.ts', [1, 2, 3, 4], [])));
		const run = (b: string) => spawnSync('node', ['scripts/coverage-diff.mjs', e2e, b], { encoding: 'utf8' });
		const red = run(lost);
		expect(red.status, red.stdout + red.stderr).toBe(1);
		expect(red.stdout.split('\n')).toContain('src/lib/a.ts:2');
		const green = run(kept);
		expect(green.status, green.stdout + green.stderr).toBe(0);
		expect(green.stdout).toContain('no lost lines');
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});

test('Scenario: Coverage diff ignores dependency files', () => {
	const dir = mkdtempSync(join(tmpdir(), 'cov-'));
	try {
		const e2e = join(dir, 'e2e.json');
		const other = join(dir, 'other.json');
		writeFileSync(e2e, JSON.stringify(istanbul('/x/node_modules/pkg/src/index.js', [1, 2], [])));
		writeFileSync(other, JSON.stringify(istanbul('/x/node_modules/pkg/src/other.js', [1], [])));
		const run = spawnSync('node', ['scripts/coverage-diff.mjs', e2e, other], { encoding: 'utf8' });
		expect(run.status, run.stdout + run.stderr).toBe(0);
		expect(run.stdout).not.toContain('src/index.js');
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});
