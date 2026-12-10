import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { posture, reset, seed, setClock } from './helpers';
import { boardColumn } from './sprint-locators';
import { seedWorstCase } from './worst-case';

const main = (page: Page) => page.getByRole('navigation', { name: 'Main' });
const hub = (page: Page) => page.getByRole('main');

async function openMore(page: Page) {
	await main(page).getByRole('button', { name: /^More\b/ }).click();
	return page.getByRole('menu', { name: 'More' });
}

const PROJECTS = {
	aspects: [{ name: 'IT' }],
	itAspect: 0,
	projects: [
		{ name: 'A', status: 'active' },
		{ name: 'B', status: 'active' },
		{ name: 'C', status: 'backlog' },
		{ name: 'D', status: 'implemented' }
	]
} as const;

const UNI = {
	aspects: [{ name: 'Studies' }],
	uniAspect: 0,
	semesters: [{ name: 'WS 26/27' }, { name: 'SS 26', archivedAt: '2026-09-01T10:00:00.000Z' }],
	classes: [
		{ semester: 0, name: 'Analysis I' },
		{ semester: 0, name: 'Algorithms' },
		{ semester: 1, name: 'Old class' }
	]
} as const;

test.beforeEach(async ({ request }) => {
	await reset(request);
});

test('Scenario: Projects entry counts active projects @both', async ({ page, request }) => {
	await seed(request, { ...PROJECTS, projects: [...PROJECTS.projects] });

	if (posture(page) === 'desktop') {
		await page.goto('/');
		await expect((await openMore(page)).getByRole('menuitem', { name: /^Projects/ })).toHaveText('Projects 2');
	} else {
		await page.goto('/menu');
		await expect(hub(page).getByRole('link', { name: /^Projects/ })).toHaveText(/^\s*Projects\s+IT projects\s+2\s*$/);
	}
});

test('Scenario: Zero active projects shows no count @both', async ({ page, request }) => {
	await seed(request, { aspects: [{ name: 'IT' }], itAspect: 0, projects: [{ name: 'Idea', status: 'backlog' }] });

	if (posture(page) === 'desktop') {
		await page.goto('/');
		await expect((await openMore(page)).getByRole('menuitem', { name: /^Projects/ })).toHaveText('Projects');
	} else {
		await page.goto('/menu');
		await expect(hub(page).getByRole('link', { name: /^Projects/ })).not.toContainText(/\d/);
	}
});

test('Scenario: Uni entry counts open class todos in active semesters @both', async ({ page, request }) => {
	await seed(request, {
		...UNI,
		semesters: [...UNI.semesters],
		classes: [...UNI.classes],
		todos: [
			{ title: 'Sheet 1', aspect: 0, class: 0, type: 'EXC' },
			{ title: 'Sheet 2', aspect: 0, class: 1, type: 'EXC' },
			{ title: 'Sheet 0', aspect: 0, class: 0, type: 'EXC', status: 'done', completedAt: '2026-10-01T10:00:00.000Z' },
			{ title: 'Archived sheet', aspect: 0, class: 2, type: 'EXC' },
			{ title: 'Enrol', aspect: 0 }
		]
	});

	if (posture(page) === 'desktop') {
		await page.goto('/');
		await expect((await openMore(page)).getByRole('menuitem', { name: /^Uni/ })).toHaveText('Uni 2');
	} else {
		await page.goto('/menu');
		await expect(hub(page).getByRole('link', { name: /^Uni/ })).toHaveText(/^\s*Uni\s+Semesters and classes\s+2\s*$/);
	}
});

test('Scenario: Zero open class todos shows no count @both', async ({ page, request }) => {
	await seed(request, { aspects: [{ name: 'Studies' }], uniAspect: 0, semesters: [{ name: 'WS 26/27' }], classes: [{ semester: 0, name: 'Analysis I' }] });

	if (posture(page) === 'desktop') {
		await page.goto('/');
		await expect((await openMore(page)).getByRole('menuitem', { name: /^Uni/ })).toHaveText('Uni');
	} else {
		await page.goto('/menu');
		await expect(hub(page).getByRole('link', { name: /^Uni/ })).not.toContainText(/\d/);
	}
});

const settle = (page: Page) =>
	page.evaluate(async () => {
		for (let last = -1, same = 0, n = 0; same < 6 && n < 80; n++) {
			await new Promise((done) => requestAnimationFrame(done));
			same = scrollY === last ? same + 1 : 0;
			last = scrollY;
		}
	});

// Tall enough to scroll at both postures; scrolled part-way so a jump to the top is as visible as a jump down.
async function scrolled(page: Page, path: string) {
	await page.goto(path);
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	const y = await page.evaluate(() => {
		const room = document.documentElement.scrollHeight - innerHeight;
		scrollTo(0, Math.min(300, Math.floor(room / 2)));
		return scrollY;
	});
	// From 768 px the top bar turns into the sticky capsule once the page has scrolled; focus before that scrolls it back into view.
	if ((page.viewportSize()?.width ?? 0) >= 768) await expect(page.locator('.app-bar[data-scrolled]')).toHaveCount(1);
	return y;
}

