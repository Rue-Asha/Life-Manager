import { expect, test } from './fixtures';
import { openNewTodo, reset, seed, setClock, protonOn, protonStatus, todoRow, stays } from './helpers';

// Wednesday 7 October 2026, midday in Berlin.
const NOW = '2026-10-07T10:00:00Z';

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setClock(request, NOW);
});

test.afterAll(async ({ request }) => {
	await setClock(request, null);
});

test('Scenario: A form post nudges a pass', async ({ page, request }) => {
	await seed(request, {
		aspects: [{ name: 'Health', color: 'sage', icon: 'heart' }],
		todos: [{ title: 'Book a physio appointment', aspect: 0 }]
	});
	await protonOn(request, { debounceMs: 300 });
	// The startup catch-up pass (Scenario: Startup runs one catch-up pass) is the baseline.
	await expect.poll(async () => (await protonStatus(request)).passes).toBe(1);

	await page.goto('/backlog');
	await page.goto('/calendar');
	await stays(async () => expect((await protonStatus(request)).passes).toBe(1), 1000);

	await page.goto('/backlog');
	const form = await openNewTodo(page);
	await form.getByLabel('Title').fill('Stretch');
	await form.getByRole('button', { name: 'Add todo' }).click();
	await expect(todoRow(page, 'Stretch')).toBeVisible();
	await expect.poll(async () => (await protonStatus(request)).passes).toBe(2);
});
