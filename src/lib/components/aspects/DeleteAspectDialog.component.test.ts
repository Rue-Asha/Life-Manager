import { describe, expect, it, vi } from 'vitest';
import { forms, render } from '$lib/testing/component';
import DeleteAspectDialog from './DeleteAspectDialog.svelte';

const aspect = { id: 2, name: 'Uni', color: 'lavender' as const, icon: 'cap' as const, position: 1 };
const targets = [
	{ id: 1, name: 'Health', color: 'sage' as const, icon: 'heart' as const, position: 0 },
	{ id: 3, name: 'Job', color: 'sky' as const, icon: 'briefcase' as const, position: 2 }
];

async function open(usage: { todos: number; rules: number }) {
	const onclose = vi.fn();
	const screen = await render(DeleteAspectDialog, { aspect, usage, targets, onclose });
	const dialog = screen.getByRole('dialog', { name: 'Delete Uni?' });
	await expect.element(dialog).toBeVisible();
	return { screen, dialog, onclose };
}

const submitOf = () => forms.enhance.mock.calls[0][1] as unknown as (input: { cancel: () => void }) => Promise<(o: unknown) => Promise<void>>;

describe('DeleteAspectDialog copy', () => {
	it('the delete count names todos only and the recurring rule gets its own sentence', async () => {
		const { dialog } = await open({ todos: 2, rules: 1 });

		await expect.element(dialog.getByText('Uni has 2 todos. Which aspect should they move to? Its 1 recurring rule moves with them.', { exact: true })).toBeVisible();
		await expect.element(dialog.getByRole('button', { name: 'Move 2 and delete' })).toBeVisible();
	});

	it('Scenario: Delete with a move target (the dialog)', async () => {
		const { dialog } = await open({ todos: 3, rules: 0 });

		await expect.element(dialog.getByText('Uni has 3 todos. Which aspect should they move to?', { exact: true })).toBeVisible();
		await expect.element(dialog.getByRole('button', { name: 'Move 3 and delete' })).toBeVisible();
		const receiver = dialog.getByLabelText('Move them to');
		await expect.element(receiver).toHaveValue('');
		const options = receiver.getByRole('option').elements().map((el) => el.textContent);
		expect(options).toEqual(['Choose an aspect', 'Health', 'Job']);
	});

	it('an aspect with only recurring rules names the rules', async () => {
		const { dialog } = await open({ todos: 0, rules: 2 });

		await expect.element(dialog.getByText('Uni has 2 recurring rules. Which aspect should they move to?', { exact: true })).toBeVisible();
		await expect.element(dialog.getByRole('button', { name: 'Move 2 rules and delete' })).toBeVisible();
	});

	it('Scenario: Delete an empty aspect needs no target (the dialog)', async () => {
		const { dialog } = await open({ todos: 0, rules: 0 });

		await expect.element(dialog.getByText('Uni has no todos or recurring rules.', { exact: true })).toBeVisible();
		expect(dialog.getByLabelText('Move them to').elements()).toHaveLength(0);
		await expect.element(dialog.getByRole('button', { name: 'Delete aspect' })).toBeVisible();
	});
});

describe('DeleteAspectDialog target', () => {
	it('asks for the receiver before it sends anything', async () => {
		const { dialog } = await open({ todos: 3, rules: 0 });
		const cancel = vi.fn();

		await submitOf()({ cancel });

		expect(cancel).toHaveBeenCalledOnce();
		await expect.element(dialog.getByRole('alert')).toHaveTextContent('Pick the aspect that receives them.');
		await expect.element(dialog.getByLabelText('Move them to')).toHaveValue('');
	});

	it('sends once a receiver is picked and closes after the save', async () => {
		const { dialog, onclose } = await open({ todos: 3, rules: 0 });
		await dialog.getByLabelText('Move them to').selectOptions('Job');
		const cancel = vi.fn();
		const update = vi.fn(async () => {});

		const after = await submitOf()({ cancel });
		await after({ result: { type: 'success', status: 200, data: {} }, update });

		expect(cancel).not.toHaveBeenCalled();
		expect(update).toHaveBeenCalledExactlyOnceWith({ reset: false });
		expect(onclose).toHaveBeenCalledOnce();
	});

	it('an empty aspect sends without a receiver', async () => {
		await open({ todos: 0, rules: 0 });
		const cancel = vi.fn();

		await submitOf()({ cancel });

		expect(cancel).not.toHaveBeenCalled();
	});
});
