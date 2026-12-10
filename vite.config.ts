import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { playwright } from '@vitest/browser-playwright';
import { configDefaults, defineConfig } from 'vitest/config';

const componentTests = 'src/**/*.component.test.ts';
// scripts/e2e-coverage.mjs builds a sourcemapped copy next to build/; the release build carries no maps
const measure = process.env.COVERAGE_BUILD === '1';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({ out: measure ? '.coverage-build/build' : 'build' }),
			alias: { $lib: 'src/lib' }
		})
	],
	build: { sourcemap: measure },
	test: {
		coverage: {
			provider: 'v8',
			include: ['src/**/*.{ts,svelte}'],
			reporter: ['json', 'html'],
			reportsDirectory: 'coverage'
		},
		// The homelab check runner starts ~35 workers at ~1 s each; cold vite.config imports and fake-CLI spawns then overrun the 5 s default.
		testTimeout: 20_000,
		maxWorkers: process.env.CI ? 4 : undefined,
		projects: [
			{
				extends: true,
				test: {
					name: 'unit',
					include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
					exclude: [...configDefaults.exclude, componentTests]
				}
			},
			{
				extends: true,
				test: {
					name: 'component',
					include: [componentTests],
					setupFiles: ['src/lib/testing/component.ts'],
					browser: {
						enabled: true,
						headless: true,
						provider: playwright(),
						instances: [{ browser: 'chromium' }]
					}
				}
			}
		]
	}
});
