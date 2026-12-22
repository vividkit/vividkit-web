#!/usr/bin/env node
/**
 * Operational owner for top-level /guides/agentkit pages except skills + workflows.
 * 1) Registry must match walked identities.
 * 2) Backing files must exist (EN page + component; extra data files).
 * 3) CLI cheatsheet `ak <cmd>` names must be cobra commands registered under ak.
 *    A multi-word name walks that parent/child chain. Each entry's subcommands
 *    must be direct children of the named command. Does not fetch.
 * 4) Advisory (never changes the exit code): cobra commands that beta (--beta-ref,
 *    default origin/dev) adds or removes versus stable, for cheatsheet roots and
 *    the cheatsheet commands' children, with whether the entry carries a betaNote.
 *    Roots listed in agentkit-cli-beta-commands.ts are not reported.
 * 5) Beta-only command list (agentkit-cli-beta-commands.ts) must resolve on the beta
 *    tree and must not exist on stable yet (promoted commands move to the cheatsheet).
 * 6) Coverage: every visible stable root (`ak <cmd>` without `Hidden: true`) must have a
 *    cheatsheet entry, unless UNLISTED_ROOTS names it with a reason.
 *    Does not claim migrate/safety copy.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { git, showFile, resolveRef } from './lib/ak-kit-sources.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const OWNED_ELSEWHERE = new Set([
  '/guides/agentkit/skills',
  '/guides/agentkit/skills/[kit]/[skill]',
  '/guides/agentkit/workflows',
]);

/**
 * Visible stable roots the CLI cheatsheet leaves out on purpose, each with the reason.
 * Hidden commands (`Hidden: true` on the cobra literal) are skipped without being listed here.
 */
const UNLISTED_ROOTS = new Map([
  ['help', 'cobra built-in'],
  ['completion', 'cobra built-in shell completion'],
]);

