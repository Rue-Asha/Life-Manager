import { describe, expect, it, vi } from 'vitest';
import { render } from '$lib/testing/component';
import type { Todo } from '$lib/types';
import Page from './+page.svelte';

const canDrag = vi.hoisted(() => ({ current: true }));
vi.mock('$lib/dnd', async (orig) => ({ ...(await orig<typeof import('$lib/dnd')>()), canDrag }));

const aspect = { id: 1, name: 'Health', color: 'sage', icon: 'heart', position: 0 };
const todo = (id: number, title: string): Todo => ({
	id,
	title,
	aspectId: 1,
	notes: '',
	priority: 0,
	dueDate: null,
	sprintId: null,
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
});

// the plan page with an empty draft and one backlog todo
const emptyDraft = {
	today: '2026-10-07',
	weekStart: '2026-10-05',
	planned: [],
	suggested: [],
	auto: [],
	backlog: [todo(1, 'Clean the fridge')],
	aspects: [aspect]
};

describe('plan page', () => {
	it('Scenario: Empty draft hint differs for pointer and touch (pointer)', async () => {
		canDrag.current = true;
		const screen = await render(Page, { data: emptyDraft, form: null } as never);

		const draft = screen.getByRole('region', { name: /^This sprint\b/ });
		await expect.element(draft.getByText('Drag todos here from the backlog.')).toBeVisible();
		await expect.element(screen.getByText('Add todos from the backlog below.')).not.toBeInTheDocument();
	});

	it('Scenario: Empty draft hint differs for pointer and touch (touch)', async () => {
		canDrag.current = false;
		const screen = await render(Page, { data: emptyDraft, form: null } as never);

		const draft = screen.getByRole('region', { name: /^This sprint\b/ });
		await expect.element(draft.getByText('Add todos from the backlog below.')).toBeVisible();
		await expect.element(screen.getByText('Drag todos here from the backlog.')).not.toBeInTheDocument();
	});
});