test.describe('scroll position @both', () => {
	test.beforeEach(async ({ request }) => {
		await seedWorstCase(request);
	});

	test.afterAll(async ({ request }) => {
		await setClock(request, null);
	});

	test('Scenario: Opening and closing an overlay keeps the scroll position', async ({ page }) => {
		// three routes, each opened twice over worst-case data: ~10 s here, past the 30 s default on the CI runner
		test.slow();
		for (const path of ['/', '/sprint', '/backlog']) {
			const before = await scrolled(page, path);
			await main(page).getByRole('button', { name: 'New todo' }).click();
			await expect(page.getByRole('dialog', { name: 'New todo' })).toBeVisible();
			await settle(page);
			expect(await page.evaluate(() => scrollY), `${path}: scroll with New todo open`).toBe(before);
			await page.keyboard.press('Escape');
			await expect(page.getByRole('dialog', { name: 'New todo' })).toHaveCount(0);
			await settle(page);
			expect(await page.evaluate(() => scrollY), `${path}: scroll after New todo closed`).toBe(before);

			const title = page.locator('li.row .text > button.title').first();
			await title.evaluate((el) => (el.closest('li') as HTMLElement).scrollIntoView({ block: 'center' }));
			const mid = await page.evaluate(() => scrollY);
			await title.click();
			await expect(page.getByRole('dialog', { name: 'Edit todo' })).toBeVisible();
			await settle(page);
			expect(await page.evaluate(() => scrollY), `${path}: scroll with the editor open`).toBe(mid);
			await page.keyboard.press('Escape');
			await expect(page.getByRole('dialog', { name: 'Edit todo' })).toHaveCount(0);
			await settle(page);
			expect(await page.evaluate(() => scrollY), `${path}: scroll after the editor closed`).toBe(mid);
		}
	});

	test('Scenario: Focusing a bar control keeps the scroll position', async ({ page }) => {
		const before = await scrolled(page, '/');
		for (const link of await main(page).getByRole('link').all()) {
			await link.focus();
			await settle(page);
			expect(await page.evaluate(() => scrollY), `focus on "${await link.textContent()}"`).toBe(before);
		}
	});
});

// Wednesday 7 October 2026 in Berlin, mid-sprint.
test.describe('view transitions', () => {
	test.beforeEach(async ({ page, request }) => {
		await page.emulateMedia({ reducedMotion: 'no-preference' });
		await reset(request);
		await setClock(request, '2026-10-07T10:00:00Z');
		await seed(request, {
			aspects: [{ name: 'Health' }],
			sprint: { state: 'active', weekStart: '2026-10-05' },
			todos: [{ title: 'Morning run', inSprint: true }]
		});
	});

	test.afterAll(async ({ request }) => {
		await setClock(request, null);
	});

	async function spyOnViewTransitions(page: Page) {
		await page.addInitScript(() => {
			const w = window as unknown as { __transitions: number };
			w.__transitions = 0;
			const original = document.startViewTransition?.bind(document);
			if (!original) return;
			document.startViewTransition = ((arg: Parameters<typeof original>[0]) => {
				w.__transitions++;
				return original(arg);
			}) as typeof document.startViewTransition;
		});
	}

	const transitions = (page: Page) => page.evaluate(() => (window as unknown as { __transitions: number }).__transitions);

	async function navigateAndSwitchView(page: Page) {
		await page.goto('/');
		await expect(page.getByRole('heading', { level: 1, name: 'Today' })).toBeVisible();
		await main(page).getByRole('link', { name: /^Sprint/ }).click();
		await expect(page).toHaveURL(/\/sprint$/);
		await expect(page.getByRole('heading', { level: 1, name: 'Sprint' })).toBeVisible();
		const afterLink = await transitions(page);
		await page.getByRole('navigation', { name: 'Sprint view' }).getByRole('link', { name: 'Board' }).click();
		await expect(page).toHaveURL(/view=board$/);
		await expect(boardColumn(page, 'doing')).toBeVisible();
		return { afterLink, afterSwitch: await transitions(page) };
	}

	test('Scenario: Route changes and view switches use a view transition', async ({ page }) => {
		await spyOnViewTransitions(page);
		const { afterLink, afterSwitch } = await navigateAndSwitchView(page);
		expect(afterLink).toBe(1);
		expect(afterSwitch).toBe(2);
	});

	test('Scenario: Navigation without View Transitions is instant', async ({ page }) => {
		const errors: string[] = [];
		page.on('console', (message) => {
			if (message.type() === 'error') errors.push(message.text());
		});
		page.on('pageerror', (error) => errors.push(error.message));
		await page.addInitScript(() => {
			delete (Document.prototype as { startViewTransition?: unknown }).startViewTransition;
		});

		await page.goto('/');
		expect(await page.evaluate(() => 'startViewTransition' in document)).toBe(false);
		await main(page).getByRole('link', { name: /^Backlog/ }).click();
		await expect(page.getByRole('heading', { level: 1, name: 'Backlog' })).toBeVisible();
		expect(errors).toEqual([]);
	});

	test('Scenario: Reduced motion navigates without a transition', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await spyOnViewTransitions(page);
		const { afterLink, afterSwitch } = await navigateAndSwitchView(page);
		expect(afterLink).toBe(0);
		expect(afterSwitch).toBe(0);
	});
});
