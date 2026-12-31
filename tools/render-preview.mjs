#!/usr/bin/env node
// Render headless CanvasKit previews (desktop 1024x640 beside + phone 402x874) and optional
// contact sheets for any skin(s) using the same cached Caldera WASM engine as tools/skin-lint.mjs.
//
// Usage:
//   node tools/render-preview.mjs                    # render all skins in skins/
//   node tools/render-preview.mjs win95 winamp xmb   # render specific slugs
//   node tools/render-preview.mjs --out /tmp/shots --desktop --sheet

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
let outDir = path.join(os.tmpdir(), 'plexamp-skins-preview');
let wantDesktop = true;
let wantPhone = true;
let wantSheet = false;
const slugs = [];

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--out' && args[i + 1]) { outDir = path.resolve(args[++i]); }
  else if (a === '--desktop') { wantDesktop = true; wantPhone = false; }
  else if (a === '--phone') { wantPhone = true; wantDesktop = false; }
  else if (a === '--both') { wantDesktop = true; wantPhone = true; }
  else if (a === '--sheet') { wantSheet = true; }
  else if (!a.startsWith('--')) { slugs.push(a); }
}

const targetSlugs = slugs.length
  ? slugs
  : fs.readdirSync(path.join(repo, 'skins')).filter(d => fs.existsSync(path.join(repo, 'skins', d, 'skin.json'))).sort();

fs.mkdirSync(outDir, { recursive: true });

const cache = path.join(process.env.XDG_CACHE_HOME || path.join(os.homedir(), '.cache'), 'caldera-skins-lint');
const init = createRequire(import.meta.url)(path.join(cache, 'canvaskit.cjs'));
const kit = await init({ locateFile: n => path.join(cache, n), print: () => {}, printErr: () => {} });
const SE = kit.SkinEngine;
SE.setIconFont(fs.readFileSync(path.join(cache, 'icons.json'), 'utf8'));

const builtinFonts = {
  regular: 'fonts/Inter-Regular.ttf',
  semibold: 'fonts/Inter-SemiBold.ttf',
  bold: 'fonts/Inter-Bold.ttf',
  mono: 'fonts/ShareTechMono-Regular.ttf',
  display: 'fonts/Orbitron.ttf',
  pixel: 'fonts/KenPixel.ttf',
  serif: 'fonts/InstrumentSerif-Regular.ttf',
  italic: 'fonts/InstrumentSerif-Italic.ttf',
  blackletter: 'fonts/Fraktur.ttf',
  groovy: 'fonts/Shrikhand.ttf',
  typewriter: 'fonts/SpecialElite.ttf',
  heavy: 'fonts/BowlbyOne.ttf',
  marker: 'fonts/PermanentMarker.ttf',
  chicago: 'fonts/ChiKareGo2.ttf',
  symbols: 'fonts/Symbols.ttf',
};
for (const [alias, rel] of Object.entries(builtinFonts)) {
  const fpath = path.join(cache, `font_${alias}_${path.basename(rel)}`);
  if (fs.existsSync(fpath)) {
    const bytes = new Uint8Array(fs.readFileSync(fpath));
    SE.setFont(alias, bytes);
    SE.setFont(rel, bytes);
  }
}

function makeArt(c1, c2, c3, sz = 400) {
  const s = kit.MakeSurface(sz, sz);
  const cv = s.getCanvas();
  const p = new kit.Paint();
  p.setShader(kit.Shader.MakeLinearGradient(
    [0, 0], [sz, sz],
    [kit.parseColorString(c1), kit.parseColorString(c2), kit.parseColorString(c3)],
    [0, 0.55, 1], kit.TileMode.Clamp,
  ));
  cv.drawRect(kit.XYWHRect(0, 0, sz, sz), p);
  p.setShader(null);
  p.setAntiAlias(true);
  p.setColor(kit.Color4f(1, 0.85, 0.35, 0.92));
  cv.drawCircle(sz * 0.5, sz * 0.42, sz * 0.26, p);
  p.setColor(kit.Color4f(0.95, 0.24, 0.18, 0.95));
  cv.drawCircle(sz * 0.5, sz * 0.42, sz * 0.14, p);
  p.setColor(kit.Color4f(0.08, 0.12, 0.24, 0.88));
  cv.drawRect(kit.XYWHRect(sz * 0.12, sz * 0.72, sz * 0.76, sz * 0.14), p);
  const img = s.makeImageSnapshot();
  p.delete();
  s.delete();
  return img;
}

