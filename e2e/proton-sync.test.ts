import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { reset, seed, setClock, fake, protonOn, protonPass, todoRow, todoRows } from './helpers';
import { sprintList } from './sprint-locators';
import { chooseStatus, statusOf } from './row-locators';

// Wednesday 14 October 2026, midday in Berlin.
const WEDNESDAY = '2026-10-14T10:00:00Z';
const WEEK = '2026-10-12';
const HEALTH = { name: 'Health', color: 'sage', icon: 'heart' } as const;
const UNI = { name: 'Uni', color: 'lavender', icon: 'cap' } as const;

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setClock(request, WEDNESDAY);
});

test.afterAll(async ({ request }) => {
	await setClock(request, null);
});

const editor = (page: Page) => page.getByRole('form', { name: 'Edit todo' });
const row = todoRow;
// What Proton holds after a pass: each event with the name of its calendar. The calls behind it are proven by the unit tests in src/lib/server/proton.
const events = () => {
	const { calendars, events } = fake().state();
	return Object.values(events).map((event) => ({ calendar: calendars[event.calendarId].name, ...event.spec }));
};
const onlyRef = () => Object.keys(fake().state().events)[0];

async function openTodo(page: Page, title: string) {
	await page.getByRole('button', { name: title, exact: true }).click();
	await expect(editor(page)).toBeVisible();
}

test('Scenario: Planning a todo in the app creates its event', async ({ page, request }) => {
	await seed(request, { aspects: [HEALTH], todos: [{ title: 'Dentist', aspect: 0 }] });
	await protonOn(request);

	await page.goto('/backlog');
	await expect(page.getByRole('heading', { level: 1, name: 'Backlog' })).toBeVisible();
	await openTodo(page, 'Dentist');
	await editor(page).getByLabel('Planned', { exact: true }).fill('2026-10-16');
	await editor(page).getByLabel('From', { exact: true }).fill('18:00');
	await editor(page).getByLabel('To', { exact: true }).fill('19:30');
	await page.getByRole('button', { name: 'Save' }).click();
	await expect(editor(page)).toHaveCount(0);

	await protonPass(request);
	expect(events()).toMatchObject([{ calendar: 'Health', title: 'Dentist', date: '2026-10-16', start: '18:00', end: '19:30' }]);
});

test('Scenario: Editing, ticking done and unplanning a todo follow in Proton', async ({ page, request }) => {
	await seed(request, {
		aspects: [HEALTH],
		sprint: { state: 'active', weekStart: WEEK },
		todos: [{ title: 'Dentist', aspect: 0, inSprint: true, day: '2026-10-16', startTime: '18:00', endTime: '19:30' }]
	});
	await protonOn(request);
	await protonPass(request);
	const eventRef = onlyRef();

	await page.goto('/sprint');
	await expect(todoRows(sprintList(page))).toHaveCount(1);
	await openTodo(page, 'Dentist');
	await editor(page).getByLabel('Title').fill('Dentist check-up');
	await page.getByRole('button', { name: 'Save' }).click();
	await expect(editor(page)).toHaveCount(0);
	await expect(row(page, 'Dentist check-up')).toBeVisible();
	await protonPass(request);
	expect(Object.keys(fake().state().events)).toEqual([eventRef]);
	expect(events()).toMatchObject([{ title: 'Dentist check-up' }]);

	await chooseStatus(page, row(page, 'Dentist check-up'), 'Done');
	await expect(statusOf(row(page, 'Dentist check-up'), 'Done')).toBeVisible();
	await protonPass(request);
	expect(Object.keys(fake().state().events)).toEqual([eventRef]);
	expect(events()).toMatchObject([{ title: '✓ Dentist check-up' }]);

	await openTodo(page, 'Dentist check-up');
	await editor(page).getByLabel('Planned', { exact: true }).fill('');
	await page.getByRole('button', { name: 'Save' }).click();
	await expect(editor(page)).toHaveCount(0);
	await protonPass(request);
	expect(events()).toEqual([]);
});

test('Scenario: Deleting a todo in the app deletes its event', async ({ page, request }) => {
	await seed(request, { aspects: [HEALTH], todos: [{ title: 'Dentist', aspect: 0, day: '2026-10-16' }] });
	await protonOn(request);
	await protonPass(request);
	expect(events()).toHaveLength(1);

	await page.goto('/backlog');
	await expect(page.getByRole('heading', { level: 1, name: 'Backlog' })).toBeVisible();
	await openTodo(page, 'Dentist');
	await page.getByRole('button', { name: 'Delete todo', exact: true }).click();
	await page.getByRole('dialog', { name: 'Delete this todo?' }).getByRole('button', { name: 'Delete todo' }).click();
	await expect(row(page, 'Dentist')).toHaveCount(0);
	await protonPass(request);

	expect(events()).toEqual([]);
});

