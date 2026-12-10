import { expect, test } from './fixtures';
import { reset, seed, projectCards } from './helpers';

test.beforeEach(async ({ request }) => {
	await reset(request);
});

const IT = { name: 'IT', color: 'sky', icon: 'code' } as const;

test('Scenario: Cards are grouped by status', async ({ page, request }) => {
	await seed(request, {
		aspects: [IT],
		itAspect: 0,
		projects: [
			{ name: 'Paused one', status: 'paused' },
			{ name: 'Implemented one', status: 'implemented' },
			{ name: 'Backlog one', status: 'backlog' },
			{ name: 'Active one', status: 'active' },
			{ name: 'Active two', status: 'active' },
			{ name: 'In progress one', status: 'in_progress' }
		]
	});
	await page.goto('/projects');

	await expect(page.getByRole('heading', { level: 2 })).toHaveText([
		/^In progress/,
		/^Active/,
		/^Backlog/,
		/^Paused/,
		/^\s*Implemented/,
		'IT aspect'
	]);
	await expect(page.getByRole('region', { name: /^In progress/ })).toContainText('1');
	await expect(page.getByRole('region', { name: /^Active/ })).toContainText('2');

	const implemented = page.getByRole('region', { name: /^Implemented/ });
	const toggle = implemented.getByRole('button', { name: 'Implemented (1)' });
	await expect(toggle).toHaveAttribute('aria-expanded', 'false');
	await expect(projectCards(page)).toHaveCount(5);
	await expect(projectCards(implemented)).toHaveCount(0);
	await toggle.click();
	await expect(toggle).toHaveAttribute('aria-expanded', 'true');
	await expect(projectCards(implemented)).toHaveText(/Implemented one/);
	// the page runs under reduced motion: the group opens with its opacity only, no growing track
	const property = await implemented.locator('.disc-panel').evaluate((el) => getComputedStyle(el).transitionProperty);
	expect(property).not.toMatch(/all|grid-template-rows|height|transform|translate|scale/);
});

test('Scenario: Row shows the project summary', async ({ page, request }) => {
	await seed(request, {
		aspects: [IT],
		itAspect: 0,
		projects: [
			{
				name: 'Life Manager',
				status: 'active',
				description: 'Weekly-sprint planner for every part of life, self-hosted on the homelab, with a long tail of words.',
				repoUrl: 'https://github.com/rue/life-manager',
				tags: ['svelte', 'sqlite']
			}
		],
		todos: [
			{ title: 'One', project: 0 },
			{ title: 'Two', project: 0 },
			{ title: 'Three', project: 0, status: 'done' }
		]
	});
	await page.goto('/projects');

	const card = projectCards(page);
	await expect(card).toContainText('Life Manager');
	await expect(card).toContainText('Weekly-sprint planner');
	await expect(card.getByText('svelte', { exact: true })).toBeVisible();
	await expect(card.getByText('sqlite', { exact: true })).toBeVisible();
	await expect(card.getByText('Repository linked')).toBeVisible();
	await expect(card).toContainText('2 open');
});

test('Scenario: No projects shows an empty state', async ({ page, request }) => {
	await seed(request, { aspects: [IT], itAspect: 0 });
	await page.goto('/projects');

	await expect(page.getByRole('heading', { level: 2, name: 'No projects yet' })).toBeVisible();
	await expect(page.getByText('A project starts in the backlog.')).toBeVisible();
	await expect(page.getByRole('button', { name: 'New project' })).toBeVisible();
	await expect(page.getByRole('heading', { level: 2 })).toHaveText(['No projects yet', 'IT aspect']);
});

test('Scenario: Empty groups are not rendered', async ({ page, request }) => {
	await seed(request, { aspects: [IT], itAspect: 0, projects: [{ name: 'Only', status: 'active' }] });
	await page.goto('/projects');

	await expect(page.getByRole('heading', { level: 2, name: /Active/ })).toBeVisible();
	for (const name of [/Backlog/, /Paused/, /Implemented/]) {
		await expect(page.getByRole('heading', { level: 2, name })).toHaveCount(0);
	}
});

test('Scenario: New project lands in Backlog', async ({ page, request }) => {
	await seed(request, { aspects: [IT], itAspect: 0, projects: [{ name: 'Existing', status: 'active' }] });
	await page.goto('/projects');

	await page.getByRole('button', { name: 'New project' }).click();
	await expect(page.getByRole('dialog', { name: 'New project' }).getByLabel('Name')).toBeFocused();
	await page.getByLabel('Name').fill('Photo indexer');
	await page.getByRole('button', { name: 'Add project' }).click();

	const backlog = page.getByRole('region', { name: /^Backlog/ });
	await expect(projectCards(backlog)).toContainText('Photo indexer');
});

