import { expect, test } from './fixtures';
import { aspectGroup, posture, reset, seed, setClock, todoRow, todoRows, type SeedInput } from './helpers';
import {
	backlogRail as rail,
	contextRail,
	railGroup,
	railTab,
	sprintList,
	sprintPrompt
} from './sprint-locators';
import { statusOf } from './row-locators';

// Wednesday 7 October 2026 in Berlin; the active sprint runs Monday 5 to Sunday 11 October.
const NOW = '2026-10-07T10:00:00Z';
const SUNDAY = '2026-10-11T10:00:00Z';
const WEEK = '2026-10-05';

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setClock(request, NOW);
});

test.afterAll(async ({ request }) => {
	await setClock(request, null);
});

const ASPECTS: SeedInput['aspects'] = [
	{ name: 'Health', color: 'sage', icon: 'heart' },
	{ name: 'Uni', color: 'lavender', icon: 'cap' }
];

const row = todoRow;

async function seedRunning(request: Parameters<typeof seed>[0], todos: SeedInput['todos']) {
	return seed(request, { aspects: ASPECTS, sprint: { state: 'active', weekStart: WEEK }, todos });
}

test('Scenario: Sprint tab shows the backlog rail grouped by aspect', async ({ page, request }) => {
	await seedRunning(request, [
		{ title: 'Morning run', inSprint: true },
		{ title: 'Read chapter 4', aspect: 1, inSprint: true },
		{ title: 'Book a physio appointment' },
		{ title: 'Stretch for ten minutes' },
		{ title: 'Email the tutor', aspect: 1 }
	]);
	await page.goto('/sprint');

	await expect(rail(page)).toBeVisible();
	const groups = rail(page).getByRole('region');
	await expect(groups).toHaveCount(2);
	await expect(groups.nth(0)).toHaveAccessibleName('In backlog: Health');
	await expect(groups.nth(1)).toHaveAccessibleName('In backlog: Uni');

	const health = railGroup(page, 'Health');
	await expect(todoRows(health)).toHaveText([/Book a physio appointment/, /Stretch for ten minutes/]);
	await expect(todoRows(railGroup(page, 'Uni'))).toHaveText([/Email the tutor/]);

	const sprintGroups = sprintList(page).getByRole('region');
	await expect(sprintGroups).toHaveCount(2);
	for (const [i, { name }] of ASPECTS!.entries()) await expect(sprintGroups.nth(i)).toHaveAccessibleName(new RegExp(`^${name}\\b`));
});

test('Scenario: Rail is shown on the sprint\'s Sunday', async ({ page, request }) => {
	await seedRunning(request, [
		{ title: 'Weekly reset', inSprint: true, day: '2026-10-11' },
		{ title: 'Book a physio appointment' }
	]);
	await setClock(request, SUNDAY);
	await page.goto('/sprint');

	const prompt = sprintPrompt(page);
	await expect(prompt.getByRole('link', { name: 'Review it', exact: true })).toBeVisible();
	const above = await prompt.evaluate((el, list) => !!(el.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING), await sprintList(page).elementHandle());
	expect(above).toBe(true);
	await expect(row(rail(page), 'Book a physio appointment')).toBeVisible();
});

test('Scenario: No rail without a running sprint', async ({ page, request }) => {
	await seed(request, { aspects: ASPECTS, todos: [{ title: 'Book a physio appointment' }] });
	await page.goto('/sprint');
	const plan = sprintPrompt(page).getByRole('link', { name: 'Plan your week', exact: true });
	await expect(plan).toBeVisible();
	await expect(plan).toHaveAttribute('href', '/sprint/plan');
	await expect(rail(page)).toHaveCount(0);
	await expect(contextRail(page)).toHaveCount(0);

	await reset(request);
	await seed(request, {
		aspects: ASPECTS,
		sprint: { state: 'planning' },
		todos: [{ title: 'Book a physio appointment' }]
	});
	await page.goto('/sprint');
	await expect(sprintPrompt(page).getByRole('link', { name: 'Continue planning', exact: true })).toBeVisible();
	await expect(rail(page)).toHaveCount(0);
	await expect(contextRail(page)).toHaveCount(0);
});

