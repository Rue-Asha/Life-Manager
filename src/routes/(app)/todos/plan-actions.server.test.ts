import type { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setTestNow } from '$lib/server/clock';
import { openDb } from '$lib/server/db';
import { getTodo } from '$lib/server/todos';
import type { SeedInput } from '../../__test/seed/+server';

let db: DatabaseSync;
vi.mock('$lib/server/db', async (orig) => ({ ...(await orig<typeof import('$lib/server/db')>()), getDb: () => db }));

const { actions } = await import('./+page.server');
const { POST: seedRoute } = await import('../../__test/seed/+server');

const seed = (input: SeedInput) =>
	seedRoute({ request: new Request('http://localhost/__test/seed', { method: 'POST', body: JSON.stringify(input) }) } as never);

const post = (action: 'setDay' | 'update', form: Record<string, string>) =>
	(actions[action] as (event: unknown) => Promise<{ status: number; data: { error: string } }>)({
		request: new Request(`http://localhost/todos?/${action}`, { method: 'POST', body: new URLSearchParams(form) })
	});

describe('planning actions', () => {
	beforeEach(() => {
		vi.stubEnv('LM_TEST', '1');
		db = openDb(':memory:');
		setTestNow(new Date('2026-10-07T10:00:00Z'));
	});

	afterEach(() => {
		setTestNow(null);
		vi.unstubAllEnvs();
	});

	it('Scenario: Archived class todo cannot be planned', async () => {
		const { todos, aspects } = await (
			await seed({
				aspects: [{ name: 'Health' }, { name: 'Uni', color: 'lavender', icon: 'book' }],
				uniAspect: 1,
				semesters: [{ name: 'SS 26', archivedAt: '2026-09-30T10:00:00Z' }],
				classes: [{ semester: 0, name: 'Physics' }],
				todos: [{ title: 'Old lab report', aspect: 1, class: 0, day: '2026-10-20', startTime: '18:00' }]
			})
		).json();
		const [id] = todos;

		const setDay = await post('setDay', { id: String(id), day: '2026-10-27', startTime: '09:00', endTime: '10:00' });
		expect(setDay.status).toBe(409);
		expect(setDay.data.error).toBe('archived');

		const update = await post('update', {
			id: String(id),
			aspectId: String(aspects[1]),
			day: '2026-10-27',
			startTime: '09:00',
			endTime: '10:00'
		});
		expect(update.status).toBe(409);
		expect(update.data.error).toBe('archived');

		expect(getTodo(db, id)).toMatchObject({ day: '2026-10-20', startTime: '18:00', endTime: null });
	});
});
