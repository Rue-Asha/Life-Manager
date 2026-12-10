import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createAspect } from '$lib/server/aspects';
import { openDb } from '$lib/server/db';
import { getTodo } from '$lib/server/todos';
import type { Id } from '$lib/types';

const db = openDb(':memory:');
vi.mock('$lib/server/db', async (orig) => ({ ...(await orig<object>()), getDb: () => db }));

const { actions } = await import('./+page.server');

const insert = (sql: string, ...params: (string | number | null)[]): Id => Number(db.prepare(sql).run(...params).lastInsertRowid);

function post(action: 'update' | 'delete', fields: Record<string, string>) {
	const request = new Request(`http://localhost/todos?/${action}`, { method: 'POST', body: new URLSearchParams(fields) });
	return (actions[action] as (event: unknown) => Promise<unknown>)({ request });
}

let uni: Id;
let archivedClass: Id;

beforeEach(() => {
	db.exec('DELETE FROM todos; DELETE FROM classes; DELETE FROM semesters; DELETE FROM aspects');
	const aspect = createAspect(db, { name: 'Uni', color: 'lavender', icon: 'cap' });
	if (!aspect.ok) throw new Error(aspect.error);
	uni = aspect.value.id;
	const semester = insert('INSERT INTO semesters (name, archived_at, created_at) VALUES (?, ?, ?)', 'SS 26', '2026-09-30T10:00:00Z', '2026-04-01');
	archivedClass = insert(
		`INSERT INTO classes (semester_id, name, color, icon, created_at, updated_at) VALUES (?, 'Physics', 'sky', 'book', 'c', 'c')`,
		semester
	);
});

const classTodo = (title: string) =>
	insert('INSERT INTO todos (title, aspect_id, class_id, created_at) VALUES (?, ?, ?, ?)', title, uni, archivedClass, '2026-10-01');

describe('/todos actions on a todo of an archived class', () => {
	it('Scenario: Archived class todo edited via todos is rejected', async () => {
		const id = classTodo('Old lab report');

		const result = await post('update', { id: String(id), title: 'Renamed report', aspectId: String(uni), priority: '0' });

		expect(result).toMatchObject({ status: 409, data: { error: 'archived' } });
		expect(getTodo(db, id)?.title).toBe('Old lab report');
	});

	it('Scenario: Deleting a single todo of an archived class is allowed', async () => {
		const gone = classTodo('Old lab report');
		const kept = classTodo('Old lab notes');

		const result = await post('delete', { id: String(gone) });

		expect(result).toEqual({ ok: true });
		expect(getTodo(db, gone)).toBeNull();
		expect(getTodo(db, kept)?.title).toBe('Old lab notes');
	});
});
