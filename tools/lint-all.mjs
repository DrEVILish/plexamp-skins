#!/usr/bin/env node
// Lint skins + variants + bundled fonts + runtime invariants (0 paused redraws, silent defaults, clean endless-queue text).
// Usage: node tools/lint-all.mjs [--strict] [--notes] [slug ...]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEngine, loadSkinFonts, readSkin } from './lib-engine.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skinsDir = path.join(root, 'skins');
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const showNotes = args.includes('--notes');
const filterSlugs = args.filter(a => !a.startsWith('--'));

const VALID_YOGA_KEYS = new Set([
  'flex', 'flexGrow', 'flexShrink', 'flexBasis', 'flexDirection', 'flexWrap',
  'alignItems', 'alignSelf', 'alignContent', 'justifyContent',
  'width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight', 'aspectRatio',
  'padding', 'paddingHorizontal', 'paddingVertical', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight',
  'margin', 'marginHorizontal', 'marginVertical', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight',
  'position', 'top', 'bottom', 'left', 'right', 'gap', 'rowGap', 'columnGap', 'overflow', 'display',
]);
const NOT_NODES = new Set(['shaders', 'settings', 'author', 'credits']);
const COLOR_KEYS = new Set(['fill', 'stroke', 'color', 'track', 'shadow']);
const ENDLESS_BAD_RE = /(\b0\s*\/\s*0\b|#\/|\/\s*$|^\/\d|Track\s+of\b|LAP\s+\/|REC\s+\/|TRK\s+\/|\[\s*\/\s*\])/i;

function staticChecks(skin, shaderFiles) {
  const issues = [];
  const usedParts = new Set();
  const usedShaders = new Set();

  function walk(node, nodePath = '') {
    if (Array.isArray(node)) {
      node.forEach((child, i) => walk(child, `${nodePath}[${i}]`));
      return;
    }
    if (!node || typeof node !== 'object') return;
    if (typeof node.use === 'string') usedParts.add(node.use);
    if (typeof node.shader === 'string') usedShaders.add(node.shader);
    if (node.disabled && typeof node.disabled === 'object' && !Array.isArray(node.disabled)) {
      issues.push({ severity: 'error', topic: 'hygiene', code: 'hygiene.disabled-block', path: `${nodePath}.disabled`, message: '"disabled" is an expression variable (=disabled ? ...), not a JSON state block' });
    }
    for (const ck of COLOR_KEYS) {
      if (typeof node[ck] === 'string' && node[ck].toLowerCase() === '#ffffff00') {
        issues.push({ severity: 'error', topic: 'hygiene', code: 'hygiene.rgba-hex', path: `${nodePath}.${ck}`, message: 'use "#00000000" instead of "#ffffff00" (Caldera uses #aarrggbb, so #ffffff00 renders opaque yellow)' });
      }
    }
    for (const sk of ['style', 'styleRegular', 'styleTv', 'styleBeside']) {
      const sv = node[sk];
      if (!sv || typeof sv !== 'object' || Array.isArray(sv)) continue;
      for (const k of Object.keys(sv)) {
        if (!VALID_YOGA_KEYS.has(k)) {
          issues.push({ severity: 'error', topic: 'hygiene', code: 'hygiene.style-key', path: `${nodePath}.${sk}.${k}`, message: `invalid Yoga style key "${k}"` });
        }
      }
    }
    for (const [k, v] of Object.entries(node)) {
      if (!NOT_NODES.has(k)) walk(v, nodePath ? `${nodePath}.${k}` : k);
    }
  }
  walk(skin);

  for (const name of Object.keys(skin.parts ?? {})) {
    if (!usedParts.has(name)) {
      issues.push({ severity: 'warn', topic: 'hygiene', code: 'hygiene.unused-part', path: `parts.${name}`, message: `part "${name}" is defined but never used` });
    }
  }
  for (const name of usedShaders) {
    if (!(name in (skin.shaders ?? {}))) {
      issues.push({ severity: 'error', topic: 'hygiene', code: 'hygiene.missing-shader', path: `shaders.${name}`, message: `shader "${name}" is referenced but missing` });
    }
  }
  for (const [name, src] of Object.entries(shaderFiles)) {
    if (!usedShaders.has(name)) {
      issues.push({ severity: 'warn', topic: 'hygiene', code: 'hygiene.unused-shader', path: `shaders/${name}.sksl`, message: `shader "${name}" is never referenced` });
    }
    const stripped = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '');
    const decls = [...stripped.matchAll(/uniform\s+\w+\s+(\w+)(?:\s*\[\s*\d+\s*\])?\s*;/g)].map(m => m[1]);
    const body = stripped.replace(/uniform\s+\w+\s+\w+(?:\s*\[\s*\d+\s*\])?\s*;/g, '');
    for (const u of decls) {
      if (!new RegExp(`\\b${u}\\b`).test(body)) {
        issues.push({ severity: 'warn', topic: 'hygiene', code: 'hygiene.unused-uniform', path: `shaders/${name}.sksl`, message: `uniform "${u}" is declared but never used` });
      }
    }
  }
  return issues;
}

