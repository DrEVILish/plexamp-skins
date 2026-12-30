#!/usr/bin/env node
// Lint a skin on your own machine, as the skins site does when it's uploaded: whether it compiles, the engine level it
// needs, and its audit (what makes it slow, on a TV, the layouts, a phone, Listen Together, housekeeping). It runs the site's own engine,
// fetched from the site the first time and again only when the site's changes, so it never disagrees with an upload.
// Needs Node 18 or later and nothing else.
//
//   node skin-lint.mjs path/to/skin            a folder with skin.json (and any shaders/<name>.sksl)
//   node skin-lint.mjs path/to/skin.json
//   node skin-lint.mjs path/to/skin --json     the findings as JSON, for an agent or a script
//
// Exits 1 when the skin doesn't compile or the audit finds an error, else 0. The package checks (the pictures, sounds
// and fonts a skin names) are the upload page's, not this.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const SITE = process.env.CALDERA_SKINS_SITE || 'https://caldera.homes/music/skins';
const TOPICS = [
  ['performance', 'Performance'],
  ['tv', 'On a TV'],
  ['layout', 'Layout'],
  ['phone', 'On a phone'],
  ['party', 'Listen Together'],
  ['hygiene', 'Housekeeping']
];

const args = process.argv.slice(2);
const asJSON = args.includes('--json');
const target = args.find(a => !a.startsWith('--'));
if (!target) {
  console.error('Usage: node skin-lint.mjs <skin folder or skin.json> [--json]');
  process.exit(2);
}

// 1. The skin as the site's engine wears it: skin.json, with any shader it doesn't carry inline from shaders/.
function readSkin(where) {
  if (!fs.existsSync(where)) {
    console.error(`No skin at ${where}`);
    process.exit(2);
  }
  const dir = fs.statSync(where).isDirectory() ? where : path.dirname(where);
  const file = fs.statSync(where).isDirectory() ? path.join(where, 'skin.json') : where;
  const skin = JSON.parse(fs.readFileSync(file, 'utf8'));
  const shaderDir = path.join(dir, 'shaders');
  if (fs.existsSync(shaderDir)) {
    const shaders = { ...(skin.shaders ?? {}) };
    for (const name of fs.readdirSync(shaderDir)) {
      const match = /^([^/]+)\.sksl$/.exec(name);
      if (match && shaders[match[1]] === undefined) shaders[match[1]] = fs.readFileSync(path.join(shaderDir, name), 'utf8');
    }
    if (Object.keys(shaders).length) skin.shaders = shaders;
  }
  return skin;
}

// 2. The site's engine, cached by its revision, so a new engine on the site is fetched and an old one never used.
async function engine() {
  const cache = path.join(process.env.XDG_CACHE_HOME || path.join(os.homedir(), '.cache'), 'caldera-skins-lint');
  fs.mkdirSync(cache, { recursive: true });
  const fetchText = async name => {
    const response = await fetch(`${SITE}/engine/${name}`);
    if (!response.ok) throw new Error(`${SITE}/engine/${name}: ${response.status}`);
    return response;
  };
  let revision = null;
  try {
    revision = (await (await fetchText('REVISION')).text()).trim();
  } catch (e) {
    // (Offline: the engine fetched last, if there is one.)
    if (!fs.existsSync(path.join(cache, 'canvaskit.wasm'))) throw e;
  }
  const stamp = path.join(cache, 'REVISION');
  const have = fs.existsSync(stamp) ? fs.readFileSync(stamp, 'utf8').trim() : null;
  if (revision && revision !== have) {
    if (!asJSON) console.error(`Fetching the skins site's engine (${revision.split('\n')[0]})...`);
    for (const name of ['canvaskit.js', 'canvaskit.wasm']) {
      const bytes = Buffer.from(await (await fetchText(name)).arrayBuffer());
      // (The glue as CommonJS, whatever the folder around it says about modules.)
      fs.writeFileSync(path.join(cache, name === 'canvaskit.js' ? 'canvaskit.cjs' : name), bytes);
    }
    fs.writeFileSync(stamp, revision);
  }
  const init = createRequire(import.meta.url)(path.join(cache, 'canvaskit.cjs'));
  const kit = await init({ locateFile: name => path.join(cache, name), print: () => {}, printErr: () => {} });
  return kit.SkinEngine;
}

// Every node type the skin gives, outside the keys whose objects aren't nodes (shader source, settings, credits).
const NOT_NODES = new Set(['shaders', 'settings', 'author', 'credits']);
function nodeTypes(value, out = new Set()) {
  if (Array.isArray(value)) value.forEach(item => nodeTypes(item, out));
  else if (value && typeof value === 'object') {
    if (typeof value.type === 'string') out.add(value.type);
    for (const [key, child] of Object.entries(value)) if (!NOT_NODES.has(key)) nodeTypes(child, out);
  }
  return out;
}

// 3. Compile (refused, as the site refuses it, for a node type the engine doesn't know), level and audit, then say
//    what was found.
const skin = readSkin(target);
const SkinEngine = await engine();
const json = JSON.stringify(skin);
const table = JSON.parse(SkinEngine.levelTable());
const engineLevel = table.engineLevel;
const knownTypes = new Set(table.known?.type ?? []);
const unknown = [...nodeTypes(skin)].filter(type => knownTypes.size && !knownTypes.has(type));
const compileError = unknown.length
  ? `it uses ${unknown.map(type => `a "${type}" node`).join(', ')}, which engine level ${engineLevel} doesn't know`
  : SkinEngine.check(json);
const level = compileError ? null : JSON.parse(SkinEngine.levelNeeds(json));
const audit = compileError ? null : JSON.parse(SkinEngine.audit(json));
const findings = (audit?.findings ?? []).filter(f => f.code !== 'hygiene.compile');
const failed = !!compileError || !!audit?.error || findings.some(f => f.severity === 'error');

if (asJSON) {
  console.log(JSON.stringify({ engineLevel, compileError: compileError || null, level, auditError: audit?.error ?? null, findings }, null, 2));
  process.exit(failed ? 1 : 0);
}

console.log(`${skin.name ?? target}, on engine level ${engineLevel}`);
if (compileError) {
  console.log(`  Doesn't compile: ${compileError}`);
  process.exit(1);
}
console.log(`  Needs level ${level.level}${level.uses?.length ? ` (${level.uses.join(', ')})` : ''}`);
if (audit?.error) console.log(`  The audit couldn't run: ${audit.error}`);
const known = new Map(TOPICS);
const topics = [...TOPICS.map(([t]) => t), ...new Set(findings.map(f => f.topic).filter(t => !known.has(t)))];
for (const topic of topics) {
  const here = findings.filter(f => f.topic === topic);
  if (!here.length) continue;
  console.log(`\n${known.get(topic) ?? topic}`);
  for (const f of here) console.log(`  ${f.severity.padEnd(5)} ${f.code}${f.path ? ` at ${f.path}` : ''}: ${f.message}`);
}
const count = severity => findings.filter(f => f.severity === severity).length;
console.log(`\n${count('error')} errors, ${count('warn')} warnings, ${count('info')} notes`);
process.exit(failed ? 1 : 0);
