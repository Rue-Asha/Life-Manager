import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { posture, reset, seed, setClock, openNewTodo, todoRow, todoRows } from './helpers';

const aspectRow = (page: Page, name: string) => page.getByRole('main').getByRole('listitem', { name, exact: true });
const rowNames = (page: Page) => page.getByRole('main').getByRole('listitem', { name: /\S/ }).evaluateAll((els) => els.map((el) => el.getAttribute('aria-label')));
const trigger = (page: Page, name: string) => aspectRow(page, name).getByRole('button', { name: `Actions for ${name}` });
const reordered = (page: Page) => page.waitForResponse((r) => r.url().includes('?/reorder') && r.request().method() === 'POST');

async function openMenu(page: Page, name: string) {
	await trigger(page, name).click();
	return page.getByRole('menu', { name: `Actions for ${name}` });
}

async function openDelete(page: Page, name: string) {
	await (await openMenu(page, name)).getByRole('menuitem', { name: 'Delete' }).click();
	return page.getByRole('dialog', { name: `Delete ${name}?` });
}

test.beforeEach(async ({ request }) => {
	await reset(request);
});

const THREE = { aspects: [{ name: 'Health' }, { name: 'Uni' }, { name: 'Job' }] };

test('Scenario: Move up and Move down reorder the aspects', async ({ page, request }) => {
	await seed(request, {
		...THREE,
		todos: [{ title: 'Book physio', aspect: 0 }, { title: 'Read chapter 4', aspect: 1 }, { title: 'Send invoice', aspect: 2 }]
	});
	await page.goto('/aspects');
	await expect.poll(() => rowNames(page)).toEqual(['Health', 'Uni', 'Job']);

	await trigger(page, 'Job').focus();
	await page.keyboard.press('Enter');
	const moveUp = page.getByRole('menuitem', { name: 'Move up' });
	await expect(moveUp).toBeFocused();
	const saved = reordered(page);
	await page.keyboard.press('Enter');
	await saved;

	await expect.poll(() => rowNames(page)).toEqual(['Health', 'Job', 'Uni']);
	await expect(trigger(page, 'Job')).toBeFocused();

	await page.reload();
	await expect.poll(() => rowNames(page)).toEqual(['Health', 'Job', 'Uni']);

	// Pickers, backlog groups and the rule form follow the stored order.
	const order = ['Health', 'Job', 'Uni'];
	await page.goto('/backlog');
	await expect(page.getByRole('main').getByRole('region').getByRole('heading', { level: 2 })).toHaveText(order.map((name) => new RegExp(`^\\s*${name}\\b`)));

	await todoRow(page, 'Book physio').getByRole('button', { name: 'Book physio', exact: true }).click();
	const editor = page.getByRole('form', { name: 'Edit todo' });
	await expect(editor).toBeVisible();
	await expect(editor.getByLabel('Aspect').getByRole('option')).toHaveText(order);
	await page.keyboard.press('Escape');

	await page.goto('/recurring');
	await page.getByRole('button', { name: 'New rule' }).click();
	const radios = page.getByRole('dialog', { name: 'New rule' }).getByRole('group', { name: 'Aspect' }).getByRole('radio');
	await expect(radios).toHaveCount(3);
	expect(await radios.evaluateAll((els) => els.map((el) => (el as HTMLInputElement).labels?.[0]?.textContent?.trim()))).toEqual(order);

	await page.goto('/aspects');
	await trigger(page, 'Health').focus();
	await page.keyboard.press('Enter');
	// Health is first, so the menu opens on its first enabled item.
	await expect(page.getByRole('menuitem', { name: 'Move down' })).toBeFocused();
	const again = reordered(page);
	await page.keyboard.press('Enter');
	await again;
	await expect.poll(() => rowNames(page)).toEqual(['Job', 'Health', 'Uni']);
	await expect(trigger(page, 'Health')).toBeFocused();
});

test('Scenario: Ends of the list disable the moves', async ({ page, request }) => {
	await seed(request, THREE);
	await page.goto('/aspects');

	let menu = await openMenu(page, 'Health');
	await expect(menu.getByRole('menuitem', { name: 'Move up' })).toBeDisabled();
	await expect(menu.getByRole('menuitem', { name: 'Move down' })).toBeEnabled();
	await page.keyboard.press('Escape');

	menu = await openMenu(page, 'Job');
	await expect(menu.getByRole('menuitem', { name: 'Move down' })).toBeDisabled();
	await expect(menu.getByRole('menuitem', { name: 'Move up' })).toBeEnabled();
	await page.keyboard.press('Escape');

	menu = await openMenu(page, 'Uni');
	await expect(menu.getByRole('menuitem', { name: 'Move up' })).toBeEnabled();
	await expect(menu.getByRole('menuitem', { name: 'Move down' })).toBeEnabled();
});

test('Scenario: Reorder by drag on desktop', async ({ page, request }) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await seed(request, THREE);
	await page.goto('/aspects');

	const handle = aspectRow(page, 'Job').getByTestId('aspect-handle');
	await expect(handle).toBeVisible();
	const saved = reordered(page);
	await handle.dragTo(aspectRow(page, 'Health'), { targetPosition: { x: 120, y: 6 } });
	await saved;
	await expect.poll(() => rowNames(page)).toEqual(['Job', 'Health', 'Uni']);

	await page.reload();
	await expect.poll(() => rowNames(page)).toEqual(['Job', 'Health', 'Uni']);
});

test('the drag handle is not drawn on a phone @phone', async ({ page, request }) => {
	await seed(request, THREE);
	await page.goto('/aspects');
	await expect(aspectRow(page, 'Job').getByTestId('aspect-handle')).toBeHidden();
});