function runtimeChecks(SkinEngine, json) {
  const issues = [];
  const e = new SkinEngine(json, () => {});
  if (e.error()) {
    issues.push({ severity: 'error', topic: 'runtime', code: 'runtime.init', message: e.error() });
    e.delete();
    return issues;
  }
  e.setText({
    title: 'Midnight Signal', artist: 'Mono Quartet', album: 'Nocturne',
    albumYear: 'Nocturne · 1998', year: '1998', format: '', codec: '',
    time: '1:12', end: '-2:40', duration: '3:52', remaining: '-2:40',
    queuePosition: '', queueLength: '', source: '', app: 'Plexamp', player: 'Studio',
    party: '', partyStatus: '', roomStatus: '',
  });
  e.setPlayback({
    playing: true, progress: 0.4, duration: 232, position: 92,
    queuePosition: 0, queueLength: 0, volume: 0.7, rating: -1,
    quality: 0, bitrate: 0, levelL: 0.8, levelR: 0.8, bass_beat: true, mesh: 1,
  });
  e.setBeside(true);
  e.layout(1024, 640, 0, 0, 0, 0, 1, true, 0, false);
  for (let t = 0; t < 10; t++) e.frame(1.0 + t * 0.04);

  // 1. Default controls must be silent.
  const noisy = e.controls().filter(c => c.sound || c.soundUp || c.soundEnd);
  if (noisy.length) {
    issues.push({ severity: 'error', topic: 'runtime', code: 'runtime.default-sound', message: `${noisy.length} control(s) emit sound by default (uiSounds must default to off)` });
  }

  // 2. Endless-queue / radio strings must not show broken empty placeholders.
  for (const tn of e.textNodes()) {
    const t = (tn.text || '').trim();
    if (ENDLESS_BAD_RE.test(t)) {
      issues.push({ severity: 'warn', topic: 'runtime', code: 'runtime.endless-queue-text', message: `broken endless-queue/radio text "${t}"` });
    }
  }

  // 3. Settled paused playback must have zero ongoing redraws.
  e.setPlayback({
    playing: false, progress: 0.4, duration: 232, position: 92,
    queuePosition: 0, queueLength: 0, volume: 0.7, rating: -1,
    quality: 0, bitrate: 0, levelL: 0, levelR: 0, bass_beat: false, mesh: 1,
  });
  for (let t = 0; t < 50; t++) e.frame(2.0 + t * 0.05);
  e.setRedraws(true);
  for (let t = 50; t < 65; t++) e.frame(2.0 + t * 0.05);
  const redraws = JSON.parse(e.redraws());
  if (redraws.length) {
    issues.push({ severity: 'error', topic: 'performance', code: 'runtime.paused-redraws', message: `${redraws.length} node(s) still redraw while paused` });
  }
  e.delete();
  return issues;
}

function nodeTypes(value, out = new Set()) {
  if (Array.isArray(value)) value.forEach(item => nodeTypes(item, out));
  else if (value && typeof value === 'object') {
    if (typeof value.type === 'string') out.add(value.type);
    for (const [key, child] of Object.entries(value)) if (!NOT_NODES.has(key)) nodeTypes(child, out);
  }
  return out;
}

if (!fs.existsSync(skinsDir)) {
  console.error('No skins/ directory found.');
  process.exit(2);
}

const allDirs = fs.readdirSync(skinsDir)
  .map(name => path.join(skinsDir, name))
  .filter(dir => fs.statSync(dir).isDirectory() && fs.existsSync(path.join(dir, 'skin.json')))
  .sort();

const dirs = filterSlugs.length
  ? filterSlugs.map(slug => {
      const dir = path.join(skinsDir, slug);
      if (!fs.existsSync(path.join(dir, 'skin.json'))) {
        console.error(`Unknown skin slug: ${slug}`);
        process.exit(2);
      }
      return dir;
    })
  : allDirs;