test('Scenario: No rail while the review is required', async ({ page, request }) => {
	await seed(request, {
		aspects: ASPECTS,
		sprint: { state: 'active', weekStart: '2026-09-28' },
		todos: [{ title: 'Clean the fridge', inSprint: true }, { title: 'Book a physio appointment' }]
	});
	await page.goto('/sprint');
	await expect(sprintPrompt(page).getByRole('link', { name: 'Review the sprint', exact: true })).toBeVisible();
	await expect(rail(page)).toHaveCount(0);
	await expect(contextRail(page)).toHaveCount(0);
	await expect(todoRows(page)).toHaveCount(0);
});

test('Scenario: Rail title filter narrows the list', async ({ page, request }) => {
	await seedRunning(request, [
		{ title: 'Morning run', inSprint: true },
		{ title: 'Book a physio appointment' },
		{ title: 'Stretch for ten minutes' },
		{ title: 'Email the tutor', aspect: 1 }
	]);
	await page.goto('/sprint');

	const filter = page.getByRole('searchbox', { name: 'Filter backlog' });
	await filter.fill('PHYSIO');
	await expect(todoRows(rail(page))).toHaveText([/Book a physio appointment/]);

	await filter.fill('');
	await expect(todoRows(rail(page))).toHaveCount(3);
});

test('Scenario: Rail filter without a match', async ({ page, request }) => {
	await seedRunning(request, [{ title: 'Morning run', inSprint: true }, { title: 'Book a physio appointment' }]);
	await page.goto('/sprint');

	await page.getByRole('searchbox', { name: 'Filter backlog' }).fill('dentist');
	await expect(todoRows(rail(page))).toHaveCount(0);
	await expect(rail(page)).toContainText('No backlog todo matches');
});

test('Scenario: Empty backlog shows the rail\'s empty state', async ({ page, request }) => {
	await seedRunning(request, [{ title: 'Morning run', inSprint: true }]);
	await page.goto('/sprint');

	await expect(rail(page)).toContainText('The backlog is empty');
	await expect(rail(page).getByRole('link')).toHaveAttribute('href', '/backlog');
	await expect(page.getByRole('searchbox', { name: 'Filter backlog' })).toHaveCount(0);
});

test('Scenario: Collapsed rail groups are remembered', async ({ page, request }) => {
	await seedRunning(request, [
		{ title: 'Book a physio appointment' },
		{ title: 'Email the tutor', aspect: 1 }
	]);
	await page.goto('/sprint');

	const health = railGroup(page, 'Health');
	const uni = railGroup(page, 'Uni');
	await health.getByRole('button', { name: 'Health' }).click();
	await expect(health.getByRole('button', { name: 'Health' })).toHaveAttribute('aria-expanded', 'false');
	await expect(todoRows(health)).toHaveCount(0);

	await page.reload();
	await expect(health.getByRole('button', { name: 'Health' })).toHaveAttribute('aria-expanded', 'false');
	await expect(todoRows(health)).toHaveCount(0);
	await expect(uni.getByRole('button', { name: 'Uni' })).toHaveAttribute('aria-expanded', 'true');
	await expect(row(uni, 'Email the tutor')).toBeVisible();
});

test('Scenario: Add to sprint from the rail', async ({ page, request }) => {
	await seedRunning(request, [{ title: 'Morning run', inSprint: true }, { title: 'Book a physio appointment' }]);
	await page.goto('/sprint');
	await page.evaluate(() => ((window as unknown as { __stay: boolean }).__stay = true));

	await page.getByRole('button', { name: 'Add to sprint: Book a physio appointment' }).click();
	await expect(row(rail(page), 'Book a physio appointment')).toHaveCount(0);
	const added = row(sprintList(page), 'Book a physio appointment');
	await expect(statusOf(added, 'To do')).toBeVisible();
	await expect(added).toHaveAttribute('data-day', '');
	await expect(page).toHaveURL(/\/sprint$/);
	expect(await page.evaluate(() => (window as unknown as { __stay?: boolean }).__stay)).toBe(true);

	await page.reload();
	await expect(statusOf(row(sprintList(page), 'Book a physio appointment'), 'To do')).toBeVisible();
	await expect(row(rail(page), 'Book a physio appointment')).toHaveCount(0);
});

