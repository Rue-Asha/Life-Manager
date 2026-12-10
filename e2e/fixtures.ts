import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test as base, expect, type Page, type Response } from '@playwright/test';
import {
	assertPortFree,
	removeStale,
	serverEnv,
	startServer,
	waitForHealthy,
	workerDb,
	workerPort,
	workerProtonDir
} from '../scripts/e2e-server';
import { calm } from './helpers';

type Server = { port: number; db: string; protonDir: string };

// the app's default database directory as it is before any worker server boots (module load precedes the worker fixture)
export const dataBeforeBoot: string[] = existsSync('data') ? readdirSync('data').sort() : [];

// Input that lands on the server-rendered page before hydration is silently lost, so every
// document load waits until the root layout has mounted.
function waitForHydration(page: Page): void {
	for (const name of ['goto', 'reload', 'goBack', 'goForward'] as const) {
		const navigate = page[name].bind(page) as (...args: unknown[]) => Promise<Response | null>;
		Object.assign(page, {
			[name]: async (...args: unknown[]) => {
				const response = await navigate(...args);
				if (response?.headers()['content-type']?.startsWith('text/html'))
					await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
				return response;
			}
		});
	}
}

// Every worker serves its own built app on PORT + workerIndex (a replacement worker has a new index, so a new port)
// with its own database and fake Proton dir. E2E_APP_DIR points at an unpacked release tarball; the state stays in
// the repo's .e2e/.
export const test = base.extend<{}, { server: Server }>({
	server: [
		async ({}, use, workerInfo) => {
			const port = workerPort(Number(process.env.PORT ?? 4173), workerInfo.workerIndex);
			const db = resolve(workerDb('.e2e', port));
			const protonDir = resolve(workerProtonDir('.e2e', port));
			await assertPortFree(port);
			removeStale(db, protonDir);
			const { proc, output } = startServer(port, serverEnv(port, db, protonDir), process.env.E2E_APP_DIR);
			try {
				await waitForHealthy(`http://localhost:${port}/healthz`, {
					timeoutMs: 30_000,
					intervalMs: 100,
					output,
					exited: () => proc.exitCode !== null || proc.signalCode !== null,
					ready: () => output().includes('Listening on')
				});
				await use({ port, db, protonDir });
			} finally {
				proc.kill();
			}
		},
		{ scope: 'worker', auto: true, timeout: 60_000 }
	],
	baseURL: async ({ server }, use) => {
		await use(`http://localhost:${server.port}`);
	},
	context: async ({ context }, use) => {
		context.on('page', waitForHydration);
		await use(context);
	},
	page: async ({ page }, use, testInfo) => {
		await calm(page);
		const dir = process.env.E2E_COVERAGE;
		if (!dir) return use(page);
		await page.coverage.startJSCoverage({ resetOnNavigation: false });
		await use(page);
		// a test that closes its own page leaves nothing to stop; its coverage is not recorded
		if (page.isClosed()) return;
		const entries = await page.coverage.stopJSCoverage();
		mkdirSync(dir, { recursive: true });
		writeFileSync(join(dir, `${testInfo.testId}-${testInfo.project.name}.json`), JSON.stringify(entries));
	}
});

export { expect };
