import { expect, test } from './fixtures';
import { aspectGroup, dayColumn, reset, seed, setClock, todoRows } from './helpers';
import { sprintList } from './sprint-locators';

// Wednesday 7 October 2026 in Berlin; the active sprint runs Monday 5 to Sunday 11 October.
const NOW = '2026-10-07T10:00:00Z';
const WEEK = '2026-10-05';

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setClock(request, NOW);
});

test.afterAll(async ({ request }) => {
	await setClock(request, null);
});

const ASPECTS = [
	{ name: 'Health', color: 'sage', icon: 'heart' },
	{ name: 'Uni', color: 'lavender', icon: 'cap' }
] as const;

test('Scenario: By aspect is the default view at every width @both', async ({ page, request }) => {
	await seed(request, {
		aspects: [...ASPECTS],
		sprint: { state: 'active', weekStart: WEEK },
		todos: [{ title: 'Morning run', inSprint: true }, { title: 'Read chapter 4', aspect: 1, inSprint: true }]
	});

	await page.goto('/sprint');
	const views = page.getByRole('navigation', { name: 'Sprint view' });
	await expect(views.getByRole('link', { name: 'By aspect' })).toHaveAttribute('aria-current', 'page');
	await expect(views.getByRole('link', { name: 'Board' })).not.toHaveAttribute('aria-current', 'page');
	await expect(views.getByRole('link', { name: 'Week' })).not.toHaveAttribute('aria-current', 'page');
	await expect(aspectGroup(sprintList(page), 'Health')).toBeVisible();
	await expect(aspectGroup(sprintList(page), 'Uni')).toBeVisible();
});

test.describe('on a phone @phone', () => {
	test('Scenario: All three views are available on the phone', async ({ page, request }) => {
		await seed(request, {
			aspects: [...ASPECTS],
			sprint: { state: 'active', weekStart: WEEK },
			todos: [{ title: 'Morning run', inSprint: true, day: '2026-10-07' }, { title: 'Read chapter 4', aspect: 1, inSprint: true, day: '2026-10-07' }]
		});
		await page.goto('/sprint');
		const views = page.getByRole('navigation', { name: 'Sprint view' });

		await views.getByRole('link', { name: 'Board' }).tap();
		await expect(page).toHaveURL(/\/sprint\?view=board$/);
		await expect(todoRows(page)).toHaveText([/Morning run/, /Read chapter 4/]);

		await views.getByRole('link', { name: 'Week' }).tap();
		await expect(page).toHaveURL(/\/sprint\?view=week$/);
		await expect(todoRows(page)).toHaveText([/Morning run/, /Read chapter 4/]);
	});
});

test('Scenario: Empty days and many todos per day stay in the layout', async ({ page, request }) => {
	const titles = Array.from({ length: 15 }, (_, i) => `Thursday errand ${i + 1} with a long title that keeps going and going until it has to wrap onto several lines`);
	await seed(request, {
		aspects: [...ASPECTS],
		sprint: { state: 'active', weekStart: WEEK },
		todos: titles.map((title) => ({ title, aspect: 0, inSprint: true, day: '2026-10-08' }))
	});
	await page.setViewportSize({ width: 1280, height: 800 });
	await page.goto('/sprint?view=week');

	// Monday is empty and says so, with its add control.
	const monday = dayColumn(page, '2026-10-05');
	await expect(monday).toContainText('Nothing planned');
	await expect(monday.getByRole('button', { name: 'Add a todo to Mon 5' })).toBeVisible();

	// Thursday holds all fifteen, each under its full title.
	const thursday = dayColumn(page, '2026-10-08');
	await expect(todoRows(thursday)).toHaveCount(15);
	for (const title of titles) await expect(thursday.getByRole('group', { name: title })).toHaveCount(1);
});
