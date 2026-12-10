import type { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setTestNow } from '$lib/server/clock';
import { openDb } from '$lib/server/db';
import type { SeedInput } from '../__test/seed/+server';
import type { SprintPhase, Todo } from '$lib/types';

let db: DatabaseSync;
vi.mock('$lib/server/db', async (orig) => ({ ...(await orig<typeof import('$lib/server/db')>()), getDb: () => db }));

const { load } = await import('./+page.server');
const { POST: seedRoute } = await import('../__test/seed/+server');

interface TodayData {
	aspects: { id: number; name: string }[];
	today: string;
	phase: SprintPhase;
	activeSprintId: number | null;
	sprintDays: string[];
	overdue: Todo[];
	todos: Todo[];
	dueToday: Todo[];
}

const seed = (input: SeedInput) =>
	seedRoute({ request: new Request('http://localhost/__test/seed', { method: 'POST', body: JSON.stringify(input) }) } as never);
const at = (iso: string) => setTestNow(new Date(iso));
const fresh = () => (db = openDb(':memory:'));
const today = () => load({} as never) as unknown as TodayData;
const titles = (todos: Todo[]) => todos.map((t) => t.title);
const listed = (data: TodayData) => titles([...data.todos, ...data.overdue, ...data.dueToday]);

// Wednesday 7 October 2026 in Berlin; its sprint week starts Monday 5 October.
const NOW = '2026-10-07T10:00:00Z';
const ACTIVE = { state: 'active', weekStart: '2026-10-05' } as const;
const ASPECTS = [
	{ name: 'Health', color: 'sage', icon: 'heart' },
	{ name: 'Finance', color: 'lagoon', icon: 'wallet' }
] as const;

beforeEach(() => {
	vi.stubEnv('LM_TEST', '1');
	fresh();
	at(NOW);
});

afterEach(() => {
	setTestNow(null);
	vi.unstubAllEnvs();
});

describe('Today load', () => {
	it("Scenario: Today shows today's sprint todos and overdue todos", async () => {
		const { aspects } = await (
			await seed({
				aspects: [...ASPECTS],
				sprint: ACTIVE,
				todos: [
					{ title: 'Morning run', aspect: 0, inSprint: true, day: '2026-10-07' },
					{ title: 'Book a physio appointment', aspect: 0, inSprint: true, day: '2026-10-08' },
					{ title: 'Send tax receipts', aspect: 1, dueDate: '2026-10-06' }
				]
			})
		).json();
		const data = today();

		expect(data.phase).toBe('running');
		expect(titles(data.todos)).toEqual(['Morning run']);
		expect(data.todos[0].aspectId).toBe(aspects[0]);
		expect(titles(data.overdue)).toEqual(['Send tax receipts']);
		expect(data.overdue[0].aspectId).toBe(aspects[1]);
		expect(data.aspects.map((a) => a.name)).toEqual(['Health', 'Finance']);
		expect(listed(data)).not.toContain('Book a physio appointment');
	});

	it('Scenario: Overdue todo planned for today shows once on Today', async () => {
		await seed({
			aspects: [...ASPECTS],
			sprint: ACTIVE,
			todos: [{ title: 'Pay the rent', aspect: 1, inSprint: true, day: '2026-10-07', dueDate: '2026-10-01' }]
		});
		let data = today();
		expect(listed(data)).toEqual(['Pay the rent']);
		expect(titles(data.overdue)).toEqual(['Pay the rent']);

		fresh();
		await seed({ aspects: [...ASPECTS], todos: [{ title: 'Send tax receipts', aspect: 1, dueDate: '2026-10-06', day: '2026-10-07' }] });
		data = today();
		expect(data.phase).toBe('none');
		expect(listed(data)).toEqual(['Send tax receipts']);
		expect(titles(data.overdue)).toEqual(['Send tax receipts']);
	});

	it('Scenario: Backlog todos due today are listed only when today is not a sprint day', async () => {
		const aspects = [...ASPECTS];
		await seed({ aspects, sprint: ACTIVE, todos: [{ title: 'Call the landlord', aspect: 1, dueDate: '2026-10-07' }] });
		let data = today();
		expect(data.sprintDays).toContain(data.today);
		expect(listed(data)).toEqual([]);

		fresh();
		await seed({
			aspects,
			sprint: { state: 'active', weekStart: '2026-10-12' },
			todos: [{ title: 'Call the landlord', aspect: 1, dueDate: '2026-10-11' }]
		});
		at('2026-10-11T18:00:00Z');
		data = today();
		expect(data.sprintDays).not.toContain(data.today);
		expect(titles(data.dueToday)).toEqual(['Call the landlord']);

		fresh();
		await seed({ aspects, todos: [{ title: 'Call the landlord', aspect: 1, dueDate: '2026-10-11' }] });
		data = today();
		expect(data.phase).toBe('none');
		expect(titles(data.dueToday)).toEqual(['Call the landlord']);
	});

	it('Scenario: Today without an active sprint prompts to plan', async () => {
		await seed({ aspects: [...ASPECTS], todos: [{ title: 'Send tax receipts', dueDate: '2026-10-06' }] });
		const data = today();

		expect(data.phase).toBe('none');
		expect(data.activeSprintId).toBeNull();
		expect(titles(data.overdue)).toEqual(['Send tax receipts']);
	});

	it('Scenario: Today with a pending review prompts to review', async () => {
		await seed({
			aspects: [...ASPECTS],
			sprint: ACTIVE,
			todos: [{ title: 'Weekly reset', inSprint: true, day: '2026-10-11' }]
		});

		// Sunday of the sprint's week: the review is available and the day is still the sprint's.
		at('2026-10-11T10:00:00Z');
		let data = today();
		expect(data.phase).toBe('review-available');
		expect(titles(data.todos)).toEqual(['Weekly reset']);

		// The Monday after: the review is required.
		at('2026-10-12T10:00:00Z');
		data = today();
		expect(data.phase).toBe('review-required');
	});

	it('Scenario: Nothing today shows a calm empty state', async () => {
		await seed({
			aspects: [...ASPECTS],
			sprint: ACTIVE,
			todos: [
				{ title: 'Book a physio appointment', inSprint: true, day: '2026-10-08' },
				{ title: 'Paid the rent', dueDate: '2026-10-01', status: 'done' }
			]
		});
		const data = today();

		expect(data.phase).toBe('running');
		expect(listed(data)).toEqual([]);
	});

	it('Scenario: Planned-today backlog todo shows on Today between sprints', async () => {
		await seed({
			aspects: [...ASPECTS],
			sprint: { state: 'closed', weekStart: '2026-10-12' },
			todos: [
				{ title: 'Dentist', aspect: 1, day: '2026-10-18', startTime: '18:00' },
				{ title: 'Next week', aspect: 1, day: '2026-10-19' }
			]
		});
		at('2026-10-18T10:00:00Z');
		const data = today();

		expect(listed(data)).toEqual(['Dentist']);
		expect(data.dueToday[0].aspectId).toBe(data.aspects[1].id);
	});
});
