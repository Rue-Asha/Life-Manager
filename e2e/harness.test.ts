import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { dataBeforeBoot, expect, test } from './fixtures';
import { fake, reset, seed, stays } from './helpers';

test('Scenario: App is hydrated before tests interact', async ({ page, request }) => {
	await reset(request);
	await seed(request, { aspects: [{ name: 'Health' }] });
	const hydrated = () => page.locator('html[data-hydrated]').count();

	await page.goto('/');
	expect(await hydrated()).toBe(1);
	await page.goto('/aspects');
	expect(await hydrated()).toBe(1);
	await page.goBack();
	expect(await hydrated()).toBe(1);
	await page.goForward();
	expect(await hydrated()).toBe(1);
	await page.reload();
	expect(await hydrated()).toBe(1);
});

test('Scenario: Each worker gets its own server and database', async ({ request, server, baseURL }, info) => {
	await reset(request);
	await seed(request, { aspects: [{ name: `Worker ${server.port}` }] });
	fake().fail({ kind: '*', code: 1, error: 'worker check' });

	expect(server.port).toBe(Number(process.env.PORT ?? 4173) + info.workerIndex);
	expect(server.db).toBe(resolve(`.e2e/${server.port}.db`));
	expect(server.protonDir).toBe(resolve(`.e2e/${server.port}-proton`));
	expect(baseURL).toBe(`http://localhost:${server.port}`);
	expect((await request.get('/healthz')).url()).toBe(`http://localhost:${server.port}/healthz`);
	const db = new DatabaseSync(server.db, { readOnly: true });
	try {
		expect(db.prepare('SELECT name FROM aspects').all()).toEqual([{ name: `Worker ${server.port}` }]);
	} finally {
		db.close();
	}
	expect(existsSync(join(server.protonDir, 'failures.json')), 'fake() writes into the worker dir').toBe(true);
	expect(existsSync('data') ? readdirSync('data').sort() : [], 'nothing written under data/').toEqual(dataBeforeBoot);
	await reset(request);
});

test('Scenario: Nothing-happens checks watch an explicit window', async ({ page }) => {
	await page.setContent('<p>calm</p>');
	let looks = 0;
	await stays(async () => {
		looks++;
		await expect(page.locator('p')).toHaveText('calm', { timeout: 1 });
	}, 500);
	expect(looks, 'polled across the 500 ms window, 50 ms apart').toBeGreaterThanOrEqual(10);

	let changedAt = 0;
	looks = 0;
	const watched = stays(async () => {
		if (++looks === 3) await page.locator('p').evaluate((p) => (p.textContent = 'changed'));
		if ((await page.locator('p').textContent()) !== 'calm') {
			changedAt ||= looks;
			throw new Error('the paragraph changed');
		}
	}, 60_000);
	await expect(watched).rejects.toThrow('the paragraph changed');
	expect(looks, 'failed on the first look that saw the change').toBe(changedAt);
	expect(changedAt).toBe(3);
});
