import { describe, expect, it, vi } from 'vitest';
import { render } from '$lib/testing/component';
import type { SyncStatus } from '$lib/server/proton/types';
import Page from './+page.svelte';

const status: SyncStatus = { state: 'relogin', profile: 'default', lastSyncAt: null, lastError: 'Error: not logged in', nextRetryAt: null, passes: 1 };
const layout = {
	classes: [],
	aspects: [],
	projects: [],
	nav: {
		counts: { today: 0, overdue: 0, sprint: 0, backlog: 0, recurring: 0, aspects: 0, projects: 0, uni: 0 },
		aspects: [],
		sync: status.state,
		activeWeekStart: null,
		reviewRequired: false
	},
	itAspectId: null,
	uniAspectId: null
};

describe('Proton sync page', () => {
	it('Scenario: Re-login command can be copied', async () => {
		const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
		const screen = await render(Page, { data: { ...layout, status, lastSync: null, pending: 1, failed: [] }, params: {}, form: null });

		const copy = screen.getByRole('button', { name: 'Copy command' });
		await expect.element(screen.getByText('proton account login --profile default', { exact: true })).toBeVisible();
		await expect.element(copy).toHaveTextContent('Copy');
		await copy.click();
		await expect.element(copy).toHaveTextContent('Copied');
		expect(writeText).toHaveBeenCalledExactlyOnceWith('proton account login --profile default');
	});
});