test('Scenario: Delete with a move target', async ({ page, request }) => {
	await seed(request, {
		...THREE,
		todos: [{ title: 'Read one', aspect: 1 }, { title: 'Read two', aspect: 1 }, { title: 'Read three', aspect: 1 }, { title: 'Send invoice', aspect: 2 }]
	});
	await page.goto('/aspects');

	const dialog = await openDelete(page, 'Uni');
	const receiver = dialog.getByLabel('Move them to');
	await expect(receiver).toHaveValue('');

	await dialog.getByRole('button', { name: 'Move 3 and delete' }).click();
	await expect(dialog.getByRole('alert')).toHaveText('Pick the aspect that receives them.');
	await expect(receiver).toHaveValue('');

	await receiver.selectOption({ label: 'Job' });
	await dialog.getByRole('button', { name: 'Move 3 and delete' }).click();

	await expect(dialog).toBeHidden();
	await expect(aspectRow(page, 'Uni')).toHaveCount(0);
	await expect(aspectRow(page, 'Job')).toContainText('4 todos');
	await page.goto('/backlog');
	await expect(todoRows(page.getByRole('region', { name: /^Job\b/ }))).toHaveCount(4);
});

test('Scenario: Delete an empty aspect needs no target', async ({ page, request }) => {
	await seed(request, THREE);
	await page.goto('/aspects');

	const dialog = await openDelete(page, 'Uni');
	await expect(dialog.getByLabel('Move them to')).toHaveCount(0);
	await dialog.getByRole('button', { name: 'Delete aspect' }).click();

	await expect(dialog).toBeHidden();
	await expect.poll(() => rowNames(page)).toEqual(['Health', 'Job']);
});

test('Scenario: Deleting the last empty aspect goes to welcome', async ({ page, request }) => {
	await seed(request, { aspects: [{ name: 'Health' }] });
	await page.goto('/aspects');

	const dialog = await openDelete(page, 'Health');
	await dialog.getByRole('button', { name: 'Delete aspect' }).click();

	await expect(page).toHaveURL(/\/welcome$/);
});

test('the only aspect with todos has Delete disabled', async ({ page, request }) => {
	await seed(request, { aspects: [{ name: 'Health' }], todos: [{ title: 'Run' }] });
	await page.goto('/aspects');

	const menu = await openMenu(page, 'Health');
	await expect(menu.getByRole('menuitem', { name: 'Move up' })).toBeDisabled();
	await expect(menu.getByRole('menuitem', { name: 'Move down' })).toBeDisabled();
	await expect(menu.getByRole('menuitem', { name: 'Delete' })).toBeDisabled();
});

// Wednesday 7 October 2026 in Berlin; the active sprint runs Monday 5 to Sunday 11 October.
test.describe('aspect page', () => {
	test.beforeEach(async ({ request }) => {
		await setClock(request, '2026-10-07T10:00:00Z');
	});

	test.afterAll(async ({ request }) => {
		await setClock(request, null);
	});

	test('Scenario: Aspect page lists its todos and pre-fills the quick add', async ({ page, request }) => {
		await page.setViewportSize({ width: 1280, height: 900 });
		const ids = await seed(request, {
			aspects: [{ name: 'Health' }, { name: 'Uni' }],
			sprint: { state: 'active', weekStart: '2026-10-05' },
			todos: [{ title: 'Stretch for ten minutes', inSprint: true }, { title: 'Buy running shoes' }, { title: 'Submit lab report', aspect: 1 }]
		});
		await page.goto(`/aspects/${ids.aspects[0]}`);

		const sprint = page.getByRole('region', { name: /^This sprint\b/ });
		const backlog = page.getByRole('region', { name: /^Backlog\b/ });
		await expect(todoRow(sprint, 'Stretch for ten minutes')).toBeVisible();
		await expect(todoRow(backlog, 'Buy running shoes')).toBeVisible();
		await expect(page.getByText('Submit lab report')).toHaveCount(0);

		const dialog = await openNewTodo(page);
		await expect(dialog.getByLabel('Aspect')).toHaveValue(String(ids.aspects[0]));
		await expect(dialog.getByLabel('Aspect').locator('option:checked')).toHaveText('Health');
	});

	test('a long list folds per group: ten rows and Show all', async ({ page, request }) => {
		const ids = await seed(request, {
			aspects: [{ name: 'Health' }],
			todos: Array.from({ length: 24 }, (_, i) => ({ title: `Backlog item ${i + 1}` }))
		});
		await page.goto(`/aspects/${ids.aspects[0]}`);

		const backlog = page.getByRole('region', { name: /^Backlog\b/ });
		await expect(todoRows(backlog)).toHaveCount(10);
		await backlog.getByRole('button', { name: 'Show all 24' }).click();
		await expect(todoRows(backlog)).toHaveCount(24);
		await backlog.getByRole('button', { name: 'Show fewer' }).click();
		await expect(todoRows(backlog)).toHaveCount(10);
	});

	test('the Details card is hidden on phones and shown from 768 @both', async ({ page, request }) => {
		const ids = await seed(request, { aspects: [{ name: 'Health' }], todos: [{ title: 'Run' }] });
		const details = page.getByRole('region', { name: 'Details' });

		if (posture(page) === 'phone') {
			await page.goto(`/aspects/${ids.aspects[0]}`);
			await expect(details).toBeHidden();
			return;
		}

		await page.setViewportSize({ width: 768, height: 900 });
		await page.goto(`/aspects/${ids.aspects[0]}`);
		await expect(details).toBeVisible();
	});
});