test('Scenario: Editing a rule in the app updates its series', async ({ page, request }) => {
	await seed(request, {
		aspects: [HEALTH],
		rules: [{ title: 'Gym', aspect: 0, weekdays: [1, 4], startTime: '18:00', endTime: '19:30' }]
	});
	await protonOn(request);
	await protonPass(request);
	const seriesRef = onlyRef();

	await page.goto('/recurring');
	await page.getByRole('button', { name: /Gym/ }).click();
	const form = page.getByRole('dialog', { name: 'Edit rule' });
	await form.getByLabel('From').fill('07:00');
	await form.getByLabel('To').fill('08:00');
	await form.getByRole('button', { name: 'Save rule' }).click();
	await expect(form).toBeHidden();
	await expect(
		page
			.getByRole('listitem')
			.filter({ has: page.getByRole('button', { name: /Gym/ }) })
			.getByText('07:00–08:00', { exact: true })
	).toBeVisible();
	await protonPass(request);

	expect(Object.keys(fake().state().events)).toEqual([seriesRef]);
	expect(events()).toMatchObject([{ title: 'Gym', start: '07:00', end: '08:00', rrule: 'FREQ=WEEKLY;BYDAY=MO,TH' }]);
});

test('Scenario: Starting a sprint in the app moves the series', async ({ page, request }) => {
	await seed(request, {
		aspects: [HEALTH],
		rules: [{ title: 'Yoga', aspect: 0, weekdays: [4, 6], startTime: '07:00', endTime: '08:00' }]
	});
	await protonOn(request);
	await protonPass(request);
	const seriesRef = onlyRef();
	expect(fake().state().events[seriesRef].spec.date).toBe('2026-10-15');

	await page.goto('/sprint/plan');
	await page.getByRole('button', { name: /^Start sprint/ }).click();
	await expect(page).toHaveURL(/\/sprint$/);
	const planned = todoRows(sprintList(page)).and(page.locator('[data-day]:not([data-day=""])'));
	await expect(planned.first()).toBeVisible();
	const instances = await planned.count();
	await protonPass(request);

	expect(fake().state().events[seriesRef].spec.date).toBe('2026-10-22');
	expect(Object.keys(fake().state().events)).toHaveLength(1 + instances);
});

test('Scenario: Setting an exam in the app creates its event', async ({ page, request }) => {
	const { classes } = await seed(request, {
		aspects: [HEALTH, UNI],
		uniAspect: 1,
		semesters: [{ name: 'WS 26/27' }],
		classes: [{ semester: 0, name: 'Analysis I' }]
	});
	await protonOn(request);
	await protonPass(request);

	await page.goto(`/uni/classes/${classes[0]}`);
	await page.getByRole('button', { name: 'Edit details' }).click();
	const dialog = page.getByRole('dialog');
	await dialog.getByLabel('Exam date').fill('2026-11-03');
	await dialog.getByLabel('Exam time').fill('09:00');
	await dialog.getByRole('button', { name: 'Save' }).click();
	await expect(dialog).toBeHidden();
	await protonPass(request);

	expect(events()).toMatchObject([{ calendar: 'Uni', title: 'Exam · Analysis I', date: '2026-11-03', start: '09:00', durationMin: 120 }]);
});

test('Scenario: Due date syncs as a bundled event and done removes it', async ({ page, request }) => {
	await seed(request, {
		aspects: [HEALTH],
		sprint: { state: 'active', weekStart: WEEK },
		todos: [{ title: 'File taxes', aspect: 0, inSprint: true }]
	});
	await protonOn(request);

	await page.goto('/sprint');
	await expect(todoRows(sprintList(page))).toHaveCount(1);
	await openTodo(page, 'File taxes');
	await editor(page).getByLabel('Due date').fill('2026-10-20');
	await page.getByRole('button', { name: 'Save' }).click();
	await expect(editor(page)).toHaveCount(0);
	await protonPass(request);

	expect(events()).toMatchObject([{ calendar: 'Health', title: 'Due: File taxes', date: '2026-10-20', start: null, end: null }]);

	await chooseStatus(page, row(page, 'File taxes'), 'Done');
	await expect(statusOf(row(page, 'File taxes'), 'Done')).toBeVisible();
	await protonPass(request);
	expect(events()).toEqual([]);
});