test('Scenario: Drag a rail todo onto the sprint list', async ({ page, request }) => {
	await seedRunning(request, [{ title: 'Morning run', inSprint: true }, { title: 'Book a physio appointment' }]);
	await page.goto('/sprint');

	await row(rail(page), 'Book a physio appointment').dragTo(sprintList(page));
	await expect(row(sprintList(page), 'Book a physio appointment')).toBeVisible();

	await page.reload();
	await expect(statusOf(row(sprintList(page), 'Book a physio appointment'), 'To do')).toBeVisible();
	await expect(row(rail(page), 'Book a physio appointment')).toHaveCount(0);
});

test('Scenario: Todo already moved elsewhere is refused quietly', async ({ page, context, request }) => {
	await seedRunning(request, [{ title: 'Morning run', inSprint: true }, { title: 'Book a physio appointment' }]);
	await page.goto('/sprint');

	const other = await context.newPage();
	await other.goto('/sprint');
	await other.getByRole('button', { name: 'Add to sprint: Book a physio appointment' }).click();
	await expect(row(sprintList(other), 'Book a physio appointment')).toBeVisible();
	await other.close();

	await page.getByRole('button', { name: 'Add to sprint: Book a physio appointment' }).click();
	await expect(row(sprintList(page), 'Book a physio appointment')).toHaveCount(1);
	await expect(row(rail(page), 'Book a physio appointment')).toHaveCount(0);
	await expect(page.getByRole('alert')).toHaveCount(0);
});

test('Scenario: Drag a sprint todo onto the rail', async ({ page, request }) => {
	await seedRunning(request, [
		{ title: 'Morning run', inSprint: true },
		{ title: 'Book a physio appointment', inSprint: true, status: 'doing', day: '2026-10-08' }
	]);
	// Tall enough to see the list and the rail together: a drag that has to scroll mid-press does not start.
	await page.setViewportSize({ width: 1280, height: 1100 });
	await page.goto('/sprint');

	await row(sprintList(page), 'Book a physio appointment').dragTo(rail(page), { sourcePosition: { x: 8, y: 8 } });
	await expect(row(rail(page), 'Book a physio appointment')).toBeVisible();

	await page.reload();
	await expect(row(rail(page), 'Book a physio appointment')).toBeVisible();
	await expect(row(sprintList(page), 'Book a physio appointment')).toHaveCount(0);
	await expect(row(sprintList(page), 'Morning run')).toBeVisible();
});

test('Scenario: Group header shows done of total', async ({ page, request }) => {
	await seedRunning(request, [
		{ title: 'Morning run', inSprint: true, status: 'done' },
		{ title: 'Stretch for ten minutes', inSprint: true },
		{ title: 'Book a physio appointment', inSprint: true, status: 'doing' }
	]);
	await page.goto('/sprint');

	// The signed header names the count only ("1 / 3"), with the aspect's colour on its icon tile; there is no bar.
	const group = aspectGroup(sprintList(page), 'Health');
	const header = group.locator('.hs-group-head');
	await expect(header).toHaveText(/^\s*Health\s*Done\s*1 \/ 3\s*$/);
	await expect(header.locator('.nav-tile')).toHaveAttribute('data-color', 'sage');
	await expect(group.getByRole('progressbar')).toHaveCount(0);
	await expect(group.locator('progress, meter')).toHaveCount(0);
});

test('Scenario: Rail header shows backlog count and progress', async ({ page, request }) => {
	await seedRunning(request, [
		{ title: 'Morning run', inSprint: true, status: 'done' },
		{ title: 'Stretch for ten minutes', inSprint: true },
		{ title: 'Book a physio appointment' },
		{ title: 'Buy running shoes' }
	]);
	await page.goto('/sprint');

	const header = railGroup(page, 'Health').getByRole('heading');
	await expect(header.getByLabel('2 in backlog')).toHaveText('2');
	await expect(header.getByText('1 / 2')).toBeVisible();
});

