import { expect, test } from './fixtures';
import { reset, ruleRow, seed } from './helpers';

const HEALTH = { name: 'Health', color: 'sage', icon: 'heart' } as const;

test.beforeEach(async ({ request }) => {
	await reset(request);
});

test('Scenario: No rules shows the empty copy', async ({ page, request }) => {
	await seed(request, { aspects: [HEALTH] });
	await page.goto('/recurring');

	await expect(page.getByRole('heading', { name: 'No recurring rules yet' })).toBeVisible();
	await expect(page.getByText('Add one for anything you do every week.')).toBeVisible();
	await page.getByRole('main').getByRole('button', { name: 'New rule' }).last().click();
	await expect(page.getByRole('dialog', { name: 'New rule' })).toBeVisible();
});

test('Scenario: Long checklist template stays usable @phone', async ({ page, request }) => {
	const checklist = Array.from({ length: 25 }, (_, i) => `Item ${i + 1} ${'pack and check the whole bag twice before leaving '.repeat(3)}`.slice(0, 120));
	await seed(request, { aspects: [HEALTH], rules: [{ title: 'Gym', weekdays: [1], checklist }] });
	await page.goto('/recurring');
	await ruleRow(page, 'Gym').getByRole('button').click();
	const form = page.getByRole('dialog', { name: 'Edit rule' });

	const last = form.getByRole('textbox', { name: 'Checklist item 25' });
	await last.scrollIntoViewIfNeeded();
	await last.fill('Edited last item');
	await expect(last).toHaveValue('Edited last item');
	await expect(form.getByRole('textbox', { name: 'Checklist item 1', exact: true })).toHaveValue(checklist[0]);
	await form.getByRole('button', { name: 'Save rule' }).click();
	await expect(form).toBeHidden();
});
