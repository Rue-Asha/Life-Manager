import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';

async function loadConfig(ci: boolean) {
	vi.resetModules();
	vi.stubEnv('CI', ci ? '1' : undefined);
	return (await import('../playwright.config')).default;
}

afterEach(() => {
	vi.unstubAllEnvs();
});

// Runs one throwaway Playwright test under the repo config's CI retries and returns its JSON report.
async function runThrowaway(body: string) {
	const { retries } = await loadConfig(true);
	const dir = mkdtempSync(join(tmpdir(), 'lm-retry-'));
	try {
		symlinkSync(resolve('node_modules'), join(dir, 'node_modules'));
		writeFileSync(join(dir, 'playwright.config.ts'), `export default { testDir: '.', retries: ${retries} };\n`);
		writeFileSync(
			join(dir, 'retry.test.ts'),
			`import { expect, test } from '@playwright/test';\ntest('attempt', async ({}, testInfo) => { ${body} });\n`
		);
		const run = spawnSync(resolve('node_modules/.bin/playwright'), ['test', '--reporter=json'], {
			cwd: dir,
			env: { ...process.env, CI: '1' },
			encoding: 'utf8'
		});
		return { status: run.status, stderr: run.stderr, report: JSON.parse(run.stdout) };
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
}

test('Scenario: CI retries a failing e2e test once', async () => {
	const config = await loadConfig(true);

	expect(config.retries).toBe(1);
	expect(config.use?.trace).toBe('retain-on-failure');
});

test('Scenario: Local e2e runs do not retry', async () => {
	const config = await loadConfig(false);

	expect(config.retries).toBe(0);
});

test('Scenario: A test that passes on retry is flaky, not red', async () => {
	const run = await runThrowaway('expect(testInfo.retry).toBeGreaterThan(0);');

	expect(run.status, run.stderr).toBe(0);
	expect(run.report.suites[0].specs[0].tests[0].status).toBe('flaky');
	expect(run.report.stats.flaky).toBe(1);
}, 60_000);

test('Scenario: A test red twice stays red', async () => {
	const run = await runThrowaway('expect(testInfo.retry).toBe(-1);');

	expect(run.status, run.stderr).not.toBe(0);
	expect(run.report.suites[0].specs[0].tests[0].status).toBe('unexpected');
	expect(run.report.suites[0].specs[0].tests[0].results).toHaveLength(2);
	expect(run.report.stats.unexpected).toBe(1);
}, 60_000);

const e2eSources = () =>
	readdirSync('e2e')
		.filter((f) => f.endsWith('.ts'))
		.map((f) => [join('e2e', f), readFileSync(join('e2e', f), 'utf8')] as const);

test('Scenario: CI runs three workers, local runs two', async () => {
	expect((await loadConfig(true)).workers).toBe(3);
	expect((await loadConfig(false)).workers).toBe(2);
});

test('Scenario: Every e2e file uses the worker fixture', async () => {
	const config = await loadConfig(false);

	expect(config.webServer).toBeUndefined();
	for (const [file, source] of e2eSources().filter(([f]) => f.endsWith('.test.ts')))
		expect(source, file).toMatch(/import \{[^}]*\btest\b[^}]*\} from '\.\/fixtures(\.ts)?'/);
	for (const [file, source] of e2eSources().filter(([f]) => f !== join('e2e', 'fixtures.ts')))
		expect(source, file).not.toMatch(/import \{[^}]*\btest\b[^}]*\} from '(@playwright\/test|\.\/helpers(\.ts)?)'/);
});

// a setTimeout call that is not Playwright's test.setTimeout (a sleep, a timer or a race)
const sleeps = (source: string) => source.match(/(?<!test\.)\bsetTimeout\(/g) ?? [];

test('Scenario: No fixed waits in e2e', () => {
	expect(sleeps('await new Promise((r) => setTimeout(r, 100));\nrace([p, new Promise((r) => setTimeout(() => r(1), 10))]);')).toHaveLength(2);
	expect(sleeps('test.setTimeout(120_000);')).toEqual([]);
	for (const [file, source] of e2eSources()) {
		expect(source, file).not.toMatch(/waitForTimeout/);
		expect(source, file).not.toMatch(/networkidle/);
		expect(sleeps(source), file).toEqual([]);
	}
});

test('Scenario: No wall-clock timing in e2e', () => {
	for (const [file, source] of e2eSources()) {
		expect(source, file).not.toMatch(/Date\.now/);
		expect(source, file).not.toMatch(/performance\.now/);
	}
});

// every serial-mode call whose line above is not a comment
function serialWithoutReason(source: string): number[] {
	const lines = source.split('\n');
	return lines.flatMap((line, i) =>
		/describe\.configure\(\{[^}]*mode: 'serial'/.test(line) && !/^\s*(\/\/|\*|\/\*)/.test(lines[i - 1] ?? '') ? [i + 1] : []
	);
}

test('Scenario: Serial mode carries its reason', () => {
	const bare = `import { test } from './fixtures';\ntest.describe.configure({ mode: 'serial' });\n`;
	const reasoned = `import { test } from './fixtures';\n// each step builds on the sprint the last one started\ntest.describe.configure({ mode: 'serial' });\n`;

	expect(serialWithoutReason(bare)).toEqual([2]);
	expect(serialWithoutReason(reasoned)).toEqual([]);
	for (const [file, source] of e2eSources()) expect(serialWithoutReason(source), file).toEqual([]);
});

test('Scenario: Coverage recording survives a test that closes its page', () => {
	const dir = mkdtempSync(join(tmpdir(), 'cov-'));
	try {
		writeFileSync(join(dir, 'package.json'), '{"type":"module"}\n');
		writeFileSync(join(dir, 'playwright.config.ts'), `export default { testDir: '.', workers: 1 };\n`);
		writeFileSync(
			join(dir, 'closes.test.ts'),
			`import { test } from ${JSON.stringify(resolve('e2e/fixtures.ts'))};\n` +
				`test('closes its page', async ({ page }) => { await page.goto('about:blank'); await page.close(); });\n`
		);

		const run = spawnSync(resolve('node_modules/.bin/playwright'), ['test', '--config', join(dir, 'playwright.config.ts')], {
			env: { ...process.env, E2E_COVERAGE: join(dir, 'cov'), PORT: String(Number(process.env.PORT ?? 4173) + 7) },
			encoding: 'utf8'
		});

		expect(run.status, run.stdout + run.stderr).toBe(0);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
}, 60_000);