/** identity → backing files relative to repo root */
const REGISTRY = [
  {
    identity: '/guides/agentkit',
    files: [
      'src/pages/guides/agentkit/index.astro',
      'src/pages/vi/guides/agentkit/index.astro',
      'src/components/guides/agentkit/WhatIsAgentKitGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/building-blocks',
    files: [
      'src/pages/guides/agentkit/building-blocks.astro',
      'src/components/guides/agentkit/AgentKitBuildingBlocksGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/clean-cutover-from-claudekit',
    files: [
      'src/pages/guides/agentkit/clean-cutover-from-claudekit.astro',
      'src/components/guides/agentkit/CleanCutoverCkToAkGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/clean-reinstall',
    files: [
      'src/pages/guides/agentkit/clean-reinstall.astro',
      'src/components/guides/agentkit/AgentKitCleanReinstallGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/cli-commands',
    files: [
      'src/pages/guides/agentkit/cli-commands.astro',
      'src/components/guides/agentkit/AkCliCommandsGuide.astro',
      'src/data/guides/agentkit-cli-cheatsheet.ts',
      'src/data/guides/agentkit-cli-beta-commands.ts',
      'src/components/guides/agentkit/ak-cli-commands/ak-cli-commands-beta-section.astro',
    ],
    cliCheatsheet: true,
  },
  {
    identity: '/guides/agentkit/configuration',
    files: [
      'src/pages/guides/agentkit/configuration.astro',
      'src/components/guides/agentkit/AgentKitConfigurationGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/desktop-app',
    files: [
      'src/pages/guides/agentkit/desktop-app.astro',
      'src/components/guides/agentkit/AgentKitDesktopAppGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/getting-started',
    files: [
      'src/pages/guides/agentkit/getting-started.astro',
      'src/components/guides/agentkit/AgentKitGettingStartedGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/helper',
    files: [
      'src/pages/guides/agentkit/helper.astro',
      'src/components/guides/agentkit/AgentKitHelperGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/how-it-works',
    files: [
      'src/pages/guides/agentkit/how-it-works.astro',
      'src/components/guides/agentkit/HowAgentKitWorksGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/runtime-support',
    files: [
      'src/pages/guides/agentkit/runtime-support.astro',
      'src/components/guides/agentkit/AgentKitRuntimeSupportGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/statusline',
    files: [
      'src/pages/guides/agentkit/statusline.astro',
      'src/components/guides/agentkit/AgentKitStatuslineGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/troubleshooting',
    files: [
      'src/pages/guides/agentkit/troubleshooting.astro',
      'src/components/guides/agentkit/AgentKitTroubleshootingGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/updating',
    files: [
      'src/pages/guides/agentkit/updating.astro',
      'src/components/guides/agentkit/AgentKitUpdatingGuide.astro',
    ],
  },
  {
    identity: '/guides/agentkit/upgrading-to-v3',
    files: [
      'src/pages/guides/agentkit/upgrading-to-v3.astro',
      'src/components/guides/agentkit/AgentKitUpgradingToV3Guide.astro',
    ],
  },
];

function parseArgs(argv) {
  const out = { kitRoot: process.env.AK_CLI || '', stableRef: 'origin/main', betaRef: 'origin/dev', repo: ROOT };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--kit-root') out.kitRoot = argv[++i] || '';
    else if (a === '--stable-ref') out.stableRef = argv[++i] || out.stableRef;
    else if (a === '--beta-ref') out.betaRef = argv[++i] || out.betaRef;
    else if (a === '--repo') out.repo = argv[++i] || out.repo;
  }
  return out;
}

function walkAstro(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walkAstro(p, acc);
    else if (name.endsWith('.astro')) acc.push(p);
  }
  return acc;
}

function fileToRoute(repo, file) {
  const rel = file.slice(join(repo, 'src/pages').length).replace(/\\/g, '/').replace(/^\//, '');
  let route = `/${rel.replace(/\.astro$/, '')}`;
  route = route.replace(/\/index$/, '') || '/';
  return route;
}

function identityOf(route) {
  return route.startsWith('/vi/') ? route.slice(3) : route;
}

function skipString(src, i) {
  const q = src[i];
  if (q === '`') {
    const j = src.indexOf('`', i + 1);
    return j < 0 ? src.length : j;
  }
  let j = i + 1;
  while (j < src.length) {
    if (src[j] === '\\') { j += 2; continue; }
    if (src[j] === '"') return j;
    j++;
  }
  return src.length;
}

function skipSpace(src, i) {
  while (i < src.length && /\s/.test(src[i])) i++;
  return i;
}

function skipDelim(src, i, open, close) {
  let depth = 0;
  for (let j = i; j < src.length; j++) {
    if (src[j] === '"' || src[j] === '`') { j = skipString(src, j); continue; }
    if (src[j] === open) depth++;
    else if (src[j] === close) {
      depth--;
      if (depth === 0) return j + 1;
    }
  }
  return src.length;
}

function splitTop(src, sep) {
  const parts = [];
  let start = 0;
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  for (let i = 0; i < src.length; i++) {
    if (src[i] === '"' || src[i] === '`') { i = skipString(src, i); continue; }
    if (src[i] === '(') paren++;
    else if (src[i] === ')') paren--;
    else if (src[i] === '{') brace++;
    else if (src[i] === '}') brace--;
    else if (src[i] === '[') bracket++;
    else if (src[i] === ']') bracket--;
    else if (src[i] === sep && paren === 0 && brace === 0 && bracket === 0) {
      parts.push(src.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(src.slice(start));
  return parts.map((s) => s.trim()).filter((s) => s.length);
}

function stripGoComments(src) {
  let out = '';
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === '"' || c === '`') {
      const end = skipString(src, i);
      out += src.slice(i, end + 1);
      i = end;
      continue;
    }
    if (c === '/' && src[i + 1] === '/') {
      const j = src.indexOf('\n', i);
      i = j < 0 ? src.length : j;
      out += '\n';
      continue;
    }
    if (c === '/' && src[i + 1] === '*') {
      const j = src.indexOf('*/', i + 2);
      i = j < 0 ? src.length : j + 1;
      continue;
    }
    out += c;
  }
  return out;
}

function parseFuncs(src, pkg) {
  const out = [];
  for (let i = 0; i < src.length; i++) {
    if (src[i] === '"' || src[i] === '`') { i = skipString(src, i); continue; }
    if (src.slice(i, i + 4) !== 'func') continue;
    if (i > 0 && /[A-Za-z0-9_]/.test(src[i - 1])) continue;
    if (/[A-Za-z0-9_]/.test(src[i + 4] || '')) continue;
    let p = skipSpace(src, i + 4);
    if (src[p] === '(') {
      p = skipDelim(src, p, '(', ')');
      p = skipSpace(src, p);
    }
    const nameM = /^([A-Za-z0-9_]+)/.exec(src.slice(p));
    if (!nameM) continue;
    p = skipSpace(src, p + nameM[1].length);
    if (src[p] === '[') p = skipDelim(src, p, '[', ']');
    p = skipSpace(src, p);
    if (src[p] !== '(') continue;
    const paramsStart = p;
    p = skipDelim(src, p, '(', ')');
    const paramsRaw = src.slice(paramsStart + 1, p - 1);
    p = skipSpace(src, p);
    const brace = src.indexOf('{', p);
    if (brace < 0 || brace - p > 400) continue;
    const end = skipDelim(src, brace, '{', '}');
    const body = src.slice(brace + 1, end - 1);
    const paramNames = splitTop(paramsRaw, ',').map((part) => {
      const t = part.trim();
      if (!t || t.startsWith('func')) return null;
      const id = t.match(/^([A-Za-z0-9_]+)/);
      return id ? id[1] : null;
    }).filter(Boolean);
    out.push({ name: nameM[1], paramNames, body, pkg });
    i = end;
  }
  return out;
}

function parseCall(src, i) {
  const m = /^([A-Za-z0-9_]+)(?:\.([A-Za-z0-9_]+))?(?:\[[^\]]*\])?\s*\(/.exec(src.slice(i));
  if (!m) return null;
  const open = i + m[0].length - 1;
  const end = skipDelim(src, open, '(', ')');
  return {
    pkgAlias: m[2] ? m[1] : '',
    funcName: m[2] || m[1],
    args: splitTop(src.slice(open + 1, end - 1), ','),
    end,
  };
}

function parseCompositeUse(src, i) {
  const brace = src.indexOf('{', i);
  if (brace < 0) return null;
  let depth = 0;
  let use = null;
  let hidden = false;
  for (let j = brace; j < src.length; j++) {
    if (src[j] === '"' || src[j] === '`') { j = skipString(src, j); continue; }
    if (src[j] === '{') depth++;
    else if (src[j] === '}') {
      depth--;
      if (depth === 0) return { use, hidden, end: j + 1 };
    }
    if (depth !== 1) continue;
    const slice = src.slice(j);
    let m;
    if (/^Hidden\s*:\s*true\b/.test(slice)) hidden = true;
    else if ((m = /^Use\s*:\s*"([^"]+)"/.exec(slice))) use = { lit: m[1] };
    else if ((m = /^Use\s*:\s*string\s*\(\s*([A-Za-z0-9_]+)\s*\)/.exec(slice))) use = { param: m[1] };
    else if ((m = /^Use\s*:\s*([A-Za-z0-9_]+)/.exec(slice)) && m[1] !== 'string') use = { param: m[1] };
  }
  return null;
}

/**
 * A non-cobra struct literal that carries the command name in a lowercase `use:` field, e.g.
 * accountcmd's `spec[T]{use: "orders", ...}`, which a builder later copies into `Use: s.use`.
 * Returns null when the text is not such a literal.
 */
function parseSpecUse(src) {
  const head = /^[A-Za-z_][A-Za-z0-9_.]*/.exec(src);
  if (!head) return null;
  let p = head[0].length;
  if (src[p] === '[') p = skipDelim(src, p, '[', ']');
  p = skipSpace(src, p);
  if (src[p] !== '{') return null;
  let depth = 0;
  for (let j = p; j < src.length; j++) {
    if (src[j] === '"' || src[j] === '`') { j = skipString(src, j); continue; }
    if (src[j] === '{') { depth++; continue; }
    if (src[j] === '}') {
      depth--;
      if (depth === 0) return null;
      continue;
    }
    if (depth !== 1 || /[A-Za-z0-9_.]/.test(src[j - 1])) continue;
    const slice = src.slice(j);
    let m;
    if ((m = /^use\s*:\s*"([^"]+)"/.exec(slice))) return { lit: m[1] };
    if ((m = /^use\s*:\s*([A-Za-z0-9_]+)\s*[,}\n]/.exec(slice))) return { param: m[1] };
  }
  return null;
}

function scanDepth0(body) {
  const events = [];
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c === '"' || c === '`') { i = skipString(body, i); continue; }
    if (c === '{') { depth++; continue; }
    if (c === '}') { depth = Math.max(0, depth - 1); continue; }
    if (i > 0 && /[A-Za-z0-9_]/.test(body[i - 1])) continue;
    const rest = body.slice(i);
    let m;
    if (depth !== 0) {
      if ((m = /^([A-Za-z0-9_]+)\.AddCommand\s*\(/.exec(rest))) {
        const open = i + m[0].length - 1;
        const end = skipDelim(body, open, '(', ')');
        events.push({ kind: 'add', recv: m[1], args: splitTop(body.slice(open + 1, end - 1), ',') });
        i = end - 1;
      }
      continue;
    }
    if ((m = /^([A-Za-z0-9_]+)\s*:=\s*/.exec(rest))) {
      const rhs = body.slice(i + m[0].length);
      if (!rhs.startsWith('range')) events.push({ kind: 'assign', name: m[1], rhsAt: i + m[0].length });
      continue;
    }
    if ((m = /^([A-Za-z0-9_]+)\.Use\s*=\s*"([^"]+)"/.exec(rest))) {
      events.push({ kind: 'useset', name: m[1], use: m[2] });
      i += m[0].length - 1;
      continue;
    }
    if ((m = /^([A-Za-z0-9_]+)\.AddCommand\s*\(/.exec(rest))) {
      const open = i + m[0].length - 1;
      const end = skipDelim(body, open, '(', ')');
      events.push({ kind: 'add', recv: m[1], args: splitTop(body.slice(open + 1, end - 1), ',') });
      i = end - 1;
      continue;
    }
    if ((m = /^addGrouped\s*\(/.exec(rest))) {
      const open = i + m[0].length - 1;
      const end = skipDelim(body, open, '(', ')');
      events.push({ kind: 'grouped', args: splitTop(body.slice(open + 1, end - 1), ',') });
      i = end - 1;
      continue;
    }
    if ((m = /^return\b/.exec(rest))) {
      events.push({ kind: 'return', at: i + m[0].length });
    }
  }
  return events;
}

function asCmd(value) {
  const name = String(value || '').trim().split(/\s+/)[0];
  return /^[a-z_][a-z0-9_-]*$/.test(name) ? name : '';
}

function rangeConstValues(body, ident, consts) {
  const re = new RegExp(
    `for\\s+[^\\n]*\\b${ident}\\s*:=\\s*range\\s+\\[\\][A-Za-z0-9_.]+\\s*\\{([^}]*)\\}`,
  );
  const m = re.exec(body);
  if (!m) return [];
  const vals = [];
  for (const id of m[1].match(/[A-Za-z_][A-Za-z0-9_]*/g) || []) {
    if (consts.has(id)) vals.push(consts.get(id));
  }
  return vals;
}

function loadStringConsts(kitRoot, ref) {
  const map = new Map();
  let text = '';
  try {
    text = git(kitRoot, [
      'grep', '-h', '-E',
      '^[[:space:]]*[A-Z][A-Za-z0-9_]+[[:space:]]+[A-Za-z0-9_.]+[[:space:]]*=[[:space:]]*"[^"]*"',
      ref, '--', 'apps/cli',
    ]);
  } catch {
    text = '';
  }
  for (const line of text.split('\n')) {
    const m = line.match(/([A-Z][A-Za-z0-9_]*)\s+[A-Za-z0-9_.]+\s*=\s*"([^"]*)"/);
    if (m && !map.has(m[1])) map.set(m[1], m[2]);
  }
  return map;
}

/**
 * Cobra command tree keyed by node, not by name: a node is the function that builds the command plus
 * its Use, so `ak kit` and `ak skills kit` stay separate. Values flowing through the parser are
 * { use, key }; a bare string whose builder is unknown has key null and falls back to name lookup.
 */
function buildCobraTree(kitRoot, ref) {
  const empty = { roots: new Set(), hiddenRoots: new Set(), edgeCount: 0, walk: () => ({ nodes: null, brokenAt: 0 }), childNames: () => new Set() };
  let listing = '';
  try {
    listing = git(kitRoot, ['ls-tree', '-r', '--name-only', ref, 'apps/cli/internal/commands', 'apps/cli/internal/cmdtree']);
  } catch {
    return empty;
  }
  const funcs = [];
  for (const path of listing.split('\n')) {
    if (!path.endsWith('.go') || path.endsWith('_test.go')) continue;
    const text = showFile(kitRoot, ref, path);
    if (!text) continue;
    const pkg = path.split('/').slice(0, -1).join('/');
    funcs.push(...parseFuncs(stripGoComments(text), pkg));
  }
  const consts = loadStringConsts(kitRoot, ref);
  const lit = (use) => ({ use, key: null });
  const built = (fn, use) => ({ use, key: fn ? `${fn.pkg}.${fn.name}#${asCmd(use)}` : null });
  const nodeKey = (n) => n.key || `name:${asCmd(n.use)}`;
  const useOf = new Map();
  const edges = new Map();
  /** Node keys whose cobra literal sets `Hidden: true`. */
  const hiddenKeys = new Set();
  function addEdge(parent, child) {
    const p = asCmd(parent.use);
    const c = asCmd(child.use);
    if (!p || !c || p === c) return;
    const pk = nodeKey(parent);
    const ck = nodeKey(child);
    useOf.set(pk, p);
    useOf.set(ck, c);
    if (!edges.has(pk)) edges.set(pk, new Set());
    edges.get(pk).add(ck);
  }
  function lookup(pkgAlias, funcName, callerPkg) {
    let hits = funcs.filter((f) => f.name === funcName);
    if (pkgAlias) hits = hits.filter((f) => f.pkg.endsWith('/' + pkgAlias));
    else if (callerPkg) {
      const same = hits.filter((f) => f.pkg === callerPkg);
      if (same.length) hits = same;
    }
    return hits.length === 1 ? hits[0] : null;
  }
  function exprUses(expr, caller, lits, locals, stack = new Set()) {
    const text = String(expr || '').trim();
    if (!text) return [];
    if (locals && locals.has(text)) return locals.get(text);
    if (text.startsWith('"')) {
      const m = /^"([^"]*)"/.exec(text);
      return m ? [lit(m[1])] : [];
    }
    if (/^[A-Za-z0-9_]+$/.test(text)) {
      const idx = caller ? caller.paramNames.indexOf(text) : -1;
      if (idx >= 0 && lits[idx] && lits[idx].use) return [lits[idx]];
      if (caller) return rangeConstValues(caller.body, text, consts).map(lit);
      return [];
    }
    if (text.startsWith('&cobra.Command')) {
      const parsed = parseCompositeUse(text, 0);
      if (!parsed || !parsed.use) return [];
      let node = null;
      if (parsed.use.lit) node = built(caller, parsed.use.lit);
      else if (parsed.use.param && caller) {
        const idx = caller.paramNames.indexOf(parsed.use.param);
        if (idx >= 0 && lits[idx] && lits[idx].use) node = built(caller, lits[idx].use);
      }
      if (!node) return [];
      if (parsed.hidden) hiddenKeys.add(nodeKey(node));
      return [node];
    }
    const call = parseCall(text, 0);
    if (call) return callUses(call, caller, lits, locals, stack);
    const spec = parseSpecUse(text);
    if (!spec) return [];
    if (spec.lit) return [lit(spec.lit)];
    const idx = caller ? caller.paramNames.indexOf(spec.param) : -1;
    return idx >= 0 && lits[idx] && lits[idx].use ? [lits[idx]] : [];
  }
  function callUses(call, caller, lits, locals, stack) {
    const target = lookup(call.pkgAlias, call.funcName, caller && caller.pkg);
    if (!target) return [];
    const lists = target.paramNames.map((_, idx) => {
      const vals = call.args[idx] == null ? [] : exprUses(call.args[idx], caller, lits, locals, stack);
      return vals.length ? vals : [lit('')];
    });
    const combos = lists.length ? cartesian(lists) : [[]];
    const out = new Map();
    for (const combo of combos) {
      const sig = target.pkg + ':' + target.name + ':' + JSON.stringify(combo);
      if (stack.has(sig)) continue;
      stack.add(sig);
      for (const n of returnedUses(target, combo, stack)) out.set(nodeKey(n), n);
      stack.delete(sig);
    }
    return [...out.values()];
  }
  function returnedUses(fn, lits, stack) {
    const locals = new Map();
    let returned = [];
    for (const ev of scanDepth0(fn.body)) {
      if (ev.kind === 'assign') {
        const rhs = fn.body.slice(ev.rhsAt).trimStart();
        locals.set(ev.name, rhs.startsWith('func') ? [] : exprUses(rhs, fn, lits, locals, stack));
      } else if (ev.kind === 'useset') {
        locals.set(ev.name, [built(fn, ev.use)]);
      } else if (ev.kind === 'add') {
        for (const parent of locals.get(ev.recv) || []) {
          for (const arg of ev.args) {
            for (const child of exprUses(arg, fn, lits, locals, stack)) addEdge(parent, child);
          }
        }
      } else if (ev.kind === 'grouped') {
        for (const parent of locals.get('root') || []) {
          for (const arg of ev.args.slice(1)) {
            for (const child of exprUses(arg, fn, lits, locals, stack)) addEdge(parent, child);
          }
        }
      } else if (ev.kind === 'return') {
        const rest = fn.body.slice(ev.at).trim();
        const line = rest.split('\n')[0];
        // A returned spec literal spans several lines; every other return is read from its first line.
        const multiline = !line.startsWith('&') && /\{\s*$/.test(line) && parseSpecUse(rest);
        returned = exprUses(multiline ? rest : line, fn, lits, locals, stack);
      }
    }
    return returned.filter((n) => asCmd(n.use));
  }
  for (const fn of funcs) returnedUses(fn, [], new Set());

  const keysByName = new Map();
  for (const [key, name] of useOf) {
    if (!keysByName.has(name)) keysByName.set(name, new Set());
    keysByName.get(name).add(key);
  }
  // A name-only node stands for every node with that Use, as the name-keyed tree did.
  const expand = (key) => (key.startsWith('name:') ? [...(keysByName.get(key.slice(5)) || [])] : [key]);
  const kidsOf = (keys) => {
    const out = new Set();
    for (const key of keys) for (const k of expand(key)) for (const c of edges.get(k) || []) out.add(c);
    return out;
  };
  const rootKeys = kidsOf(keysByName.get('ak') || []);
  const roots = new Set([...rootKeys].map((k) => useOf.get(k)));
  // A root name counts as hidden only when every node registered under that name is hidden.
  const hiddenRoots = new Set(
    [...roots].filter((name) => [...rootKeys].filter((k) => useOf.get(k) === name).every((k) => hiddenKeys.has(k))),
  );
  /** Follow `ak <parts...>` by path; brokenAt is the first part that is not a child of the one before. */
  function walk(parts) {
    let nodes = new Set([...rootKeys].filter((k) => useOf.get(k) === parts[0]));
    if (!parts.length || !nodes.size) return { nodes: null, brokenAt: 0 };
    for (let i = 1; i < parts.length; i++) {
      const next = new Set([...kidsOf(nodes)].filter((k) => useOf.get(k) === parts[i]));
      if (!next.size) return { nodes: null, brokenAt: i };
      nodes = next;
    }
    return { nodes, brokenAt: -1 };
  }
  const childNames = (nodes) => new Set([...kidsOf(nodes || [])].map((k) => useOf.get(k)));
  const edgeCount = [...edges.values()].reduce((n, set) => n + set.size, 0);
  return { roots, hiddenRoots, edgeCount, walk, childNames };
}

function cartesian(lists) {
  let acc = [[]];
  for (const list of lists) {
    const next = [];
    for (const row of acc) for (const value of list) next.push([...row, value]);
    acc = next;
  }
  return acc;
}

const BETA_CLI_REL = 'src/data/guides/agentkit-cli-beta-commands.ts';

function cheatsheetEntries(repo, rel = 'src/data/guides/agentkit-cli-cheatsheet.ts') {
  const path = join(repo, rel);
  if (!existsSync(path)) return [];
  const src = readFileSync(path, 'utf8');
  const blocks = [...src.matchAll(/name:\s*"ak ([^"]+)"([\s\S]*?)(?=\n  \{\n    name:|\n\];)/g)];
  return blocks.map((m) => {
    const sub = m[2].match(/subcommands:\s*\[([^\]]*)\]/);
    const subs = sub ? [...sub[1].matchAll(/"([^"]+)"/g)].map((x) => x[1].trim()) : [];
    return { name: m[1].trim(), subs, betaNote: /\n\s*betaNote:/.test(m[2]) };
  });
}

/** Commands beta adds/removes vs stable under ak and under each cheatsheet command path. */
function betaCliDelta(stable, beta, entries, listedBetaRoots = new Set()) {
  const lines = [];
  const diff = (a, b) => [...b].filter((x) => !a.has(x)).sort();
  const addedRoots = diff(stable.roots, beta.roots).filter((r) => !listedBetaRoots.has(r));
  const removedRoots = diff(beta.roots, stable.roots);
  if (addedRoots.length) lines.push(`beta adds ak ${addedRoots.join(', ')}`);
  if (removedRoots.length) lines.push(`beta removes ak ${removedRoots.join(', ')}`);
  for (const entry of entries) {
    const parts = commandParts(entry.name);
    if (!parts.length) continue;
    const s = stable.childNames(stable.walk(parts).nodes);
    const b = beta.childNames(beta.walk(parts).nodes);
    const added = diff(s, b);
    const removed = diff(b, s);
    if (!added.length && !removed.length) continue;
    const note = entry.betaNote ? 'betaNote present' : 'no betaNote';
    const parts2 = [];
    if (added.length) parts2.push(`+${added.join(' +')}`);
    if (removed.length) parts2.push(`-${removed.join(' -')}`);
    lines.push(`ak ${entry.name}: ${parts2.join(' ')} (${note})`);
  }
  return lines;
}

/** `skills install <name>` -> ['skills', 'install'] */
function commandParts(name) {
  return name.split(/\s+/).map((part) => part.split(/[<\[]/)[0]).filter(Boolean);
}

function main(argv) {
  const opts = parseArgs(argv);
  const repo = resolve(opts.repo);
  const enDir = join(repo, 'src/pages/guides/agentkit');
  if (!existsSync(enDir)) {
    process.stderr.write(`check-ak-guide-pages: not a VividKit root: ${repo}\n`);
    process.exit(2);
  }
  if (!opts.kitRoot) {
    process.stderr.write('check-ak-guide-pages: --kit-root or AK_CLI is required\n');
    process.exit(2);
  }
  const kitRoot = resolve(opts.kitRoot);
  if (!resolveRef(kitRoot, opts.stableRef)) {
    process.stderr.write(`check-ak-guide-pages: missing git ref ${opts.stableRef}\n`);
    process.exit(2);
  }

  const walked = [
    ...new Set(
      walkAstro(enDir)
        .map((f) => identityOf(fileToRoute(repo, f)))
        .filter((id) => !OWNED_ELSEWHERE.has(id)),
    ),
  ].sort();
  const registered = REGISTRY.map((r) => r.identity).sort();
  const problems = [];

  const walkSet = new Set(walked);
  const regSet = new Set(registered);
  for (const id of walked) {
    if (!regSet.has(id)) problems.push(`unregistered ${id}`);
  }
  for (const id of registered) {
    if (!walkSet.has(id)) problems.push(`registry-stale ${id} (no EN page)`);
  }

  for (const row of REGISTRY) {
    for (const rel of row.files) {
      if (!existsSync(join(repo, rel))) problems.push(`missing-file ${row.identity} ${rel}`);
    }
  }

  const tree = buildCobraTree(kitRoot, opts.stableRef);
  if (tree.roots.size === 0) {
    problems.push(`no cobra commands registered under ak at ${opts.stableRef}`);
  } else {
    for (const entry of cheatsheetEntries(repo)) {
      const parts = commandParts(entry.name);
      const { nodes, brokenAt } = tree.walk(parts);
      if (brokenAt === 0) {
        problems.push(`cheatsheet unknown-root ak ${entry.name} (not registered under ak)`);
        continue;
      }
      if (brokenAt > 0) {
        problems.push(`cheatsheet unknown-child ak ${entry.name} (${parts[brokenAt]} is not a child of ${parts.slice(0, brokenAt).join(' ')})`);
        continue;
      }
      const kids = tree.childNames(nodes);
      for (const sub of entry.subs) {
        const child = sub.split(/\s+/)[0];
        if (!kids.has(child)) {
          problems.push(`cheatsheet unknown-subcommand ak ${entry.name} ${sub} (not a child of ${parts.join(' ')})`);
        }
      }
    }
  }

  if (tree.roots.size) {
    const listedRoots = new Set(cheatsheetEntries(repo).map((e) => commandParts(e.name)[0]));
    for (const root of [...tree.roots].sort()) {
      if (listedRoots.has(root) || tree.hiddenRoots.has(root) || UNLISTED_ROOTS.has(root)) continue;
      problems.push(`cheatsheet missing-root ak ${root} (visible on ${opts.stableRef}; add an entry or list it in UNLISTED_ROOTS)`);
    }
  }

  process.stdout.write(
    `ak-guide-pages identities=${registered.length} walked=${walked.length} ` +
      `cobraRoots=${tree.roots.size} cobraEdges=${tree.edgeCount} ${opts.stableRef}\n`,
  );
  const betaEntries = cheatsheetEntries(repo, BETA_CLI_REL);
  const betaTree = resolveRef(kitRoot, opts.betaRef) ? buildCobraTree(kitRoot, opts.betaRef) : null;
  for (const entry of betaEntries) {
    const parts = commandParts(entry.name);
    const known = (t) => Boolean(t && parts.length && t.walk(parts).brokenAt === -1);
    if (known(tree)) problems.push(`beta-cli promoted ak ${entry.name} (now on ${opts.stableRef}; move it to the main cheatsheet)`);
    else if (betaTree && !known(betaTree)) problems.push(`beta-cli unknown ak ${entry.name} (not registered at ${opts.betaRef})`);
  }
  if (betaTree && tree.roots.size) {
    const listed = new Set(betaEntries.map((e) => e.name.split(/\s+/)[0]));
    const delta = betaCliDelta(tree, betaTree, cheatsheetEntries(repo), listed);
    process.stdout.write(`beta-cli-delta ${delta.length} (advisory, not gated) ${opts.betaRef}\n`);
    for (const line of delta) process.stdout.write(`  ${line}\n`);
  }
  if (problems.length) {
    process.stderr.write(`Drift (${problems.length})\n`);
    for (const p of problems) process.stderr.write(`  ${p}\n`);
    process.exit(1);
  }
  process.stdout.write('clean\n');
}

main(process.argv.slice(2));
