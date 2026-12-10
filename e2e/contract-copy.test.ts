import { copy } from '../src/lib/copy';
import { expect, test } from './fixtures';
import { reset, seed, setClock } from './helpers';

test.afterAll(async ({ request }) => {
	await setClock(request, null);
});

test('Scenario: Empty states render the contract copy', async ({ page, request }) => {
	await reset(request);
	await setClock(request, '2026-10-07T10:00:00Z');
	await seed(request, {
		aspects: [{ name: 'Health' }, { name: 'University' }, { name: 'IT' }],
		itAspect: 2,
		uniAspect: 1,
		sprint: { state: 'active', weekStart: '2026-10-05' }
	});
	const screens: [string, { heading: string; body?: string }][] = [
		['/', copy.empty.today],
		['/backlog', copy.empty.backlog],
		['/recurring', copy.empty.recurring],
		['/projects', copy.empty.projects],
		['/uni', copy.empty.uni]
	];
	for (const [path, empty] of screens) {
		await page.goto(path);
		await expect(page.getByRole('heading', { name: empty.heading, exact: true }), path).toBeVisible();
		if (empty.body) await expect(page.getByText(empty.body, { exact: true }), path).toBeVisible();
	}
});