if (!dirs.length) {
  console.error('No skins found in skins/.');
  process.exit(2);
}

const kit = await loadEngine({ withIcons: true });
const SkinEngine = kit.SkinEngine;
const table = JSON.parse(SkinEngine.levelTable());
const engineLevel = table.engineLevel;
const knownTypes = new Set(table.known?.type ?? []);

let failed = false;
const rows = [];
const details = [];

for (const dir of dirs) {
  const slug = path.basename(dir);
  loadSkinFonts(SkinEngine, dir);
  const { skin, shaderFiles } = readSkin(dir);
  const json = JSON.stringify(skin);
  const unknown = [...nodeTypes(skin)].filter(type => knownTypes.size && !knownTypes.has(type));
  const compileError = unknown.length
    ? `it uses ${unknown.map(type => `a "${type}" node`).join(', ')}, which engine level ${engineLevel} doesn't know`
    : SkinEngine.check(json);
  const level = compileError ? null : JSON.parse(SkinEngine.levelNeeds(json));
  const audit = compileError ? null : JSON.parse(SkinEngine.audit(json));
  const findings = [
    ...staticChecks(skin, shaderFiles),
    ...((audit?.findings ?? []).filter(f => f.code !== 'hygiene.compile')),
    ...(compileError ? [] : runtimeChecks(SkinEngine, json)),
  ];

  let variantsChecked = 0;
  if (!compileError) {
    for (const setting of (skin.settings ?? [])) {
      const choices = setting.type === 'enum'
        ? (setting.options ?? []).filter(opt => opt.value !== setting.default).map(opt => ({ value: opt.value, label: opt.label }))
        : setting.type === 'bool'
          ? [{ value: !setting.default, label: String(!setting.default) }]
          : [];
      for (const opt of choices) {
        variantsChecked += 1;
        const clone = structuredClone(skin);
        for (const st of clone.settings) if (st.key === setting.key) st.default = opt.value;
        const vAudit = JSON.parse(SkinEngine.audit(JSON.stringify(clone)));
        if (vAudit?.error) {
          findings.push({ severity: 'error', topic: 'hygiene', code: 'hygiene.variant-audit', path: `settings.${setting.key}=${opt.value}`, message: `${opt.label}: ${vAudit.error}` });
        }
        for (const vf of (vAudit?.findings ?? [])) {
          if (vf.code === 'hygiene.compile') continue;
          findings.push({ ...vf, message: `[${setting.key}=${opt.label}] ${vf.message}` });
        }
      }
    }
  }

  const errors = findings.filter(f => f.severity === 'error').length + (compileError ? 1 : 0) + (audit?.error ? 1 : 0);
  const warnings = findings.filter(f => f.severity === 'warn').length;
  const notes = findings.filter(f => f.severity === 'info').length;
  if (errors > 0 || (strict && warnings > 0)) failed = true;
  rows.push({
    slug,
    name: skin.name ?? slug,
    level: level?.level ?? '-',
    compile: compileError ? 'FAIL' : 'OK',
    variants: variantsChecked,
    errors,
    warnings,
    notes,
  });
  const relevant = showNotes ? findings : findings.filter(f => f.severity !== 'info');
  if (compileError || audit?.error || relevant.length) {
    details.push({
      slug,
      name: skin.name ?? slug,
      error: compileError || audit?.error || null,
      findings: relevant,
    });
  }
}

const col = (s, w) => String(s).padEnd(w);
console.log(`${col('Skin', 18)} ${col('Slug', 8)} ${col('Lvl', 4)} ${col('Compile', 8)} ${col('Var', 4)} ${col('Err', 4)} ${col('Warn', 5)} Note`);
console.log('-'.repeat(66));
for (const r of rows) {
  console.log(`${col(r.name, 18)} ${col(r.slug, 8)} ${col(r.level, 4)} ${col(r.compile, 8)} ${col(r.variants, 4)} ${col(r.errors, 4)} ${col(r.warnings, 5)} ${r.notes}`);
}

for (const d of details) {
  console.log(`\n[${d.name ?? d.slug}]`);
  if (d.error) console.log(`  ERROR: ${d.error}`);
  for (const f of d.findings) {
    console.log(`  ${f.severity.padEnd(5)} ${f.code}${f.path ? ` at ${f.path}` : ''}: ${f.message}`);
  }
}

process.exit(failed ? 1 : 0);
