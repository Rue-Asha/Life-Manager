import { expect, test } from './fixtures';
import { reset, seed, setClock, todoRow as row } from './helpers';

// Wednesday 7 October 2026 in Berlin; its sprint week starts Monday 5 October.
const NOW = '2026-10-07T10:00:00Z';
const TODAY = '2026-10-07';

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setClock(request, NOW);
	await seed(request, {
		aspects: [{ name: 'Health', color: 'sage', icon: 'heart' }],
		sprint: { state: 'active', weekStart: '2026-10-05' },
		todos: [{ title: 'Water plants', inSprint: true, day: TODAY }]
	});
});

test.afterAll(async ({ request }) => {
	await setClock(request, null);
});

test('Scenario: Ticking done offers undo', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('checkbox', { name: 'Done: Water plants' }).click();

	const toast = page.getByRole('status').filter({ hasText: 'Done: Water plants' });
	await expect(toast).toBeVisible();
	await expect(toast.getByRole('button', { name: 'Undo' })).toBeVisible();
	await expect(row(page, 'Water plants')).toContainText('Status: Done');
	expect(await page.evaluate(() => document.activeElement?.closest('[role="status"]') === null)).toBe(true);

	await page.reload();
	await expect(row(page, 'Water plants')).toContainText('Status: Done');
});

test('Scenario: Undo returns the todo to To do', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('checkbox', { name: 'Done: Water plants' }).click();
	const toast = page.getByRole('status').filter({ hasText: 'Done: Water plants' });
	await toast.getByRole('button', { name: 'Undo' }).click();

	await expect(toast).toHaveCount(0);
	await expect(page.getByRole('checkbox', { name: 'Done: Water plants' })).toHaveAttribute('aria-checked', 'false');
	await page.reload();
	await expect(row(page, 'Water plants')).toContainText('Status: To do');
	await expect(page.getByRole('status').filter({ hasText: 'Done: Water plants' })).toHaveCount(0);
});