const mainCover = makeArt('#1d3557', '#e63946', '#f4a261');
const qCovers = [
  makeArt('#264653', '#2a9d8f', '#e9c46a', 160),
  makeArt('#3d405b', '#e07a5f', '#f2cc8f', 160),
  makeArt('#1d3557', '#457b9d', '#a8dadc', 160),
  makeArt('#4a1942', '#893168', '#eaeaea', 160),
  makeArt('#0b3954', '#087e8b', '#ff5a5f', 160),
];

const queueItems = [
  { title: 'Subspace Signal', artist: 'Tarek Vance', album: 'Starfield', duration: '3:14', rating: '8' },
  { title: 'Nebula Transit', artist: 'Kira Sato', album: 'Starfield', duration: '4:02', rating: '10' },
  { title: 'Chronometer Drift', artist: 'Data Ensemble', album: 'Starfield', duration: '3:48', rating: '9' },
  { title: 'Warp Core Hum', artist: 'J. La Forge', album: 'Engineering', duration: '5:11', rating: '7' },
  { title: 'Ten Forward Rain', artist: 'Guinan Trio', album: 'Lounge', duration: '4:27', rating: '8' },
];
const spec = Array.from({ length: 64 }, (_, i) => Math.max(0.08, 0.88 * Math.exp(-Math.pow((i - 14) / 14, 2)) + 0.25 * Math.abs(Math.sin(i * 0.7))));
const seekp = Array.from({ length: 64 }, (_, i) => 0.22 + 0.70 * Math.abs(Math.sin(i * 0.22 + 0.4)));
const waveL = Array.from({ length: 576 }, (_, i) => 0.65 * Math.sin(i * 0.055) + 0.25 * Math.sin(i * 0.17));
const waveR = Array.from({ length: 576 }, (_, i) => 0.58 * Math.cos(i * 0.050) + 0.22 * Math.sin(i * 0.14 + 0.9));
const chroma = Array.from({ length: 12 }, (_, i) => 0.25 + 0.70 * Math.abs(Math.sin(i * 0.85 + 0.3)));

function readInlineSkin(slug) {
  const dir = path.join(repo, 'skins', slug);
  const skin = JSON.parse(fs.readFileSync(path.join(dir, 'skin.json'), 'utf8'));
  const sdir = path.join(dir, 'shaders');
  if (fs.existsSync(sdir)) {
    const shaders = { ...(skin.shaders ?? {}) };
    for (const f of fs.readdirSync(sdir).sort()) {
      const m = /^([^/]+)\.sksl$/.exec(f);
      if (m && shaders[m[1]] === undefined) shaders[m[1]] = fs.readFileSync(path.join(sdir, f), 'utf8');
    }
    if (Object.keys(shaders).length) skin.shaders = shaders;
  }
  const fdir = path.join(dir, 'fonts');
  if (fs.existsSync(fdir)) {
    for (const fn of fs.readdirSync(fdir).sort()) {
      if (fn.endsWith('.ttf') || fn.endsWith('.otf')) {
        try { SE.setFont(`fonts/${fn}`, new Uint8Array(fs.readFileSync(path.join(fdir, fn)))); } catch {}
      }
    }
  }
  return JSON.stringify(skin);
}

