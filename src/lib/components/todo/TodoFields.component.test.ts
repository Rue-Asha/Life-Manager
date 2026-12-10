import { describe, expect, it } from 'vitest';
import { render } from '$lib/testing/component';
import TodoFields from './TodoFields.svelte';

const props = { aspects: [{ id: 1, name: 'Health', color: 'sage' as const, icon: 'heart' as const, position: 0 }], aspectId: 1, priority: 0 as const, dueDate: '' as const, planned: true };
const exact = { exact: true };

const planned = (extra: Record<string, unknown> = {}) => render(TodoFields, { ...props, plannedDay: '2026-11-03', ...extra });

describe('TodoFields time slot', () => {
	it('Regression: the time row appears only once a day is planned', async () => {
		const screen = await render(TodoFields, { ...props, plannedDay: '' });
		expect(screen.getByLabelText('From', exact).elements()).toHaveLength(0);
		expect(screen.getByLabelText('To', exact).elements()).toHaveLength(0);

		await screen.getByLabelText('Planned', exact).fill('2026-11-03');

		await expect.element(screen.getByLabelText('From', exact)).toBeVisible();
		await expect.element(screen.getByLabelText('To', exact)).toBeVisible();
		await screen.getByLabelText('To', exact).fill('19:30');
		await screen.getByLabelText('From', exact).fill('18:00');
		await expect.element(screen.getByLabelText('To', exact)).toHaveValue('19:30');
		await expect.element(screen.getByText('1 h 30 min', exact)).toBeVisible();
	});

	it('Regression: Add time and the length chips set To', async () => {
		const screen = await planned();
		const from = screen.getByLabelText('From', exact);
		const to = screen.getByLabelText('To', exact);

		await screen.getByRole('button', { name: 'Add time' }).click();

		await expect.poll(() => (from.element() as HTMLInputElement).value).toMatch(/^\d\d:00$/);
		const start = (from.element() as HTMLInputElement).value;
		const plusHours = (hours: number) => `${String(Number(start.slice(0, 2)) + hours).padStart(2, '0')}${start.slice(2)}`;
		await expect.element(to).toHaveValue(plusHours(1));
		await expect.element(screen.getByRole('button', { name: '1h', ...exact })).toHaveAttribute('aria-pressed', 'true');

		await screen.getByRole('button', { name: '2h', ...exact }).click();

		await expect.element(to).toHaveValue(plusHours(2));
		await expect.element(screen.getByRole('button', { name: '2h', ...exact })).toHaveAttribute('aria-pressed', 'true');
		await expect.element(screen.getByRole('button', { name: '1h', ...exact })).toHaveAttribute('aria-pressed', 'false');
		await expect.element(screen.getByText('2 h', exact)).toBeVisible();
	});

	it('Regression: moving From keeps the length of the slot', async () => {
		const screen = await planned({ startTime: '18:00', endTime: '19:30' });

		await screen.getByLabelText('From', exact).fill('09:00');

		await expect.element(screen.getByLabelText('To', exact)).toHaveValue('10:30');
		await expect.element(screen.getByText('1 h 30 min', exact)).toBeVisible();
	});

	it('Scenario: Retyping From after clearing it restores the slot length', async () => {
		const screen = await planned({ startTime: '18:00', endTime: '19:30' });
		const from = screen.getByLabelText('From', exact);
		const to = screen.getByLabelText('To', exact);

		await from.fill('');
		await expect.element(to).toHaveValue('');

		await from.fill('09:00');

		await expect.element(to).toHaveValue('10:30');
		await expect.element(screen.getByText('1 h 30 min', exact)).toBeVisible();
	});
});
