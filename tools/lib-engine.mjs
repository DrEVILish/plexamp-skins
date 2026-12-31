import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

export const SITE = process.env.CALDERA_SKINS_SITE || 'https://caldera.homes/music/skins';

export const BUILTIN_FONTS = {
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

export function readSkin(where) {
  const dir = fs.statSync(where).isDirectory() ? where : path.dirname(where);
  const file = fs.statSync(where).isDirectory() ? path.join(dir, 'skin.json') : where;
  const skin = JSON.parse(fs.readFileSync(file, 'utf8'));
  const shaderFiles = {};
  const shaderDir = path.join(dir, 'shaders');
  if (fs.existsSync(shaderDir)) {
    const shaders = { ...(skin.shaders ?? {}) };
    for (const name of fs.readdirSync(shaderDir).sort()) {
      const m = /^([^/]+)\.sksl$/.exec(name);
      if (!m) continue;
      const src = fs.readFileSync(path.join(shaderDir, name), 'utf8');
      shaderFiles[m[1]] = src;
      if (shaders[m[1]] === undefined) shaders[m[1]] = src;
    }
    if (Object.keys(shaders).length) skin.shaders = shaders;
  }
  return { skin, shaderFiles, dir };
}

export function loadSkinFonts(SkinEngine, dir) {
  const fdir = path.join(dir, 'fonts');
  if (!fs.existsSync(fdir)) return;
  for (const fn of fs.readdirSync(fdir).sort()) {
    if (fn.endsWith('.ttf') || fn.endsWith('.otf')) {
      try {
        SkinEngine.setFont(`fonts/${fn}`, new Uint8Array(fs.readFileSync(path.join(fdir, fn))));
      } catch {}
    }
  }
}

function writeAtomic(dest, data) {
  const tmp = `${dest}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, data);
  fs.renameSync(tmp, dest);
}

async function fetchChecked(url) {
  const resp = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!resp.ok) throw new Error(`${url}: ${resp.status}`);
  return resp;
}

export async function loadEngine({ withIcons = true, withBuiltinFonts = false, onFetch = null } = {}) {
  const cache = path.join(process.env.XDG_CACHE_HOME || path.join(os.homedir(), '.cache'), 'caldera-skins-lint');
  fs.mkdirSync(cache, { recursive: true });
  const wasmGlue = path.join(cache, 'canvaskit.cjs');
  const wasmBin = path.join(cache, 'canvaskit.wasm');
  const iconsFile = path.join(cache, 'icons.json');
  const stamp = path.join(cache, 'REVISION');

  let revision = null;
  try {
    revision = (await (await fetchChecked(`${SITE}/engine/REVISION`)).text()).trim();
  } catch (e) {
    if (!fs.existsSync(wasmGlue) || !fs.existsSync(wasmBin)) throw e;
  }

  const have = fs.existsSync(stamp) ? fs.readFileSync(stamp, 'utf8').trim() : null;
  const stale = revision && revision !== have;
  if (stale || !fs.existsSync(wasmGlue) || !fs.existsSync(wasmBin)) {
    if (onFetch && revision) onFetch(revision.split('\n')[0]);
    for (const name of ['canvaskit.js', 'canvaskit.wasm']) {
      const bytes = Buffer.from(await (await fetchChecked(`${SITE}/engine/${name}`)).arrayBuffer());
      writeAtomic(path.join(cache, name === 'canvaskit.js' ? 'canvaskit.cjs' : name), bytes);
    }
    if (revision) writeAtomic(stamp, revision);
  }

  if (withIcons && (stale || !fs.existsSync(iconsFile))) {
    try {
      writeAtomic(iconsFile, await (await fetchChecked(`${SITE}/docs/icons.json`)).text());
    } catch (e) {
      if (!fs.existsSync(iconsFile)) throw e;
    }
  }

  const init = createRequire(import.meta.url)(wasmGlue);
  const kit = await init({ locateFile: name => path.join(cache, name), print: () => {}, printErr: () => {} });
  if (withIcons) kit.SkinEngine.setIconFont(fs.readFileSync(iconsFile, 'utf8'));

  if (withBuiltinFonts) {
    for (const [alias, rel] of Object.entries(BUILTIN_FONTS)) {
      const fpath = path.join(cache, `font_${alias}_${path.basename(rel)}`);
      if (!fs.existsSync(fpath)) {
        const bytes = Buffer.from(await (await fetchChecked(`${SITE}/engine/${rel}`)).arrayBuffer());
        writeAtomic(fpath, bytes);
      }
      const data = new Uint8Array(fs.readFileSync(fpath));
      kit.SkinEngine.setFont(alias, data);
      kit.SkinEngine.setFont(rel, data);
    }
  }

  return kit;
}
