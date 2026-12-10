import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { beforeAll, describe, expect, test } from 'vitest';

type Listed = { title: string; file: string; project: string };

let listed: Listed[] = [];
let nightlyOnly: Listed[] = [];
let nightlyExcluded: Listed[] = [];
let smokeOnly: Listed[] = [];

// each list spawns playwright, which is slow on a cold runner
const SPAWN_TIMEOUT = 120_000;

// the full title path (describe titles and the test title), as the projects' grep sees it
function list(...args: string[]): Listed[] {
	const out = execFileSync('node_modules/.bin/playwright', ['test', '--list', '--reporter=json', '--pass-with-no-tests', ...args], {
		encoding: 'utf8',
		maxBuffer: 64 * 1024 * 1024
	});
	type Suite = { title: string; suites?: Suite[]; specs?: { title: string; file: string; tests: { projectName: string }[] }[] };
	const found: Listed[] = [];
	const walk = (suite: Suite, path: string[]) => {
		for (const spec of suite.specs ?? [])
			for (const t of spec.tests) found.push({ title: [...path, spec.title].join(' '), file: spec.file, project: t.projectName });
		for (const s of suite.suites ?? []) walk(s, s.title.endsWith('.ts') ? path : [...path, s.title]);
	};
	for (const s of (JSON.parse(out) as { suites: Suite[] }).suites) walk(s, []);
	return found;
}

beforeAll(() => {
	listed = list();
	nightlyOnly = list('--grep', '@nightly');
	nightlyExcluded = list('--grep-invert', '@nightly');
	smokeOnly = list('--grep', '@smoke');
}, SPAWN_TIMEOUT);

const projectsOf = (title: string) => listed.filter((t) => t.title === title).map((t) => t.project).sort();
const titles = (tag: RegExp) => [...new Set(listed.filter((t) => tag.test(t.title)).map((t) => t.title))];

type Block = { title: string; start: number; end: number };
type Found = { title: string; tags: string; body: string; uses: string[] };

// a block opened at `start` with this indentation closes on the first later line that starts with `})` at the same indentation
function blockEnd(lines: string[], start: number, indent: string): number {
	const end = lines.findIndex((line, j) => j > start && line.startsWith(`${indent}})`));
	return end === -1 ? lines.length - 1 : end;
}