test('Scenario: Aspect without sprint todos shows only in the rail', async ({ page, request }) => {
	await seedRunning(request, [
		{ title: 'Morning run', inSprint: true },
		{ title: 'Email the tutor', aspect: 1 }
	]);
	await page.goto('/sprint');

	await expect(aspectGroup(sprintList(page), 'Uni')).toHaveCount(0);
	const uni = railGroup(page, 'Uni');
	await expect(uni).toBeVisible();
	await expect(uni.getByLabel('1 in backlog')).toHaveText('1');
	await expect(uni.getByText(/^\d+ \/ \d+$/)).toHaveCount(0);
});

test('Scenario: Aspect without backlog todos is omitted from the rail', async ({ page, request }) => {
	await seedRunning(request, [
		{ title: 'Morning run', inSprint: true },
		{ title: 'Email the tutor', aspect: 1 }
	]);
	await page.goto('/sprint');

	await expect(aspectGroup(sprintList(page), 'Health')).toBeVisible();
	await expect(railGroup(page, 'Health')).toHaveCount(0);
});

test('Scenario: Phone Sprint tab shows Manage instead of a rail @both', async ({ page, request }) => {
	await seedRunning(request, [{ title: 'Morning run', inSprint: true }, { title: 'Book a physio appointment' }]);

	if (posture(page) === 'desktop') await page.setViewportSize({ width: 1100, height: 812 });
	await page.goto('/sprint');

	await expect(page.getByRole('button', { name: 'Manage', exact: true })).toBeVisible();
	await expect(page.getByRole('button', { name: 'Manage', exact: true })).toHaveText('Manage');
	await expect(contextRail(page)).toBeHidden();
	await expect(railTab(page)).toBeHidden();
	await expect(rail(page).getByRole('listitem', { name: 'Book a physio appointment', includeHidden: true })).toBeHidden();
});

test('Manage is not offered beside a docked rail', async ({ page, request }) => {
	await seedRunning(request, [{ title: 'Morning run', inSprint: true }, { title: 'Book a physio appointment' }]);
	await page.goto('/sprint');
	await expect(contextRail(page)).toBeVisible();
	await expect(page.getByRole('button', { name: 'Manage', exact: true, includeHidden: true })).toBeHidden();
});

test.describe('touch phone @phone', () => {
	test('Scenario: Manage sheet adds a todo to the sprint', async ({ page, request }) => {
		await seedRunning(request, [
			{ title: 'Morning run', inSprint: true },
			{ title: 'Book a physio appointment' },
			{ title: 'Email the tutor', aspect: 1 }
		]);
		await page.goto('/sprint');

		await page.getByRole('button', { name: 'Manage', exact: true }).tap();
		const sheet = page.getByRole('dialog', { name: 'Backlog' });
		await expect(sheet).toBeVisible();
		await expect(todoRows(railGroup(sheet, 'Health'))).toHaveText([/Book a physio appointment/]);
		await expect(todoRows(railGroup(sheet, 'Uni'))).toHaveText([/Email the tutor/]);

		await sheet.getByRole('button', { name: 'Add to sprint: Book a physio appointment' }).tap();
		await expect(row(sheet, 'Book a physio appointment')).toHaveCount(0);
		await expect(row(sheet, 'Email the tutor')).toBeVisible();
		await page.getByRole('button', { name: 'Close' }).tap();
		await expect(statusOf(row(sprintList(page), 'Book a physio appointment'), 'To do')).toBeVisible();

		await page.reload();
		await expect(row(sprintList(page), 'Book a physio appointment')).toBeVisible();
	});

	test('Scenario: Touch offers no drag in the rail', async ({ page, request }) => {
		await seedRunning(request, [
			{ title: 'Morning run', inSprint: true },
			{ title: 'Book a physio appointment' },
			{ title: 'Email the tutor', aspect: 1 }
		]);
		await page.goto('/sprint');
		await page.getByRole('button', { name: 'Manage', exact: true }).tap();

		const items = page.getByRole('dialog', { name: 'Backlog' }).getByRole('listitem');
		await expect(items).toHaveCount(2);
		for (const item of await items.all()) {
			await expect(item).not.toHaveAttribute('draggable', 'true');
			await expect(item.getByRole('button', { name: /^Add to sprint: / })).toBeVisible();
		}
		await expect(sprintList(page).locator('[draggable="true"]')).toHaveCount(0);
	});
});
