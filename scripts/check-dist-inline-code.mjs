#!/usr/bin/env node
/**
 * Fail when built pages show literal backticks in visible prose.
 *
 * CLAUDE.md rule: backtick text in rendered guide copy must become a real <code> element.
 * This scans dist/**\/*.html after `pnpm run build`, ignoring <script>, <style>, <pre>, <code>,
 * <template>, <textarea> and tag attributes, and reports text like "Run `ak plan --help`".
 *
 * Ratchet: pages already failing are listed in scripts/dist-inline-code-baseline.json with their
 * current count. The check fails only for a new page or a higher count. Fix a page, then run
 * `node scripts/check-dist-inline-code.mjs --update` to lower the baseline.
 *
 * Usage:
 *   node scripts/check-dist-inline-code.mjs [--dist dist] [--update]
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASELINE = join(ROOT, 'scripts/dist-inline-code-baseline.json');

const args = process.argv.slice(2);
const distDir = resolve(ROOT, args.includes('--dist') ? args[args.indexOf('--dist') + 1] : 'dist');
const update = args.includes('--update');

if (!existsSync(distDir)) {
  console.error(`check-dist-inline-code: ${relative(ROOT, distDir)}/ not found. Run \`pnpm run build\` first.`);
  process.exit(2);
}

const SKIP_BLOCKS = /<(script|style|pre|code|template|textarea)\b[\s\S]*?<\/\1>/gi;
// A tag, with quoted attribute values allowed to contain ">" (Alpine expressions, JSON props).
const TAG = /<[a-zA-Z/!][^"'>]*(?:(?:"[^"]*"|'[^']*')[^"'>]*)*>/g;
const LITERAL_CODE = /`[^`\n]{1,80}`/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return walk(p);
    return p.endsWith('.html') ? [p] : [];
  });
}

function scan(file) {
  const text = readFileSync(file, 'utf8').replace(SKIP_BLOCKS, '\n').replace(TAG, '\n');
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => LITERAL_CODE.test(line));
}

const found = {};
const samples = {};
for (const file of walk(distDir).sort()) {
  const hits = scan(file);
  if (!hits.length) continue;
  const page = '/' + relative(distDir, file).replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
  found[page] = hits.length;
  samples[page] = hits[0].slice(0, 120);
}

if (update) {
  writeFileSync(BASELINE, JSON.stringify(found, null, 2) + '\n');
  console.log(`check-dist-inline-code: baseline written (${Object.keys(found).length} pages)`);
  process.exit(0);
}

const baseline = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')) : {};
const regressions = Object.entries(found).filter(([page, n]) => n > (baseline[page] || 0));
const improved = Object.entries(baseline).filter(([page, n]) => (found[page] || 0) < n);

if (regressions.length) {
  console.error(`check-dist-inline-code: ${regressions.length} page(s) render literal backticks as text`);
  for (const [page, n] of regressions) {
    console.error(`  ${page}: ${n} line(s) (baseline ${baseline[page] || 0})  e.g. ${samples[page]}`);
  }
  console.error(
    'Fix: render the string through an inline-code helper (backticks -> <code>), not a plain {text} slot.',
  );
  process.exit(1);
}

const total = Object.values(found).reduce((a, b) => a + b, 0);
console.log(`check-dist-inline-code: ok (${Object.keys(found).length} baseline page(s), ${total} line(s) left to fix)`);
if (improved.length) {
  console.log(`  ${improved.length} page(s) improved; run with --update to lower the baseline.`);
}
