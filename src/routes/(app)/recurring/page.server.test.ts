import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createAspect } from '$lib/server/aspects';
import { openDb } from '$lib/server/db';
import { listRules } from '$lib/server/recurring';

const db = openDb(':memory:');
vi.mock('$lib/server/db', async (orig) => ({ ...(await orig<object>()), getDb: () => db }));

const { actions } = await import('./+page.server');

function create(fields: [string, string][]) {
	const request = new Request('http://localhost/recurring?/create', { method: 'POST', body: new URLSearchParams(fields) });
	return (actions.create as (event: unknown) => Promise<unknown>)({ request });
}

let health: number;

beforeEach(() => {
	db.exec('DELETE FROM recurring_rules; DELETE FROM aspects');
	const aspect = createAspect(db, { name: 'Health', color: 'sage', icon: 'heart' });
	if (!aspect.ok) throw new Error(aspect.error);
	health = aspect.value.id;
});

describe('/recurring create action', () => {
	it('rule form shows weekdays-required inline and stores nothing (the action)', async () => {
		const result = await create([
			['title', 'Gym'],
			['aspectId', String(health)]
		]);

		expect(result).toMatchObject({ status: 400, data: { error: 'weekdays-required', field: 'weekdays' } });
		expect(listRules(db)).toEqual([]);
	});

	it('a rule with a weekday is stored', async () => {
		const result = await create([
			['title', 'Gym'],
			['aspectId', String(health)],
			['weekday', '1']
		]);

		expect(result).toBeUndefined();
		expect(listRules(db).map((rule) => [rule.title, rule.weekdays])).toEqual([['Gym', [1]]]);
	});
});
