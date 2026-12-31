#!/usr/bin/env node
// Lint a skin on your own machine, as the skins site does when it's uploaded: whether it compiles, the engine level it
// needs, and its audit (what makes it slow, on a TV, the layouts, a phone, Listen Together, housekeeping).
// Needs Node 18 or later and nothing else.
//
//   node tools/skin-lint.mjs path/to/skin            a folder with skin.json (and any shaders/<name>.sksl)
//   node tools/skin-lint.mjs path/to/skin.json
//   node tools/skin-lint.mjs path/to/skin --json     the findings as JSON, for an agent or a script
//
// Exits 1 when the skin doesn't compile or the audit finds an error, else 0.

import fs from 'node:fs';
import { loadEngine, loadSkinFonts, readSkin } from './lib-engine.mjs';

const TOPICS = [
  ['performance', 'Performance'],
  ['tv', 'On a TV'],
  ['layout', 'Layout'],
  ['phone', 'On a phone'],
  ['party', 'Listen Together'],
  ['hygiene', 'Housekeeping'],
];
const NOT_NODES = new Set(['shaders', 'settings', 'author', 'credits']);

const args = process.argv.slice(2);
const asJSON = args.includes('--json');
const target = args.find(a => !a.startsWith('--'));
if (!target) {
  console.error('Usage: node tools/skin-lint.mjs <skin folder or skin.json> [--json]');
  process.exit(2);
}
if (!fs.existsSync(target)) {
  console.error(`No skin at ${target}`);
  process.exit(2);
}

function nodeTypes(value, out = new Set()) {
  if (Array.isArray(value)) value.forEach(item => nodeTypes(item, out));
  else if (value && typeof value === 'object') {
    if (typeof value.type === 'string') out.add(value.type);
    for (const [key, child] of Object.entries(value)) if (!NOT_NODES.has(key)) nodeTypes(child, out);
  }
  return out;
}

const { skin, dir } = readSkin(target);
const kit = await loadEngine({
  withIcons: false,
  onFetch: rev => { if (!asJSON) console.error(`Fetching the skins site's engine (${rev})...`); },
});
const SkinEngine = kit.SkinEngine;
loadSkinFonts(SkinEngine, dir);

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
