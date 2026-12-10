import { readFileSync } from 'node:fs';
import { isAbsolute, normalize, relative } from 'node:path';

// The path of a file under src/, or null. A baseline recorded in another checkout holds absolute paths outside this
// one: those are cut at their last `/src/`.
const srcPath = (path) => {
	if (path.includes('/node_modules/')) return null;
	if (!isAbsolute(path)) return normalize(path).startsWith('src/') ? normalize(path) : null;
	const rel = relative(process.cwd(), path);
	if (rel.startsWith('src/')) return rel;
	const cut = path.lastIndexOf('/src/');
	return cut < 0 ? null : path.slice(cut + 1);
};

// Lines of every src/ file that the first istanbul json covers and the second does not.
const covered = (json) => {
	const files = new Map();
	for (const [path, file] of Object.entries(JSON.parse(readFileSync(json, 'utf8')))) {
		const rel = srcPath(file.path ?? path);
		if (!rel) continue;
		const lines = files.get(rel) ?? new Set();
		for (const [id, count] of Object.entries(file.s)) {
			if (count === 0) continue;
			const { start, end } = file.statementMap[id];
			for (let line = start.line; line <= end.line; line++) lines.add(line);
		}
		files.set(rel, lines);
	}
	return files;
};

const [, , e2eJson, unitJson] = process.argv;
if (!e2eJson || !unitJson) {
	console.error('usage: node scripts/coverage-diff.mjs <e2e.json> <unit.json>');
	process.exit(2);
}
const before = covered(e2eJson);
const after = covered(unitJson);
let lost = 0;
for (const [file, lines] of [...before].sort(([a], [b]) => a.localeCompare(b))) {
	const kept = after.get(file) ?? new Set();
	const missing = [...lines].filter((line) => !kept.has(line)).sort((a, b) => a - b);
	for (const line of missing) console.log(`${file}:${line}`);
	lost += missing.length;
}
console.log(lost ? `${lost} line(s) covered by the e2e run and not by the replacement` : 'no lost lines');
process.exit(lost ? 1 : 0);
