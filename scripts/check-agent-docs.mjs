#!/usr/bin/env node
/**
 * Keep the agent instruction files honest.
 *
 * 1. CLAUDE.md (Claude Code) and AGENTS.md (Codex and others) must carry the same shared
 *    sections, from "## Checks" up to "## Documentation Management", byte for byte.
 * 2. Every repo path cited in backticks in either file must exist, so agents are never sent
 *    to a file that was renamed or removed. Bare file names (`commands-engineer-kit.ts`)
 *    must match a tracked file's basename.
 *
 * Usage: node scripts/check-agent-docs.mjs
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FILES = ['CLAUDE.md', 'AGENTS.md'];
const SHARED_START = '## Checks';
const SHARED_END = '## Documentation Management';
const PATH_ROOTS = /^(?:\.\/|(?:src|scripts|skills|docs|reference|public)\/)/;
const BARE_FILE = /^[\w.-]+\.(?:ts|tsx|astro|mjs|cjs|js|json|md)$/;
const EXEMPT = new Set(['CLAUDE.md', 'AGENTS.md', 'meta.json', 'SKILL.md']);

const errors = [];
const texts = Object.fromEntries(FILES.map((f) => [f, readFileSync(join(ROOT, f), 'utf8')]));

function shared(file) {
  const text = texts[file];
  const start = text.indexOf(SHARED_START);
  const end = text.indexOf(SHARED_END);
  if (start < 0 || end < 0 || end < start) {
    errors.push(`${file}: missing "${SHARED_START}" ... "${SHARED_END}" shared block`);
    return null;
  }
  return text.slice(start, end).trimEnd();
}

const [a, b] = FILES.map(shared);
if (a !== null && b !== null && a !== b) {
  const al = a.split('\n');
  const bl = b.split('\n');
  const i = al.findIndex((line, n) => line !== bl[n]);
  const at = i < 0 ? Math.min(al.length, bl.length) : i;
  errors.push(
    `CLAUDE.md and AGENTS.md shared sections differ at shared line ${at + 1}:\n` +
      `    CLAUDE.md: ${al[at] ?? '<end>'}\n    AGENTS.md: ${bl[at] ?? '<end>'}\n` +
      '  Fix: make the same edit in both files.',
  );
}

const tracked = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' }).split('\n');
const basenames = new Set(tracked.map((p) => basename(p)));

for (const file of FILES) {
  for (const [, token] of texts[file].matchAll(/`([^`\s]+)`/g)) {
    const clean = token.replace(/[),.;:]+$/, '');
    if (/[*<>{}]/.test(clean)) continue;
    if (PATH_ROOTS.test(clean)) {
      if (!existsSync(join(ROOT, clean))) errors.push(`${file}: cites missing path \`${clean}\``);
    } else if (BARE_FILE.test(clean) && !EXEMPT.has(clean) && !basenames.has(clean)) {
      errors.push(`${file}: cites \`${clean}\` but no tracked file has that name`);
    }
  }
}

if (errors.length) {
  console.error(`check-agent-docs: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log('check-agent-docs: ok (shared sections match, cited paths exist)');
