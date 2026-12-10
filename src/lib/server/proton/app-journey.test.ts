import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createFake } from '../../../../scripts/fake-proton.mjs';
import { openDb } from '../db';
import { createAspect } from '../aspects';
import { setDay } from '../sprints';
import { createTodo } from '../todos';
import { createRunner } from './cli';
import { runPass } from './pass';

const FAKE = resolve('scripts/fake-proton.mjs');
const TODAY = '2026-10-14';

let dir: string;
let fake: ReturnType<typeof createFake>;
let saved: string | undefined;
beforeEach(() => {
	dir = mkdtempSync(join(tmpdir(), 'lm-journey-'));
	fake = createFake(dir);
	saved = process.env.FAKE_PROTON_DIR;
	process.env.FAKE_PROTON_DIR = dir;
});
afterEach(() => {
	if (saved === undefined) delete process.env.FAKE_PROTON_DIR;
	else process.env.FAKE_PROTON_DIR = saved;
	rmSync(dir, { recursive: true, force: true });
});

const value = (argv: string[], flag: string) => argv[argv.indexOf(flag) + 1];

function ok<T>(r: { ok: true; value: T } | { ok: false; error: string }): T {
	if (!r.ok) throw new Error(r.error);
	return r.value;
}

describe('sync through the app, server side', () => {
	it('Scenario: A planned todo reaches the CLI with its title, date and times', async () => {
		const db = openDb(':memory:');
		const health = ok(createAspect(db, { name: 'Health', color: 'sage', icon: 'heart' })).id;
		const id = ok(createTodo(db, { title: 'Dentist', aspectId: health }, TODAY)).id;
		ok(setDay(db, id, '2026-10-16', TODAY, { startTime: '18:00', endTime: '19:30' }));

		const outcome = await runPass(db, TODAY, createRunner({ cli: FAKE, profile: 'default' }, { gapMs: 0 }));

		expect(outcome).toMatchObject({ kind: 'done', failed: 0 });
		const create = fake.calls().find((call) => call.op?.kind === 'event.create')!;
		const argv = create.argv as string[];
		expect(['--title', '--start', '--end', '--zone'].map((flag) => value(argv, flag))).toEqual(['Dentist', '2026-10-16T18:00', '2026-10-16T19:30', 'Europe/Berlin']);
		const swapped = ['--start', '2026-10-16T19:30', '--end', '2026-10-16T18:00'];
		expect(['--start', '--end'].map((flag) => value(swapped, flag))).not.toEqual(['2026-10-16T18:00', '2026-10-16T19:30']);
		const { calendars, events } = fake.state();
		expect(Object.values(events).map((event) => ({ calendar: calendars[event.calendarId].name, ...event.spec }))).toMatchObject([
			{ calendar: 'Health', title: 'Dentist', date: '2026-10-16', start: '18:00', end: '19:30' }
		]);
	});
});