test('Scenario: New project form shows field errors', async ({ page, request }) => {
	await seed(request, { aspects: [IT], itAspect: 0 });
	await page.goto('/projects');

	await page.getByRole('button', { name: 'New project' }).click();
	await page.getByLabel('Name').fill('   ');
	await page.getByRole('button', { name: 'Add project' }).click();
	await expect(page.getByRole('alert')).toHaveText('Give the project a name.');

	await page.getByLabel('Name').fill('Valid');
	await page.getByLabel('Repository URL').fill('github.com/x');
	await page.getByRole('button', { name: 'Add project' }).click();
	await expect(page.getByRole('alert')).toHaveText('Enter a link starting with http:// or https://.');
	await expect(projectCards(page)).toHaveCount(0);
});

test('Scenario: First run prompts for the IT aspect', async ({ page, request }) => {
	await seed(request, { aspects: [{ name: 'Health' }, IT] });
	await page.goto('/projects');

	const prompt = page.getByRole('region', { name: /aspect/i });
	await expect(prompt).toBeVisible();
	await expect(prompt.getByRole('heading', { name: 'Which aspect holds your IT todos?' })).toBeVisible();
	await expect(page.getByRole('button', { name: 'New project' })).toHaveCount(0);
	await expect(page.getByRole('heading', { level: 2 })).toHaveCount(1);
	await expect(projectCards(page)).toHaveCount(0);
	await expect(prompt.getByRole('radio', { name: 'IT' })).toBeChecked();
	await prompt.getByRole('radio', { name: 'IT' }).check();
	await prompt.getByRole('button', { name: 'Use IT for projects' }).click();

	await expect(prompt).toHaveCount(0);
	await expect(page.getByRole('strong')).toHaveText('IT');
	await expect(page.getByRole('button', { name: 'New project' }).first()).toBeVisible();
});

test('Scenario: Changing the IT aspect removes links after confirmation', async ({ page, request }) => {
	await seed(request, {
		aspects: [IT, { name: 'Health' }],
		itAspect: 0,
		projects: [{ name: 'Linked', status: 'active' }],
		todos: [
			{ title: 'A', project: 0 },
			{ title: 'B', project: 0 }
		]
	});
	await page.goto('/projects');
	await expect(projectCards(page)).toContainText('2 open');

	await page.getByRole('button', { name: 'Change IT aspect' }).click();
	const prompt = page.getByRole('region', { name: /aspect/i });
	await prompt.getByRole('radio', { name: 'Health' }).check();
	await page.getByRole('button', { name: 'Use Health for projects' }).click();

	const dialog = page.getByRole('dialog', { name: 'Change the IT aspect?' });
	await expect(dialog).toContainText('2 todos');
	await expect(page.getByRole('strong')).toHaveText('IT');
	await dialog.getByRole('button', { name: 'Cancel' }).click();
	await expect(dialog).toBeHidden();
	await expect(page.getByRole('strong')).toHaveText('IT');

	await page.getByRole('button', { name: 'Change IT aspect' }).click();
	await prompt.getByRole('radio', { name: 'Health' }).check();
	await page.getByRole('button', { name: 'Use Health for projects' }).click();
	await dialog.getByRole('button', { name: 'Change aspect' }).click();

	await expect(page.getByRole('strong')).toHaveText('Health');
	await expect(projectCards(page)).toContainText('No open todos');
});

test('Scenario: Changing the IT aspect without links needs no confirmation', async ({ page, request }) => {
	await seed(request, {
		aspects: [IT, { name: 'Health' }],
		itAspect: 0,
		projects: [{ name: 'Unlinked', status: 'active' }]
	});
	await page.goto('/projects');

	await page.getByRole('button', { name: 'Change IT aspect' }).click();
	const prompt = page.getByRole('region', { name: /aspect/i });
	await prompt.getByRole('radio', { name: 'Health' }).check();
	await page.getByRole('button', { name: 'Use Health for projects' }).click();

	await expect(page.getByRole('strong')).toHaveText('Health');
	await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('Scenario: Without aspects Projects leads to creating one', async ({ page }) => {
	await page.goto('/projects');
	await expect(page).toHaveURL(/\/welcome$/);
});
