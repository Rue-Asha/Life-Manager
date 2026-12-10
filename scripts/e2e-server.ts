import { spawn, type ChildProcess } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { connect } from 'node:net';
import { dirname, join, resolve } from 'node:path';

export const workerPort = (base: number, workerIndex: number): number => base + workerIndex;

export const workerDb = (dir: string, port: number): string => join(dir, `${port}.db`);

export const workerProtonDir = (dir: string, port: number): string => join(dir, `${port}-proton`);

export function removeStale(db: string, protonDir: string): void {
	mkdirSync(dirname(db), { recursive: true });
	for (const suffix of ['', '-wal', '-shm']) rmSync(db + suffix, { force: true });
	rmSync(protonDir, { recursive: true, force: true });
	mkdirSync(protonDir, { recursive: true });
}

export function assertPortFree(port: number): Promise<void> {
	return new Promise((done, fail) => {
		const socket = connect({ port, host: 'localhost' });
		socket.once('connect', () => {
			socket.destroy();
			fail(new Error(`port ${port} is already taken, refusing to test against a foreign server`));
		});
		socket.once('error', () => done());
	});
}

export function serverEnv(port: number, db: string, protonDir: string): Record<string, string> {
	return {
		PORT: String(port),
		PROTOCOL_HEADER: 'x-forwarded-proto',
		DATABASE_PATH: resolve(db),
		LM_TEST: '1',
		FAKE_PROTON_DIR: resolve(protonDir)
	};
}

export async function waitForHealthy(
	url: string,
	{
		timeoutMs,
		intervalMs,
		output,
		exited,
		ready
	}: { timeoutMs: number; intervalMs: number; output: () => string; exited?: () => boolean; ready?: () => boolean }
): Promise<void> {
	const deadline = new Date().getTime() + timeoutMs;
	while (new Date().getTime() < deadline) {
		if (exited?.()) break;
		try {
			// ready: the answer must come from our own child, which prints its listening line (a child that lost the port never does)
			if ((await fetch(url)).status === 200 && !exited?.() && (ready?.() ?? true)) return;
		} catch {
			// not listening yet
		}
		await new Promise((done) => setTimeout(done, intervalMs));
	}
	throw new Error(`server at ${url} did not answer 200 within ${timeoutMs} ms\n${output()}`);
}

export function startServer(port: number, env: Record<string, string>, appDir?: string): { proc: ChildProcess; output: () => string } {
	const proc = spawn('node', ['build'], { cwd: appDir, env: { ...process.env, ...env, PORT: String(port) } });
	let out = '';
	proc.stdout?.on('data', (chunk) => (out += chunk));
	proc.stderr?.on('data', (chunk) => (out += chunk));
	return { proc, output: () => out };
}
