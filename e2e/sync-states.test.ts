import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { fake, pastViewport, protonOn, protonPass, reset, seed, setClock } from './helpers';

const NOW = '2026-10-12T08:00:00Z';
const TODAY = '2026-10-12';
const ASPECTS = [{ name: 'Health', color: 'sage' as const, icon: 'heart' as const }];

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setClock(request, NOW);
});

test.afterAll(async ({ request }) => {
	await setClock(request, null);
});

const state = (page: Page) => page.getByRole('group', { name: 'State' });
const todos = (n: number) => Array.from({ length: n }, (_, i) => ({ title: `Stretch ${i + 1}`, day: TODAY }));

test('Scenario: Sync page renders every state', async ({ page, request }) => {
	await seed(request, { aspects: ASPECTS, todos: todos(3) });

	await page.goto('/sync');
	await expect(page.getByText('Sync is off.')).toContainText('PROTON_CLI');
	await expect(page.getByRole('button', { name: 'Sync now' })).toHaveCount(0);
	await expect(state(page)).toHaveCount(0);

	await protonOn(request, { gapMs: 1500 });
	await page.reload();
	await expect(state(page)).toContainText('Up to date');
	await expect(page.getByRole('button', { name: 'Sync now' })).toBeEnabled();
	await expect(page.getByRole('button', { name: 'Resync all' })).toBeEnabled();

	await page.getByRole('button', { name: 'Sync now' }).click();
	await expect(state(page)).toContainText('Syncing…');
	await expect(page.getByRole('button', { name: 'Sync now' })).toBeDisabled();
	await expect(page.getByRole('button', { name: 'Resync all' })).toBeDisabled();
	await expect(state(page)).toContainText('Up to date', { timeout: 20_000 });
	await expect(page.getByRole('button', { name: 'Sync now' })).toBeEnabled();

	await reset(request);
	await setClock(request, NOW);
	await seed(request, { aspects: ASPECTS, todos: todos(3) });
	await protonOn(request);
	fake().fail({ kind: '*', code: 2, error: 'Error: not logged in' });
	await protonPass(request);
	await page.reload();
	await expect(state(page)).toContainText('Re-login needed');
	await expect(state(page)).toContainText('Needs attention');
	await expect(page.getByText('proton account login --profile default', { exact: true })).toBeVisible();

	await reset(request);
	await setClock(request, NOW);
	await seed(request, { aspects: ASPECTS, todos: todos(3) });
	await protonOn(request);
	fake().fail({ kind: '*', code: 5, error: 'Error: the calendar server is not reachable' });
	await protonPass(request);
	await page.reload();
	await expect(state(page)).toContainText('Error');
	await expect(page.getByRole('alert')).toContainText('Error: the calendar server is not reachable');
});

test('Scenario: Never synced and no failed items', async ({ page, request }) => {
	await seed(request, { aspects: ASPECTS, todos: todos(2) });
	await protonOn(request);

	await page.goto('/sync');
	await expect(page.getByRole('group', { name: 'Last sync' })).toContainText('Never');
	await expect(page.getByRole('region', { name: 'Failed items' })).toHaveCount(0);
});

async function fits(page: Page) {
	const { scrollWidth, clientWidth } = await page.evaluate(() => ({
		scrollWidth: document.documentElement.scrollWidth,
		clientWidth: document.documentElement.clientWidth
	}));
	expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
	expect(await pastViewport(page)).toEqual([]);
}

test('Scenario: Many failed items wrap @phone', async ({ page, request }) => {
	await page.setViewportSize({ width: 375, height: 844 });
	await seed(request, { aspects: ASPECTS, todos: todos(20) });
	await protonOn(request);
	fake().fail({ kind: 'event.create', code: 1, error: `Error: the calendar server answered with an unexpected response: ${'x'.repeat(300)}`.slice(0, 300) });
	await protonPass(request);

	await page.goto('/sync');
	const failed = page.getByRole('region', { name: 'Failed items' }).getByRole('group', { name: /\S/ });
	await expect(failed).toHaveCount(20);
	await expect(state(page)).toContainText('20 items failed');
	await expect(failed.first()).toContainText('Error: the calendar server');
	await fits(page);

	fake().clearFailures();
	await protonOn(request, { profile: 'a-rather-long-profile-name-for-the-server-login' });
	fake().fail({ kind: '*', code: 2, error: 'Error: session expired, run the login command again to get a new token' });
	await protonPass(request);
	await page.goto('/sync');
	await expect(page.getByText(/^proton account login --profile a-rather-long/)).toBeVisible();
	await fits(page);
});
