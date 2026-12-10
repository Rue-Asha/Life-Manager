import { describe, expect, it } from 'vitest';
import { render } from '$lib/testing/component';
import type { SprintPhase } from '$lib/types';
import Page from './+page.svelte';

const aspect = { id: 1, name: 'Health', color: 'sage', icon: 'heart', position: 0 };
// a todo that sits in a sprint row's data: the page must not show it while no sprint is running
const stray = {
	id: 1,
	title: 'Stray sprint todo',
	aspectId: 1,
	notes: '',
	priority: 0,
	dueDate: null,
	sprintId: 1,
	status: 'todo',
	day: null,
	startTime: null,
	endTime: null,
	recurring: false,
	ruleId: null,
	projectId: null,
	classId: null,
	type: null,
	revisedAt: null,
	checklist: [],
	createdAt: '',
	completedAt: null
};
const withoutSprint = (phase: SprintPhase) => ({
	view: 'aspect',
	phase,
	today: '2026-10-07',
	todos: [stray],
	sprintDays: null,
	backlog: [],
	progress: {},
	backlogCounts: {},
	aspects: [aspect]
});

describe('sprint page', () => {
	it('Scenario: Phase prompts replace the sprint', async () => {
		const screen = await render(Page, { data: withoutSprint('none'), form: null, params: {} } as never);
		const views = screen.getByRole('navigation', { name: 'Sprint view' });
		const prompt = screen.getByRole('region', { name: 'Sprint prompt' });

		await expect.element(prompt.getByRole('link', { name: 'Plan your week', exact: true })).toBeVisible();
		await expect.element(views).not.toBeInTheDocument();
		await expect.element(screen.getByRole('listitem', { name: /\S/ })).not.toBeInTheDocument();

		await screen.rerender({ data: withoutSprint('planning') as never });
		await expect.element(prompt.getByRole('link', { name: 'Continue planning', exact: true })).toBeVisible();
		await expect.element(views).not.toBeInTheDocument();
		await expect.element(screen.getByRole('listitem', { name: /\S/ })).not.toBeInTheDocument();

		// the sprint of the week before is still active, so only the review prompt shows
		await screen.rerender({ data: withoutSprint('review-required') as never });
		await expect.element(prompt.getByRole('link', { name: 'Review the sprint', exact: true })).toBeVisible();
		expect(prompt.getByRole('link').elements()).toHaveLength(1);
		await expect.element(screen.getByRole('link', { name: 'Plan your week' })).not.toBeInTheDocument();
		await expect.element(views).not.toBeInTheDocument();
		await expect.element(screen.getByRole('listitem', { name: /\S/ })).not.toBeInTheDocument();
	});
});
