import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

// decoded segments per generated line: [generated column, source index, source line, source column]
const decode = (mappings) => {
	let source = 0;
	let line = 0;
	let col = 0;
	return mappings.split(';').map((group) => {
		let genCol = 0;
		const segments = [];
		for (const seg of group.split(',')) {
			if (!seg) continue;
			const fields = [];
			let value = 0;
			let shift = 0;
			for (const ch of seg) {
				const digit = B64.indexOf(ch);
				value += (digit & 31) << shift;
				if (digit & 32) shift += 5;
				else {
					fields.push(value & 1 ? -(value >> 1) : value >> 1);
					value = 0;
					shift = 0;
				}
			}
			genCol += fields[0];
			if (fields.length < 4) continue;
			source += fields[1];
			line += fields[2];
			col += fields[3];
			segments.push([genCol, source, line, col]);
		}
		return segments;
	});
};

/**
 * Chromium JS coverage entries of a page served by the measurement build -> istanbul-shaped coverage per original
 * src/ file, one statement per source line. `resolve(url)` names the file on disk behind a script url, `root` is the
 * project root the source paths are made relative to.
 */
export const convert = (entries, { resolve: locate, root = process.cwd() }) => {
	const out = {};
	for (const entry of entries) {
		const file = locate(entry.url);
		if (!file || !existsSync(file)) continue;
		const code = entry.source ?? readFileSync(file, 'utf8');
		const ref = code.match(/\/\/# sourceMappingURL=(\S+)\s*$/);
		if (!ref) continue;
		const mapFile = resolve(dirname(file), ref[1]);
		if (!existsSync(mapFile)) continue;
		const map = JSON.parse(readFileSync(mapFile, 'utf8'));
		const sources = map.sources.map((s) => relative(root, resolve(dirname(mapFile), (map.sourceRoot ?? '') + s)));

		const counts = new Uint32Array(code.length);
		for (const fn of entry.functions)
			for (const r of fn.ranges) counts.fill(r.count, r.startOffset, r.endOffset);
		const lineStarts = [0];
		for (let i = 0; i < code.length; i++) if (code[i] === '\n') lineStarts.push(i + 1);

		decode(map.mappings).forEach((segments, genLine) => {
			for (const [genCol, src, srcLine] of segments) {
				const path = sources[src];
				if (!path?.startsWith('src/')) continue;
				const offset = lineStarts[genLine] + genCol;
				const hit = counts[offset] ?? 0;
				const abs = resolve(root, path);
				const cov = (out[abs] ??= { path: abs, statementMap: {}, s: {}, fnMap: {}, f: {}, branchMap: {}, b: {} });
				const id = String(srcLine + 1);
				cov.statementMap[id] ??= { start: { line: srcLine + 1, column: 0 }, end: { line: srcLine + 1, column: 0 } };
				cov.s[id] = (cov.s[id] ?? 0) + hit;
			}
		});
	}
	return out;
};

// the same file recorded by several tests: statement counts add up
const merge = (into, from) => {
	for (const [path, cov] of Object.entries(from)) {
		const target = (into[path] ??= { ...cov, statementMap: {}, s: {} });
		for (const [id, loc] of Object.entries(cov.statementMap)) {
			target.statementMap[id] ??= loc;
			target.s[id] = (target.s[id] ?? 0) + cov.s[id];
		}
	}
};

const run = (cmd, args, env = {}) => {
	const r = spawnSync(cmd, args, { stdio: 'inherit', env: { ...process.env, ...env } });
	return r.status ?? 1;
};

const main = () => {
	const tests = process.argv.slice(2);
	const appDir = resolve('.coverage-build');
	const raw = resolve('coverage-e2e/raw');
	const client = join(appDir, 'build', 'client');

	rmSync(appDir, { recursive: true, force: true });
	rmSync('coverage-e2e', { recursive: true, force: true });
	mkdirSync(raw, { recursive: true });

	// a sourcemapped copy of the app, laid out like the unpacked release tarball; build/ is not touched
	if (run('npx', ['vite', 'build'], { COVERAGE_BUILD: '1' })) process.exit(1);
	cpSync('package.json', join(appDir, 'package.json'));
	symlinkSync(resolve('node_modules'), join(appDir, 'node_modules'));

	const status = run('npx', ['playwright', 'test', '--reporter=list', ...tests], {
		E2E_APP_DIR: appDir,
		E2E_COVERAGE: raw
	});

	const merged = {};
	for (const name of readdirSync(raw).filter((f) => f.endsWith('.json')))
		merge(merged, convert(JSON.parse(readFileSync(join(raw, name), 'utf8')), {
			resolve: (url) => join(client, decodeURIComponent(new URL(url).pathname))
		}));
	writeFileSync('coverage-e2e/coverage-final.json', JSON.stringify(merged));
	console.log(`coverage-e2e/coverage-final.json: ${Object.keys(merged).length} source files`);
	process.exit(status);
};

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
