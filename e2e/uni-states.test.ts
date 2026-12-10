import { expect, test } from './fixtures';
import { reset, seed, setClock, todoRows } from './helpers';
import { classCards, notesRegion, semesterSection, sprintTodos } from './uni-locators';

// Monday 5 October 2026 in Berlin; the active sprint runs Monday 5 to Sunday 11 October.
const NOW = '2026-10-05T10:00:00Z';

test.beforeEach(async ({ request }) => {
	await reset(request);
	await setClock(request, NOW);
});

test.afterAll(async ({ request }) => {
	await setClock(request, null);
});

const UNI = { name: 'Uni', color: 'lavender', icon: 'book' } as const;

test('Scenario: Uni overview shows semesters, This week and the grade line', async ({ page, request }) => {
	await seed(request, {
		aspects: [UNI],
		uniAspect: 0,
		semesters: [{ name: 'WS 26/27' }],
		classes: [
			{ semester: 0, name: 'Analysis II', grade: '1.3', ects: 5 },
			{ semester: 0, name: 'Algorithms', grade: '2.0', ects: 5 }
		],
		sprint: { state: 'active', weekStart: '2026-10-05' },
		todos: [{ title: 'Sheet 4', aspect: 0, class: 0, type: 'EXC', inSprint: true }]
	});
	await page.goto('/uni');

	await expect(page.getByRole('heading', { level: 1, name: 'Uni' })).toBeVisible();
	await expect(page.getByText(/^Overall average/)).toContainText('1.65');
	await expect(page.getByText(/^Overall average/)).toContainText('10 ECTS earned');
	await expect(classCards(semesterSection(page, 'WS 26/27'))).toHaveCount(2);
	await expect(todoRows(sprintTodos(page))).toHaveText([/Sheet 4/]);
	await expect(notesRegion(page)).toContainText('No notes yet');
});

// Wednesday 7 October 2026: the active sprint runs Monday 5 to Sunday 11 October.
const WEDNESDAY = '2026-10-07T10:00:00Z';

const heading = (page: import('@playwright/test').Page) => page.getByRole('heading', { level: 1 });

test('Scenario: Class without exam and grade @phone', async ({ page, request }) => {
	await setClock(request, WEDNESDAY);
	const { classes } = await seed(request, {
		aspects: [UNI],
		uniAspect: 0,
		semesters: [{ name: 'WS 26/27' }],
		classes: [{ semester: 0, name: 'Operating Systems' }]
	});
	await page.goto(`/uni/classes/${classes[0]}`);

	await expect(heading(page)).toHaveText('Operating Systems');
	const details = page.getByRole('region', { name: 'Details', exact: true });
	await expect(details.getByText('Exam')).toHaveCount(0);
	await expect(details).not.toContainText(/in \d+ d|today/);
	await expect(details).toContainText('No grade yet');
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
