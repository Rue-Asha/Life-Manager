import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// only a line that starts with the call: a fixture string quoted inside another test does not count
const TITLE = /^[ \t]*(?:test|it)(?:\.\w+)*\(\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`)/gm;

// title tags route a test to a project or tier; the spec names the test without them
const untagged = (title: string) => title.replace(/\s+@(?:phone|both|smoke|nightly)\b/g, '');

function titlesIn(source: string): string[] {
	return [...source.matchAll(TITLE)].map((m) => untagged((m[1] ?? m[2] ?? m[3]).replace(/\\(['"`\\])/g, '$1')));
}

// a spec-named test may sit in any tier: e2e/, src/**/*.test.ts or scripts/*.test.ts
function testFiles(): string[] {
	const e2e = readdirSync('e2e').filter((f) => f.endsWith('.ts')).map((f) => join('e2e', f));
	const src = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.test.ts')).map((f) => join('src', f));
	const scripts = readdirSync('scripts').filter((f) => f.endsWith('.test.ts')).map((f) => join('scripts', f));
	return [...e2e, ...src, ...scripts];
}

const allTitles = () => new Set(testFiles().flatMap((file) => titlesIn(readFileSync(file, 'utf8'))));

function listed(): { file: string; title: string }[] {
	return readdirSync('scripts/spec-tests')
		.filter((f) => f.endsWith('.txt'))
		.flatMap((f) =>
			readFileSync(join('scripts/spec-tests', f), 'utf8')
				.split('\n')
				.filter(Boolean)
				.map((title) => ({ file: f, title }))
		);
}

describe('spec-named tests', () => {
	it('Scenario: Every spec-named e2e test still exists', () => {
		const names = listed();
		expect(names.length).toBeGreaterThan(0);
		for (const { file, title } of names) expect(title, file).toBe(untagged(title));
		const titles = allTitles();
		expect(names.filter(({ title }) => !titles.has(title))).toEqual([]);
	});

	it('Scenario: A tagged or moved test still counts', () => {
		const tagged = `test('Scenario: Menu opens @phone', async ({ page }) => {});\ntest.describe('x', () => {\n\ttest("Scenario: Wide grid @nightly", async () => {});\n});\n`;
		const moved = `describe('menu', () => {\n\tit('Scenario: Menu closes on Escape', () => {});\n});\n`;

		expect(titlesIn(tagged)).toEqual(['Scenario: Menu opens', 'x', 'Scenario: Wide grid']);
		expect(titlesIn(moved)).toContain('Scenario: Menu closes on Escape');
		const fixture = "const source = `test('Scenario: Only in a string', () => {});`;\ntest('Scenario: A real test', () => {});\n";
		expect(titlesIn(fixture)).toEqual(['Scenario: A real test']);
		expect(testFiles()).toContain(join('scripts', 'spec-tests.test.ts'));
		expect(testFiles().filter((f) => f.startsWith('src')).length).toBeGreaterThan(0);
	});
});
