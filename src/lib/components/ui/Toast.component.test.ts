import { describe, expect, it, vi } from 'vitest';
import { render } from '$lib/testing/component';
import Toast from './Toast.svelte';

describe('Toast', () => {
	it('Scenario: Undo toast is announced without taking focus', async () => {
		const onaction = vi.fn();
		const ontimeout = vi.fn();
		const screen = await render(Toast, { message: 'Done: Water plants', actionLabel: 'Undo', onaction, ontimeout });

		const status = screen.getByRole('status');
		await expect.element(status).toMatchTextContent(/Done: Water plants/);
		await expect.element(status).toHaveAttribute('aria-live', 'polite');
		expect(status.element().contains(document.activeElement)).toBe(false);

		await screen.getByRole('button', { name: 'Undo' }).click();
		expect(onaction).toHaveBeenCalledOnce();
		await screen.getByRole('button', { name: 'Dismiss' }).click();
		expect(ontimeout).toHaveBeenCalledOnce();
	});

	it('leaves by itself after its duration and offers no action without one', async () => {
		const ontimeout = vi.fn();
		const screen = await render(Toast, { message: 'Saved', duration: 50, ontimeout });

		expect(screen.getByRole('button', { name: 'Undo' }).elements()).toHaveLength(0);
		await vi.waitFor(() => expect(ontimeout).toHaveBeenCalledOnce());
	});

	it('keeps the toast while the pointer rests on it', async () => {
		const ontimeout = vi.fn();
		const screen = await render(Toast, { message: 'Saved', duration: 100, ontimeout });

		const status = screen.getByRole('status').element();
		status.dispatchEvent(new PointerEvent('pointerenter'));
		await new Promise((done) => setTimeout(done, 250));
		expect(ontimeout).not.toHaveBeenCalled();
		status.dispatchEvent(new PointerEvent('pointerleave'));
		await vi.waitFor(() => expect(ontimeout).toHaveBeenCalledOnce());
	});
});
