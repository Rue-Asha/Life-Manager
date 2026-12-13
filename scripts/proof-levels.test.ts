import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { scripts: Record<string, string> };
const gate = readFileSync('.github/workflows/gate.yml', 'utf8');
const nightly = readFileSync('.github/workflows/nightly.yml', 'utf8');
const agents = readFileSync('AGENTS.md', 'utf8');

const grepInvert = (text: string) => text.match(/--grep-invert\s+(\S+)/)?.[1];

function reachedPlaywrightCall(script: string): string {
	const calls = [script];
	for (const [, name] of script.matchAll(/npm run ([\w:-]+)/g)) {
		if (name !== 'proof') calls.push(pkg.scripts[name] ?? '');
	}
	return calls.join(' && ');
}

describe('proof levels', () => {
	it('Scenario: Local proof:full skips nightly tests like the PR gate', () => {
		const gateFilter = grepInvert(gate);
		expect(gateFilter).toBe('@nightly');
		expect(grepInvert(pkg.scripts['proof:full'])).toBe(gateFilter);
		expect(reachedPlaywrightCall(pkg.scripts['proof:full'])).toContain('playwright test');
		expect(pkg.scripts['test:e2e']).not.toContain('--grep-invert');
		expect(pkg.scripts['coverage:e2e']).not.toContain('--grep-invert');
	});

	it('Scenario: Nightly keeps running every tier', () => {
		expect(nightly).toContain('test:e2e');
		expect(nightly).not.toContain('--grep-invert');
	});

	it('Scenario: The web Harness declares proof-full-skip', () => {
		const harness = agents.split(/^## Harness$/m)[1]?.split(/^## /m)[0] ?? '';
		const line = harness.match(/^- proof-full-skip: (.+)$/m);
		expect(line).not.toBeNull();
		const globs = line![1].split(',').map((g) => g.trim().replace(/^`|`$/g, ''));
		expect(globs.length).toBeGreaterThan(0);
		const toRe = (g: string) =>
			new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
		const probes = ['src/lib/a.ts', 'src/routes/+page.svelte', 'src/lib/styles/x.css', 'e2e/a.test.ts', 'e2e/helpers.ts', 'e2e/fixtures.ts'];
		for (const p of probes) {
			expect(
				globs.some((g) => toRe(g).test(p)),
				p
			).toBe(false);
		}
		expect(globs.some((g) => toRe(g).test('src/lib/a.test.ts'))).toBe(true);
	});
});
