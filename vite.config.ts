import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [sveltekit({ adapter: adapter(), alias: { $lib: 'src/lib' } })],
	test: {
		include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
		// The homelab check runner starts ~35 workers at ~1 s each; cold vite.config imports and fake-CLI spawns then overrun the 5 s default.
		testTimeout: 20_000,
		maxWorkers: process.env.CI ? 4 : undefined
	}
});
