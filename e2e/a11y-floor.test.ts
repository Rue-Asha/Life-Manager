import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { pastViewport, reset, setClock, todoRow, stays } from './helpers';
import { contextRail, sprintList } from './sprint-locators';
import { routes, seedWorstCase, SUNDAY } from './worst-case';

test.afterAll(async ({ request }) => {
	await setClock(request, null);
});

async function expectNoPageScroll(page: Page, name: string) {
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	const { scrollWidth, clientWidth } = await page.evaluate(() => ({
		scrollWidth: document.documentElement.scrollWidth,
		clientWidth: document.documentElement.clientWidth
	}));
	expect(scrollWidth, `${name} scrolls horizontally at ${page.viewportSize()!.width}`).toBeLessThanOrEqual(clientWidth);
	expect(await pastViewport(page), `${name} runs past the right edge at ${page.viewportSize()!.width}`).toEqual([]);
}

test('Scenario: No horizontal page scroll from 320 to 1920 @nightly', async ({ page, request }) => {
	test.setTimeout(300_000);
	await reset(request);
	await page.goto('/welcome');
	for (const width of [320, 390, 768, 1280, 1920]) {
		await page.setViewportSize({ width, height: 900 });
		await expectNoPageScroll(page, 'welcome');
	}

	const { aspects, projects, classes } = await seedWorstCase(request);
	for (const width of [320, 390, 768, 1280, 1920]) {
		await page.setViewportSize({ width, height: 900 });
		for (const [path, name] of routes(aspects[1], projects[0], classes[0])) {
			await page.goto(path);
			await expectNoPageScroll(page, name);
		}
	}

	await page.setViewportSize({ width: 320, height: 812 });
	await page.goto('/sprint');
	await page.getByRole('button', { name: 'Manage', exact: true }).click();
	await expect(page.getByRole('dialog', { name: 'Backlog' })).toBeVisible();
	await expectNoPageScroll(page, 'sprint-manage');

	await page.setViewportSize({ width: 320, height: 812 });
	await reset(request);
	await setClock(request, SUNDAY);
	await seedWorstCase(request);
	await page.goto('/sprint/review');
	await page.getByRole('button', { name: /close/i }).click();
	await expect(page).toHaveURL(/\/sprint\/plan$/);
	await expectNoPageScroll(page, 'plan');
});

test('Scenario: Reduced motion removes movement', async ({ page, request }) => {
	test.setTimeout(120_000);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.addInitScript(() => {
		const moving = new Set<string>();
		(window as unknown as { __moving: Set<string> }).__moving = moving;
		const MOVEMENT = /^(transform|translate|scale|rotate|top|left|right|bottom|inset.*|margin.*|offset.*)$/;
		const sample = () => {
			for (const a of document.getAnimations()) {
				for (const k of (a.effect as KeyframeEffect | null)?.getKeyframes() ?? []) {
					for (const p of Object.keys(k)) if (MOVEMENT.test(p) && k[p as keyof Keyframe] !== undefined && !['offset', 'easing', 'composite', 'computedOffset'].includes(p)) moving.add(p);
				}
			}
			requestAnimationFrame(sample);
		};
		requestAnimationFrame(sample);
	});
	const movement = () => page.evaluate(() => [...(window as unknown as { __moving: Set<string> }).__moving]);

	await seedWorstCase(request);
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: /^Sprint/ }).click();
	await expect(page).toHaveURL(/\/sprint/);
	await expect(page.getByRole('heading', { level: 1, name: 'Sprint' })).toBeVisible();

	await page.getByRole('navigation', { name: 'Sprint view' }).getByRole('link', { name: 'Board' }).click();
	await expect(page).toHaveURL(/view=board$/);
	await page.getByRole('navigation', { name: 'Sprint view' }).getByRole('link', { name: 'By aspect' }).click();

	await page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'New todo' }).click();
	await expect(page.getByRole('dialog', { name: 'New todo' })).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog', { name: 'New todo' })).toHaveCount(0);

	await todoRow(page, 'Clean the fridge').getByRole('button', { name: /^More actions/ }).click();
	await expect(page.getByRole('menu')).toBeVisible();
	await page.keyboard.press('Escape');

	await todoRow(page, 'Clean the fridge').getByRole('button', { name: 'Clean the fridge', exact: true }).click();
	await expect(page.getByRole('dialog', { name: 'Edit todo' })).toBeVisible();
	await page.keyboard.press('Escape');

	// Moving a todo: the Sprint's backlog rail adds one to the sprint.
	const add = page.getByRole('button', { name: 'Add to sprint: Book a physio appointment' });
	await add.click();
	await stays(async () => expect(await movement()).toEqual([]), 500);
	// settled, after the server has answered: an optimistic move that the action refused would be gone by now
	await expect(todoRow(sprintList(page), 'Book a physio appointment')).toBeVisible();
	await expect(todoRow(contextRail(page), 'Book a physio appointment')).toHaveCount(0);
});
