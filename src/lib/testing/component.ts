import { beforeEach, vi } from 'vitest';
import * as formsModule from '$app/forms';
import * as navigationModule from '$app/navigation';
import { page } from '$app/state';

export { render } from 'vitest-browser-svelte';

// Setup file of the `component` project, so these mocks apply to every component test file. Vitest loads a setup
// file as its own module instance, apart from the one a test imports: the exports below read the mocked modules
// instead of holding state here, so both instances see the same mocks.
const { freshPage } = vi.hoisted(() => ({
	freshPage: () => ({
		url: new URL('http://localhost/'),
		params: {},
		route: { id: null },
		status: 200,
		error: null,
		data: {},
		form: null,
		state: {}
	})
}));

vi.mock('$app/navigation', () => ({
	goto: vi.fn(async () => {}),
	invalidate: vi.fn(async () => {}),
	invalidateAll: vi.fn(async () => {}),
	pushState: vi.fn(),
	replaceState: vi.fn(),
	beforeNavigate: vi.fn(),
	afterNavigate: vi.fn(),
	onNavigate: vi.fn()
}));
vi.mock('$app/forms', () => ({
	enhance: vi.fn(() => ({ destroy() {} })),
	applyAction: vi.fn(async () => {}),
	deserialize: vi.fn((text: string) => JSON.parse(text))
}));
vi.mock('$app/state', () => ({
	page: freshPage(),
	navigating: { from: null, to: null, type: null, willUnload: null, delta: null, complete: null },
	updated: { current: false, check: async () => false }
}));

export const navigation = vi.mocked(navigationModule);
export const forms = vi.mocked(formsModule);
export const appPage = page;

beforeEach(() => {
	vi.clearAllMocks();
	Object.assign(page, freshPage());
});
