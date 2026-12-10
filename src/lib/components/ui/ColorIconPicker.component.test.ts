import { describe, expect, it } from 'vitest';
import { ASPECT_COLORS, ASPECT_ICONS } from '$lib/aspect-style';
import { render } from '$lib/testing/component';
import ColorIconPicker from './ColorIconPicker.svelte';

const colors = Object.entries(ASPECT_COLORS);
const icons = Object.keys(ASPECT_ICONS);

describe('ColorIconPicker', () => {
	it('the colour and icon pickers offer every colour and icon', async () => {
		const screen = await render(ColorIconPicker, { color: 'sage', icon: 'heart' });
		const colour = screen.getByRole('group', { name: 'Colour' });
		const icon = screen.getByRole('group', { name: 'Icon' });

		expect(colors).toHaveLength(8);
		expect(colour.getByRole('radio').elements()).toHaveLength(colors.length);
		expect(icon.getByRole('radio').elements()).toHaveLength(icons.length);
		for (const [, { label }] of colors) await expect.element(colour.getByRole('radio', { name: label, exact: true })).toBeInTheDocument();
		for (const key of icons) {
			const choice = icon.getByRole('radio', { name: key[0].toUpperCase() + key.slice(1), exact: true });
			await expect.element(choice).toBeInTheDocument();
			expect(choice.element().closest('label')!.querySelector('svg path')!.getAttribute('d')).toBe(ASPECT_ICONS[key as keyof typeof ASPECT_ICONS]);
		}
	});

	it('the chosen colour and icon are the ones checked, and a pick moves the check', async () => {
		const screen = await render(ColorIconPicker, { color: 'sage', icon: 'heart' });

		await expect.element(screen.getByRole('radio', { name: ASPECT_COLORS.sage.label, exact: true })).toBeChecked();
		await expect.element(screen.getByRole('radio', { name: 'Heart', exact: true })).toBeChecked();

		await screen.getByRole('radio', { name: ASPECT_COLORS.tangerine.label, exact: true }).click();

		await expect.element(screen.getByRole('radio', { name: ASPECT_COLORS.tangerine.label, exact: true })).toBeChecked();
		await expect.element(screen.getByRole('radio', { name: ASPECT_COLORS.sage.label, exact: true })).not.toBeChecked();
	});
});
