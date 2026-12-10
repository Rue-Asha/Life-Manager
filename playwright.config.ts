import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: 'e2e',
	// every worker has its own server, database and fake Proton dir (e2e/fixtures.ts), so a reset only reaches its own
	workers: process.env.CI ? 3 : 2,
	retries: process.env.CI ? 1 : 0,
	// adapter-node assumes https unless a proxy says otherwise, and an https self-origin fails the
	// CSRF check for every form post over plain http. This plays the proxy's part.
	use: {
		extraHTTPHeaders: { 'x-forwarded-proto': 'http' },
		trace: 'retain-on-failure'
	},
	// a test runs on desktop unless its title says otherwise: @phone for the phone only, @both for both
	projects: [
		{
			name: 'phone',
			use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
			grep: /@phone\b|@both\b/
		},
		{
			name: 'desktop',
			use: { viewport: { width: 1280, height: 800 } },
			grepInvert: /@phone\b/
		}
	]
});
