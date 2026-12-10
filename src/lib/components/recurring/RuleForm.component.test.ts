import { describe, expect, it, vi } from 'vitest';
import { forms, render } from '$lib/testing/component';
import RuleForm from './RuleForm.svelte';

const aspects = [
	{ id: 1, name: 'Health', color: 'sage' as const, icon: 'heart' as const, position: 0 },
	{ id: 2, name: 'Uni', color: 'lavender' as const, icon: 'cap' as const, position: 1 }
];

async function mount() {
	const onsaved = vi.fn();
	const screen = await render(RuleForm, { aspects, formId: 'rule-form', onsaved });
	return { screen, onsaved };
}

// What the form does with the action's answer: the handler enhance() was given returns the callback that gets the result.
async function answer(result: unknown) {
	const submit = forms.enhance.mock.calls[0][1] as unknown as (input: unknown) => Promise<(o: unknown) => Promise<void>>;
	const update = vi.fn(async () => {});
	await (await submit({}))({ result, update });
	return update;
}

const failure = (data: { error: string; field: string }) => ({ type: 'failure', status: 400, data });

describe('RuleForm failures', () => {
	it('rule form shows weekdays-required inline and stores nothing', async () => {
		const { screen, onsaved } = await mount();
		await screen.getByLabelText('Title').fill('Gym');

		const update = await answer(failure({ error: 'weekdays-required', field: 'weekdays' }));

		await expect.element(screen.getByRole('alert')).toHaveTextContent('Pick at least one day.');
		await expect.element(screen.getByRole('checkbox', { name: 'Monday' })).toHaveAttribute('aria-invalid', 'true');
		await expect.element(screen.getByLabelText('Title')).toHaveValue('Gym');
		expect(onsaved).not.toHaveBeenCalled();
		expect(update).not.toHaveBeenCalled();
	});

	it.each([
		['Title', { error: 'required', field: 'title' }, 'Give the rule a title.'],
		['From', { error: 'invalid', field: 'startTime' }, 'Use a time like 18:00.'],
		['To', { error: 'end-before-start', field: 'endTime' }, 'End must be after the start.']
	])('a failure on %s is shown at that field', async (label, data, message) => {
		const { screen } = await mount();

		await answer(failure(data));

		await expect.element(screen.getByLabelText(label, { exact: true })).toHaveAttribute('aria-invalid', 'true');
		await expect.element(screen.getByLabelText(label, { exact: true })).toHaveAccessibleDescription(message);
		expect(screen.getByRole('alert').elements()).toHaveLength(1);
	});

	it('a saved rule closes the form and refreshes the page data', async () => {
		const { onsaved } = await mount();

		const update = await answer({ type: 'success', status: 200, data: {} });

		expect(onsaved).toHaveBeenCalledOnce();
		expect(update).toHaveBeenCalledOnce();
	});
});
