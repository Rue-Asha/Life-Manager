import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './fixtures';
import { pastViewport } from './helpers';
import { routes, seedWorstCase } from './worst-case';

// Axe findings excused per rule and element, never fixed here (app code is out of this change's scope). An element is
// named by its own markup, so a failure elsewhere under the same row stays a finding.
const excused = [
	// the todo row's title button: a text-sized hit target inside the row, which the 2.5.8 spacing exception does not cover
	{ rule: 'target-size', html: /^<button type="button" class="title / },
	// the project badge link in a todo row's meta line
	{ rule: 'target-size', html: /^<a class="badge / }
];

async function corePages(request: Parameters<typeof seedWorstCase>[0]): Promise<[string, string][]> {
	const { aspects, projects, classes } = await seedWorstCase(request);
	return routes(aspects[1], projects[0], classes[0]).map(([path, name]) => [name, path]);
}

test('Scenario: Core pages do not scroll sideways @both', async ({ page, request }) => {
	test.slow();
	for (const [name, path] of await corePages(request)) {
		await page.goto(path);
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

		const { scroll, client } = await page.evaluate(() => ({
			scroll: document.documentElement.scrollWidth,
			client: document.documentElement.clientWidth
		}));
		expect(scroll, name).toBeLessThanOrEqual(client);
		expect(await pastViewport(page), `${name}: wider than the viewport`).toEqual([]);
	}
});

test('Scenario: Core pages have no serious accessibility violations', async ({ page, request }) => {
	test.setTimeout(240_000);
	const found: string[] = [];
	for (const [name, path] of await corePages(request)) {
		await page.goto(path);
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

		const { violations, passes } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
		expect(passes.length, `${name}: axe ran`).toBeGreaterThan(0);
		for (const v of violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')) {
			const nodes = v.nodes
				.filter((n) => !excused.some((e) => e.rule === v.id && e.html.test(n.html)))
				.map((n) => n.target.join(' '));
			if (nodes.length) found.push(`${name}: ${v.id} (${v.impact}): ${nodes.join(' | ')}`);
		}
	}
	expect(found).toEqual([]);
});
