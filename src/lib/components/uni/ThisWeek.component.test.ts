import { describe, expect, it } from 'vitest';
import { render } from '$lib/testing/component';
import type { ClassRef, SprintClassTodo } from '$lib/types';
import ThisWeek from './ThisWeek.svelte';

const analysis: ClassRef = { id: 1, name: 'Analysis II', color: 'sky', icon: 'book', semesterId: 1, archived: false };
const todo = (id: number, title: string, type: SprintClassTodo['type']): SprintClassTodo => ({ id, title, dueDate: null, classId: 1, type });

describe('This week', () => {
	it('Scenario: Rows show the type by letters, glyph and fill', async () => {
		const screen = await render(ThisWeek, {
			todos: [todo(1, 'Lecture', 'LEC'), todo(2, 'Exercise', 'EXC'), todo(3, 'Other', 'OTH'), todo(4, 'Untyped', null)],
			classes: [analysis],
			today: '2026-10-05'
		});
		const row = (title: string) => screen.getByRole('listitem', { name: title });
		const glyph = (title: string) => row(title).element().querySelector('svg')!.innerHTML;

		await expect.element(row('Lecture').getByText('LEC', { exact: true })).toHaveAttribute('title', 'Lecture');
		await expect.element(row('Exercise').getByText('EXC', { exact: true })).toHaveAttribute('title', 'Exercise');
		await expect.element(row('Other').getByText('OTH', { exact: true })).toHaveAttribute('title', 'Other');
		await expect.element(row('Untyped').getByText('OTH', { exact: true })).toHaveAttribute('title', 'Other');
		expect(new Set([glyph('Lecture'), glyph('Exercise'), glyph('Other')]).size).toBe(3);
		expect(glyph('Untyped')).toBe(glyph('Other'));
	});
});
