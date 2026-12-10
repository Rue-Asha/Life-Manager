import { describe, expect, it, vi } from 'vitest';
import { appPage, navigation, render } from './component.ts';
import Probe from './Probe.svelte';

describe('component test project', () => {
	it('Scenario: Component tests run in Chromium in proof', async () => {
		expect(navigator.userAgent).toMatch(/Chrome\//);
		const screen = await render(Probe);
		const toggle = screen.getByRole('button', { name: 'Hide' });
		await expect.element(toggle).toBeVisible();
		await toggle.click();
		await expect.element(screen.getByRole('button', { name: 'Show' })).toBeVisible();
	});

	it('Scenario: A component that imports app modules renders with mocks', async () => {
		appPage.url = new URL('http://localhost/books/read');
		const screen = await render(Probe);
		await expect.element(screen.getByText('/books/read')).toBeVisible();
		await screen.getByRole('button', { name: 'Go' }).click();
		expect(navigation.goto).toHaveBeenCalledExactlyOnceWith('/next');
	});

	it('Scenario: A Svelte transition completes in a component test', async () => {
		const outroend = vi.fn();
		const screen = await render(Probe, { onoutroend: outroend });
		await expect.element(screen.getByText('Panel')).toBeVisible();
		await screen.getByRole('button', { name: 'Hide' }).click();
		await expect.element(screen.getByText('Panel')).not.toBeInTheDocument();
		expect(outroend).toHaveBeenCalledOnce();
	});
});