function renderOne(slug, json, { label, w, h, landscape, beside, insets }) {
  const e = new SE(json, () => {});
  if (e.error()) throw new Error(`${slug} (${label}): ${e.error()}`);
  e.setCover(mainCover);
  e.setArtist(mainCover);
  e.setSeekprint(seekp);
  e.setPalette([0xff1d3557, 0xffe63946, 0xfff4a261, 0xff457b9d]);
  e.setText({
    title: 'Chronometer Drift', artist: 'Data Ensemble', album: 'Starfield',
    albumYear: 'Starfield · 1994', year: '1994', format: 'FLAC 96 / 24', codec: 'FLAC',
    bitrate: '2.8 Mbps', sampleRate: '96 kHz', bitDepth: '24-bit', quality: 'Lossless',
    time: '1:36', end: '-2:12', duration: '3:48', remaining: '-2:12',
    queuePosition: '3', queueLength: '5', source: '', app: 'Plexamp', player: 'Studio Display',
    party: '', partyStatus: '', roomStatus: '',
  });
  e.setPlayback({
    playing: true, progress: 0.42, duration: 228, position: 96, queuePosition: 3, queueLength: 5,
    volume: 0.68, muted: false, shuffled: true, repeat: 1, rating: 9, quality: 4, bitrate: 2800,
    levelL: 0.72, levelR: 0.58, bass: 1.5, bass_att: 1.3, mid: 1.1, mid_att: 1.0, treb: 0.95, treb_att: 0.85,
    beat: true, bass_beat: true, mid_beat: true, treb_beat: false, eq: true, dj: 1, casting: false, mesh: 1, rooms: 2,
    lyricsControl: 0, lyricsOn: 0, volumeControl: 0, seekControl: 0, listenTogether: 0, hasGrabber: !landscape,
    hasBattery: true, charging: true, battery: 0.85, spectrum: spec, waveL, waveR, chroma,
  });
  e.setItems('queue', queueItems, 2);
  for (let i = 0; i < queueItems.length; i++) e.setItemImage('queue', qCovers[i], i);
  e.setBeside(beside);
  e.layout(w, h, insets[0], insets[1], insets[2], insets[3], 1, landscape, 0, false);
  // Step enough frames for cover crossfade and 30Hz DSP buffers to populate fully.
  for (let t = 0; t < 24; t++) e.frame(1.0 + t * 0.04);
  const surf = kit.MakeSurface(w, h);
  e.render(surf.getCanvas());
  const img = surf.makeImageSnapshot();
  const bytes = Buffer.from(img.encodeToBytes());
  const outPath = path.join(outDir, `${slug}-${label}.png`);
  fs.writeFileSync(outPath, bytes);
  const warns = e.warnings();
  surf.delete();
  e.delete();
  return { img, outPath, warns };
}

function writeContactSheets(entries, label, cellW, cellH, cols = 3, perSheet = 9) {
  const pad = 14;
  const rows = Math.ceil(perSheet / cols);
  for (let s = 0; s < entries.length; s += perSheet) {
    const chunk = entries.slice(s, s + perSheet);
    const actualRows = Math.ceil(chunk.length / cols);
    const W = cols * cellW + (cols + 1) * pad;
    const H = actualRows * cellH + (actualRows + 1) * pad;
    const surf = kit.MakeSurface(W, H);
    const cv = surf.getCanvas();
    cv.clear(kit.Color(18, 20, 26, 1));
    const paint = new kit.Paint();
    for (let i = 0; i < chunk.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = pad + col * (cellW + pad);
      const y = pad + row * (cellH + pad);
      const { img } = chunk[i];
      cv.drawImageRect(img, kit.XYWHRect(0, 0, img.width(), img.height()), kit.XYWHRect(x, y, cellW, cellH), paint);
    }
    const snap = surf.makeImageSnapshot();
    const sheetPath = path.join(outDir, `sheet-${label}-${Math.floor(s / perSheet) + 1}.png`);
    fs.writeFileSync(sheetPath, Buffer.from(snap.encodeToBytes()));
    console.log(`wrote ${sheetPath} (${chunk.map(c => c.slug).join(', ')})`);
    snap.delete();
    paint.delete();
    surf.delete();
  }
}

const deskEntries = [];
const phoneEntries = [];

for (const slug of targetSlugs) {
  const json = readInlineSkin(slug);
  if (wantDesktop) {
    const res = renderOne(slug, json, { label: 'desktop', w: 1024, h: 640, landscape: true, beside: true, insets: [0, 0, 0, 0] });
    if (res.warns) console.error(`WARN ${slug}-desktop: ${res.warns}`);
    if (wantSheet) deskEntries.push({ slug, img: res.img }); else res.img.delete();
  }
  if (wantPhone) {
    const res = renderOne(slug, json, { label: 'phone', w: 402, h: 874, landscape: false, beside: false, insets: [44, 24, 0, 0] });
    if (res.warns) console.error(`WARN ${slug}-phone: ${res.warns}`);
    if (wantSheet) phoneEntries.push({ slug, img: res.img }); else res.img.delete();
  }
}

if (wantSheet && deskEntries.length) {
  writeContactSheets(deskEntries, 'desktop', 512, 320, 3, 9);
  deskEntries.forEach(e => e.img.delete());
}
if (wantSheet && phoneEntries.length) {
  writeContactSheets(phoneEntries, 'phone', 201, 437, 5, 10);
  phoneEntries.forEach(e => e.img.delete());
}

mainCover.delete();
qCovers.forEach(c => c.delete());
console.log(`Rendered ${targetSlugs.length} skin(s) to ${outDir}`);