// Static rules read test sources: each test with its title, the titles of the describes around it, its body and the
// `test.use` lines that reach it (file level or an enclosing describe).
function testsIn(source: string): Found[] {
	const lines = source.split('\n');
	const opening = /^(\t*)test(\.describe)?(?:\.(?:only|skip|fixme|fail|serial|parallel))?\(\s*(['"`])((?:\\.|(?!\3).)*)\3/;
	const describes: Block[] = [];
	const tests: Block[] = [];
	lines.forEach((line, i) => {
		const m = line.match(opening);
		if (!m) return;
		const block = { title: m[4], start: i, end: blockEnd(lines, i, m[1]) };
		if (m[2]) describes.push(block);
		else tests.push(block);
	});
	const uses = lines.flatMap((line, i) => (/^\t*test\.use\(/.test(line) ? [{ line, at: i }] : []));
	const around = (at: number) => describes.filter((d) => d.start < at && at <= d.end);
	return tests.map((t) => {
		const outer = around(t.start);
		return {
			title: t.title,
			tags: [...outer.map((d) => d.title), t.title].join(' '),
			body: lines.slice(t.start, t.end + 1).join('\n'),
			uses: uses
				.filter((u) => {
					const scope = around(u.at);
					return scope.length === 0 || outer.includes(scope[scope.length - 1]);
				})
				.map((u) => u.line)
		};
	});
}

const PHONE = 768;

// the widths a list literal holds: the first number of each pair in `[[w, h], …]`, `width:` in `[{ width, … }, …]`,
// otherwise every number
function widthsOf(list: string): number[] {
	const pick = list.trimStart().startsWith('[[') ? /\[\s*(\d+)/g : /width:/.test(list) ? /width:\s*(\d+)/g : /\b(\d{3,4})\b/g;
	return [...list.matchAll(pick)].map((m) => Number(m[1]));
}

// the viewport sizes a test loops over (a loop whose first line sets the viewport): a literal list or a named list
// declared in the file
function loopSizes(body: string, source: string): number[] | null {
	const sizes = /(?: as const)?\) \{\n\s*await page\.setViewportSize\(/.source;
	const literal = body.match(new RegExp(`for \\(const [^\\n]*? of (\\[[^\\n]*\\]|\\[\\n[\\s\\S]*?\\n\\t*\\])${sizes}`))?.[1];
	if (literal) return widthsOf(literal);
	const name = body.match(new RegExp(`for \\(const [^\\n]*? of (\\w+)${sizes}`))?.[1];
	const declared = name && source.match(new RegExp(`const ${name}\\s*(?::[^=\\n]+)?=\\s*(\\[[\\s\\S]*?\\])(?: as const)?;`))?.[1];
	return declared ? widthsOf(declared) : null;
}

const phoneDependent = /\bposture\(|\bisMobile\b|\bhasTouch\b|project\.name|projectName/;
const phoneUse = (use: string) => /\b(?:isMobile|hasTouch):\s*(?!false\b)\S/.test(use) || [...use.matchAll(/width:\s*(\d+)/g)].some((m) => Number(m[1]) < PHONE);

function narrowViewport(t: Found, source: string): boolean {
	if (!/setViewportSize/.test(t.body)) return false;
	const widths = [...[...t.body.matchAll(/width:\s*(\d+)/g)].map((m) => Number(m[1])), ...(loopSizes(t.body, source) ?? [])];
	return widths.some((w) => w < PHONE);
}

function untaggedPhoneDependent(source: string): string[] {
	return testsIn(source)
		.filter((t) => !/@phone\b|@both\b|@nightly\b/.test(t.tags))
		.filter((t) => phoneDependent.test(t.body) || t.uses.some(phoneUse) || narrowViewport(t, source))
		.map((t) => t.title);
}

function smokeAndNightly(source: string): string[] {
	return testsIn(source)
		.filter((t) => /@smoke\b/.test(t.tags) && /@nightly\b/.test(t.tags))
		.map((t) => t.title);
}

function phoneAndBoth(source: string): string[] {
	return testsIn(source)
		.filter((t) => /@phone\b/.test(t.tags) && /@both\b/.test(t.tags))
		.map((t) => t.title);
}

// a test that sets viewport sizes inside a loop over four or more sizes
function sizeMatrixWithoutNightly(source: string): string[] {
	return testsIn(source)
		.filter((t) => !/@nightly\b/.test(t.tags) && /setViewportSize/.test(t.body))
		.filter((t) => (loopSizes(t.body, source)?.length ?? 0) >= 4)
		.map((t) => t.title);
}

// In a file with phone tests, a `test.use` viewport or a hook that sets one unconditionally would run them at that size
// instead of the phone project's; returns those lines (1-based).
function viewportOverrides(source: string): number[] {
	if (!testsIn(source).some((t) => /@phone\b|@both\b/.test(t.tags))) return [];
	const lines = source.split('\n');
	const hooks = lines.flatMap((line, i) => {
		const m = line.match(/^(\t*)test\.(?:beforeEach|beforeAll)\(/);
		return m ? [{ start: i, end: blockEnd(lines, i, m[1]) }] : [];
	});
	return lines.flatMap((line, i) => {
		const inHook = hooks.some((h) => h.start < i && i < h.end);
		const sets = (/^\t*test\.use\(/.test(line) && /\bviewport:/.test(line)) || (inHook && /setViewportSize/.test(line) && !/posture\(/.test(line));
		return sets ? [i + 1] : [];
	});
}

const e2eSources = () =>
	readdirSync('e2e')
		.filter((f) => f.endsWith('.test.ts'))
		.map((f) => ({ file: `e2e/${f}`, source: readFileSync(`e2e/${f}`, 'utf8') }));

describe('project routing', () => {
	test('Scenario: Untagged tests run on desktop only', () => {
		const untagged = listed.filter((t) => !/@phone\b|@both\b/.test(t.title));

		expect(untagged.length).toBeGreaterThan(0);
		for (const t of untagged) expect(projectsOf(t.title), t.title).not.toContain('phone');
		for (const t of untagged) expect(t.project, t.title).toBe('desktop');
		expect(projectsOf('Scenario: Built app serves a page in e2e @smoke')).toEqual(['desktop']);
	});

	test('Scenario: Phone tests run on the phone only', () => {
		const tagged = listed.filter((t) => /@phone\b/.test(t.title));

		expect(tagged.length).toBeGreaterThan(0);
		for (const t of tagged) expect(t.project, t.title).toBe('phone');

		const hook = `test.beforeEach(async ({ page }) => {\n\tawait page.setViewportSize({ width: 1280, height: 800 });\n});\n\ntest('Scenario: Sheet @phone', async () => {});\n`;
		const desktopOnly = hook.replace("\tawait page.setViewportSize", "\tif (posture(page) === 'desktop') await page.setViewportSize");
		const fileUse = `test.use({ viewport: { width: 1280, height: 800 } });\n\ntest('Scenario: Sheet @both', async () => {});\n`;
		expect(viewportOverrides(hook)).toEqual([2]);
		expect(viewportOverrides(desktopOnly)).toEqual([]);
		expect(viewportOverrides(fileUse)).toEqual([1]);
		expect(viewportOverrides(fileUse.replace(' @both', ''))).toEqual([]);
		for (const { file, source } of e2eSources()) expect(viewportOverrides(source), file).toEqual([]);
	});

	test('Scenario: Tests tagged both run in both projects', () => {
		const both = titles(/@both\b/);

		expect(both.length).toBeGreaterThan(0);
		for (const title of both) expect(projectsOf(title), title).toEqual(['desktop', 'phone']);
	});
});

describe('tag guards', () => {
	test('Scenario: A phone-dependent test without a tag fails the guard', () => {
		const bad = `test('Scenario: Menu', async ({ page }) => {\n\tif (posture(page) === 'phone') await tap();\n});\n`;
		const good = bad.replace('Menu', 'Menu @both');
		const byProject = `test('Scenario: Skip', async ({ page }, info) => {\n\tconst t = info.project.name === 'phone';\n});\n`;
		const narrow = `test('Scenario: Pill bar', async ({ page }) => {\n\tawait page.setViewportSize({ width: 375, height: 812 });\n});\n`;
		const wide = `test('Scenario: Board', async ({ page }) => {\n\tawait page.setViewportSize({ width: 1100, height: 700 });\n});\n`;
		const looped = `test('Scenario: Both postures', async ({ page }) => {\n\tfor (const [width, height] of [[375, 812], [1280, 900]]) {\n\t\tawait page.setViewportSize({ width, height });\n\t}\n});\n`;
		const fileUse = `test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });\n\ntest('Scenario: Tap', async ({ page }) => {});\n`;
		const describeUse = `test.describe('on the phone', () => {\n\ttest.use({ viewport: { width: 375, height: 812 } });\n\n\ttest('Scenario: Sheet', async ({ page }) => {});\n});\n\ntest('Scenario: Desk', async ({ page }) => {});\n`;
		const describeTagged = describeUse.replace("'on the phone'", "'on the phone @phone'");
		const desktopUse = `test.describe('wide', () => {\n\ttest.use({ hasTouch: false, isMobile: false });\n\n\ttest('Scenario: Wide', async ({ page }) => {});\n});\n`;
		const matrix = `test('Scenario: Widths @nightly', async ({ page }) => {\n\tfor (const width of [320, 390, 768, 1280]) {\n\t\tawait page.setViewportSize({ width, height: 900 });\n\t}\n});\n`;

		expect(untaggedPhoneDependent(bad)).toEqual(['Scenario: Menu']);
		expect(untaggedPhoneDependent(byProject)).toEqual(['Scenario: Skip']);
		expect(untaggedPhoneDependent(good)).toEqual([]);
		expect(untaggedPhoneDependent(narrow)).toEqual(['Scenario: Pill bar']);
		expect(untaggedPhoneDependent(wide)).toEqual([]);
		expect(untaggedPhoneDependent(looped)).toEqual(['Scenario: Both postures']);
		expect(untaggedPhoneDependent(fileUse)).toEqual(['Scenario: Tap']);
		expect(untaggedPhoneDependent(describeUse)).toEqual(['Scenario: Sheet']);
		expect(untaggedPhoneDependent(describeTagged)).toEqual([]);
		expect(untaggedPhoneDependent(desktopUse)).toEqual([]);
		expect(untaggedPhoneDependent(matrix)).toEqual([]);
		for (const { file, source } of e2eSources()) expect(untaggedPhoneDependent(source), file).toEqual([]);
	});

	test('Scenario: A test tagged phone and both fails the guard', () => {
		const bad = `test('Scenario: Both @phone @both', async () => {});\ntest('Scenario: Fine @both', async () => {});\n`;
		const nested = `test.describe('on the phone @phone', () => {\n\ttest('Scenario: Nested @both', async () => {});\n});\n`;

		expect(phoneAndBoth(bad)).toEqual(['Scenario: Both @phone @both']);
		expect(phoneAndBoth(nested)).toEqual(['Scenario: Nested @both']);
		for (const { file, source } of e2eSources()) expect(phoneAndBoth(source), file).toEqual([]);
	});
});

describe('tiers', () => {
	test('Scenario: A test tagged smoke and nightly fails the guard', () => {
		const bad = `test('Scenario: Both @smoke @nightly', async () => {});\ntest('Scenario: Fine @nightly', async () => {});\n`;

		expect(smokeAndNightly(bad)).toEqual(['Scenario: Both @smoke @nightly']);
		for (const { file, source } of e2eSources()) expect(smokeAndNightly(source), file).toEqual([]);
	});

	test('Scenario: Long matrix tests are tagged nightly', () => {
		const bad = `test('Scenario: Widths', async ({ page }) => {\n\tfor (const [width, height] of [[320, 640], [390, 844], [768, 1024], [1280, 800]]) {\n\t\tawait page.setViewportSize({ width, height });\n\t}\n});\n`;
		const good = bad.replace('Widths', 'Widths @nightly');
		const two = bad.replace(', [768, 1024], [1280, 800]', '');
		const named = `const widths = [320, 390, 768, 1280];\ntest('Scenario: Named', async ({ page }) => {\n\tfor (const width of widths) {\n\t\tawait page.setViewportSize({ width, height: 800 });\n\t}\n});\n`;

		expect(sizeMatrixWithoutNightly(bad)).toEqual(['Scenario: Widths']);
		expect(sizeMatrixWithoutNightly(good)).toEqual([]);
		expect(sizeMatrixWithoutNightly(two)).toEqual([]);
		expect(sizeMatrixWithoutNightly(named)).toEqual(['Scenario: Named']);
		expect(sizeMatrixWithoutNightly(named.replace('Named', 'Named @nightly'))).toEqual([]);
		for (const { file, source } of e2eSources()) expect(sizeMatrixWithoutNightly(source), file).toEqual([]);
		expect(nightlyOnly.map((t) => t.title)).toContain('Scenario: No horizontal page scroll from 320 to 1920 @nightly');
		expect(nightlyOnly.filter((t) => t.file === 'a11y-floor.test.ts').map((t) => t.project)).toEqual(['desktop']);
		const withoutNightly = nightlyExcluded.map((t) => t.title);
		expect(withoutNightly).toContain('Scenario: Core pages do not scroll sideways @both');
		expect(nightlyOnly.map((t) => t.title)).not.toContain('Scenario: Core pages do not scroll sideways @both');
		expect(withoutNightly.filter((title) => /@nightly\b/.test(title))).toEqual([]);
	});

	test('Scenario: Critical journeys are tagged smoke', () => {
		const smoke = smokeOnly.map((t) => `${t.file} ${t.title}`);

		for (const file of ['journey.test.ts', 'uni-journey.test.ts', 'project-journey.test.ts']) {
			const inFile = listed.filter((t) => t.file === file);
			expect(inFile.length, file).toBeGreaterThan(0);
			for (const t of inFile) expect(smoke, `${file} ${t.title}`).toContain(`${t.file} ${t.title}`);
		}
		expect(smoke).toContain('smoke.test.ts Scenario: Built app serves a page in e2e @smoke');
	});
});
