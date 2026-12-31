# plexamp-skins

Custom Caldera Music and Plexamp skins inspired by [`ftl-themes`](https://github.com/DrEVILish/ftl-themes).

Every skin is authored in the Caldera skin language (engine level 37, verified on engine level 40) with external SkSL shaders under `skins/<slug>/shaders/`, full portrait / landscape / TV / beside-queue layouts, and Listen Together party & pool support.

## Skins

| Skin | Folder | Aesthetic | Bundled Fonts (SIL OFL) | Special Feature | Built-in Variant Settings |
|---|---|---|---|---|---|
| **LCARS** | [`skins/lcars/`](skins/lcars/) | Star Trek Okuda TNG frame (`#ff9900` flush thick→thin elliptical elbows, strict 3-size ramp, joined square/capped bars, candy-banded meter) | `Antonio` (Regular, Bold) | **`47-TEL` Subspace Telemetry** (real dual-channel `waveL`/`waveR` oscilloscope + 16-band peak-hold Okuda EQ + dominant-band lock) + tap-banner Alert Cycle | **Era Palette:** Classic TNG, Voyager, Picard (2399)<br>**Alert Status:** Normal, Red, Yellow, Blue, Gray, Black |
| **Windows XP** | [`skins/winxp/`](skins/winxp/) | Full-bleed seamless Luna chrome across player & queue, glossy pill-right italic `start` button (4-color flag), XP trackbar volume, white playlist | `Noto Sans` (Regular, SemiBold, Bold, Bold Italic) | **Luna Visualizations** (`Viz` toggle: real 16-band `spectrum[]` peak-hold energy bars + real `waveL`/`waveR` plasma oscilloscope) | **Luna Color Scheme:** Luna Blue, Olive Green, Silver, Royale Noir, Zune |
| **XMB** | [`skins/xmb/`](skins/xmb/) | PS3 / PSP Cross Media Bar over silk translucent wave ribbons, glass lift selection, OKLCH Dynamic Cover | `M PLUS 1p` (Light, Regular, Medium) | **PS3 Dynamic Wave Visualizer** (`Viz` toggle: real `waveL`/`waveR` + `spectrum[]` silk ribbons + `chroma[0..11]` harmonic bokeh) | **Wave Palette:** Original Blue, Midnight Obsidian, Crimson PSP, Emerald Wave, Dynamic Cover |
| **Windows 7** | [`skins/win7/`](skins/win7/) | Full-bleed WMP 12 Aero Now Playing: dark-glazed glass dock, sapphire Play orb, curved wings, framed Aero Play list | `Selawik` (Light, Regular, Semibold) | **WMP 12 Glass Stadium Capsule** + **Bars & Waves** (real 20-band `spectrum[]` peak-hold bars + dual stereo `waveL`/`waveR` ribbons) | **Aero Glass Color:** Sky, Frost, Twilight, Sea, Ruby, Slate |
| **Skyrim** | [`skins/skyrim/`](skins/skyrim/) | Smoke panels, silver AA knotwork corners, chevron bars, SkyUI arrow-tip queue | `Sofia Sans Condensed` (Regular, Medium, SemiBold) | **Compass Progress HUD** + **Animated 3D Constellation Visualizer** (3D-tilting 12-star `chroma[0..11]` constellation, traveling Magicka pulses, `spectrum[]`/`wave` Sovngarde aurora, beat meteors) | **Attribute Bar:** Level (Frost), Health (Red), Magicka (Blue), Stamina (Green) |
| **Weyland-Yutani** | [`skins/yutani/`](skins/yutani/) | Freighter steel ruler, bone-beige riveted plate, CRT readouts, danger-gated hazard lamp | `Michroma`, `Share Tech` (+ built-in `mono`) | **MU/TH/UR 6000 Acoustic Radar** (`TRK` polar 16-band `spectrum[]` wedge, real stereo-pan/centroid contact blips, CRT waveform) | **Terminal Variant:** Nostromo (Amber), MU/TH/UR 6000 (Green), Emergency (Red), Alien: Earth (Cyan) |
| **Windows 95** | [`skins/win95/`](skins/win95/) | Full-bleed zero-radius 3D bevel CD Player chrome (0px beveled trackbar volume, square TV art, no teal margin) | `W95FA`, `DSEG7 Classic` | **3-Mode CD Player LCD** (tap LCD: Stereo Peak / real 16-Band `spectrum[]` VGA Scope with peak dots / Enlarged Time) | **Color Scheme:** Windows Standard, Rainy Day, Desert, BSOD |
| **Winamp Classic** | [`skins/winamp/`](skins/winamp/) | Brushed indigo-grey ridged chassis, gold-lined titlebar, green LCD marquee, 1-based title-first black/green Playlist | `W95FA`, `DSEG7 Classic` (+ built-in `mono`) | **Real 16-Band Peak-Hold Spectrum & Green CRT Oscilloscope** (`spectrum[]`, `waveL`/`waveR`) inside LCD well | **Chassis Variant:** Classic 2.x Indigo, Modern Slate, Bento Dark, Amber Gold |
| **Cassette Futurism** | [`skins/cassette/`](skins/cassette/) | Continuous molded ABS deck, seamless triple racing stripes, chunky 3D keycaps, embossed Dymo labels | `DSEG7 Classic`, `Noto Sans` Bold (+ built-in `mono`) | **Live Animated Anti-Aliased Dual Spinning Cassette Reels** (radius-coupled physics) + real 16-band `spectrum[]` VFD bar | **Hardware Finish:** Warm Beige ABS, Technics Charcoal, TR-808 Ivory, Nostromo Olive |
| **Teenage Engineering** | [`skins/teenage/`](skins/teenage/) | Bead-blasted aluminum chassis, circular dish keycaps, jet-black `#131416` OLED display | `Lexend Exa` (Light, Regular) (+ built-in `mono`) | **4-Color Interactive Rotary `dial` Encoders** + Vector Tape OLED (with live 16-band micro-EQ & 4-track VU) & Real Synth Scope | **Body Edition:** OP-1 Field Aluminium, OP-Z Graphite, KO-II Slate |
| **Cyberpunk 2077** | [`skins/cyberpunk/`](skins/cyberpunk/) | Maroon/teal-black Night City HUD, 45° chamfered coral-red frames, cyan active/focus, yellow tags | `Rajdhani` (Medium, SemiBold, Bold) (+ built-in `mono`) | **`BREACH` Kiroshi HUD** (aspect-locked 3×5 bitmap hex matrix driven by real `spectrum[]` + dominant-band lock + 16-band cyberware EQ + beat RGB glitch) | **HUD Profile:** Night City Red, Edgerunner Yellow, Netrunner Cyan, Arasaka Black |
| **Vaporwave** | [`skins/vaporwave/`](skins/vaporwave/) | Deep midnight purple glass cards, magenta-to-cyan neon rims, chrome Play key, high-contrast sunset queue scrim | `Audiowide` (+ built-in `inter`/`mono`) | **Animated Outrun Sun & Real Sonic Horizon** (AA wireframe mountains breathing with mirrored `spectrum[]` + beat-pulsed perspective grid + `SUN` solo mode) | **Horizon Palette:** Outrun Sunset, Miami Vice, Tokyo Midnight, Laser Chrome |

## Compatibility & Requirements

- **Player:** Plexamp `5.1.0-beta.3+` desktop/mobile/TV (verified live on `5.1.0-beta.5` macOS) or Caldera Music (`caldera-skins >= 0.37.0`).
- **Engine level:** All 12 skins include synced `lyrics` views toggled by `lyricsOn` and `action: "lyrics"`, which require **engine level 37**, verified on **engine level 40** (`caldera-skins v0.40.0`).
- **Local tooling:** Node.js 18+ and Python 3.10+.
- **macOS `5.1.0-beta.5+` debug path note:** `/debug/skin/folder?path=...` and `/debug/skin/package?dest=...` only access paths inside Plexamp's configured `skinsFolder`.

## Documentation

- [`docs/skins.md`](docs/skins.md) — official Caldera skins format reference, ingested verbatim from `https://caldera.homes/music/skins/docs/skins.md`.

## Installing a Skin

- **From GitHub Releases (`.plexampskin`, recommended):** Download `<slug>.plexampskin` from the latest GitHub Release and open it via **Skin › Your Skins › Open Skin…** (Files app on iOS/Android, or file picker on desktop). The app copies it into its documents folder; opening a skin with the same `name` replaces the existing copy.
- **Standalone `.json` caveat:** Do **not** open a raw `skins/<slug>/skin.json` directly via **Open Skin…** — external `shaders/*.sksl` files will not load. Use either `<slug>.plexampskin` or the shader-inlined `dist/<slug>.json` built by `tools/package.py`.
- **Live authoring on desktop (`Skins Folder…`):** Open **Skin › Skins Folder…** and select `skins/`. Each immediate subfolder containing `skin.json` appears in the menu and reloads within a second of saving. **Strict rule:** the path **cannot** contain a hidden folder (desktop file access does not reach paths starting with `.`).
- **Live testing via Debug File Server (Plexamp `5.0.2+` beta):** Enable **Settings › Debugging › Debug File Server** (auto-disables after 1 hour; companion port `32500`).
  - **Desktop local folder:** `http://localhost:32500/debug/skin/folder?path=<abs-path>`, or serve the folder (`python3 -m http.server 8000`) and call `/debug/skin/watch?url=http://<host>:8000/skin.json`.
  - **Release Android (refuses plain HTTP fetch):** Push the shader-inlined file directly (not persisted across restart):
    ```sh
    curl -T dist/<slug>.json http://<device>:32500/debug/skin/push
    ```
  - **Inspection routes:** `/debug/skin/state`, `/debug/skin/redraws?seconds=2`, `/debug/skin/screenshot`, `/debug/skin/tv?on=1`, `/debug/window/size?width=402&height=874`.

## Strict Caldera / Plexamp Rules

- **`skin.json`:** Must set `"format": 0`, have a unique `"name"` (Plexamp keys installed skins and listener settings by `name`), and use the Level 15+ SkSL `program` skin language. Legacy `"frame"` statements are rejected on publish with `422 frame_statements` (convert via `POST https://caldera.homes/music/skins/api/convert`).
- **`.plexampskin` archive layout:** Must be a DEFLATE zip with **`skin.json` directly at the zip root** (never wrapped inside a `<slug>/` folder), POSIX `/` paths, and no hidden or OS-junk entries (`.DS_Store`, `__MACOSX`). Allowed subdirectories:
  - `shaders/*.sksl` (an inline shader in `skin.json` wins over a file)
  - `pictures/*.{png,jpg,webp}`
  - `sounds/*.wav` (16-bit PCM, mono, 44.1 or 48 kHz)
  - `fonts/*.{ttf,otf}` (`<= 1 MB` each, shareable license such as SIL OFL; oversize or invalid fonts fall back to Inter)
  - `preview.png` (optional thumbnail; not read by the engine and ignored by Caldera Skins upload — choose the site's sample cover with `"preview": { "cover": "sunburst|night|mono|busy|type|pale" }`)
- **Static icon names:** `icon` requires a static literal glyph name from `icons.json` (not an `"=..."` expression). To switch icons dynamically, toggle two `icon` nodes with `when` or `opacity`.
- **Layout & audit rules:** Include an `"action": "menu"` button (unless using the `buttons` widget), `"bleed": true` on full-bleed backdrops, `"safe"` insets, landscape support, TV layout (`when: "!tv"` on volume, close, cast, speakers, and queue controls, plus visible focus/hover), beside-queue layout, and Listen Together party & pool views.
- **What each tool checks:** `tools/skin-lint.mjs` runs the Caldera Skins site's exact CanvasKit WASM engine (compile, minimum engine level, and audit), but does not load the icon font. `tools/lint-all.mjs` additionally loads `icons.json` via `SkinEngine.setIconFont()` to validate icon names the way Plexamp does. Asset and package rules are checked by the site's upload page and enforced locally by `tools/package.py` (which also rejects `"=..."` expressions in `icon` and `with.glyph`).

## Building & Validating Locally

- **Lint one skin:**
  ```sh
  node tools/skin-lint.mjs skins/<slug>
  ```
- **Lint all skins and non-default variants (strict — fails on errors or warnings):**
  ```sh
  node tools/lint-all.mjs --strict --notes
  ```
- **Validate and package `dist/<slug>.json` and `dist/<slug>.plexampskin`:**
  ```sh
  python3 tools/package.py
  ```
  (You can also export directly from Plexamp with **Package Skin…** or `/debug/skin/package?dest=<path.plexampskin>`.)
- **Lint every packaged shader-inlined `.json`:**
  ```sh
  for f in dist/*.json; do node tools/skin-lint.mjs "$f" || exit 1; done
  ```

## Deploying & Publishing

- **GitHub Release (`.plexampskin` assets):**
  ```sh
  node tools/lint-all.mjs --strict --notes
  python3 tools/package.py
  git tag -a vX.Y.Z -m "vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z dist/*.plexampskin --title "vX.Y.Z" --notes "..."
  ```
- **Caldera Skins web upload (`https://caldera.homes/music/skins/upload`):** Upload `<slug>.plexampskin`. The site compiles it with the engine, validates bundled assets, records the minimum engine level, and renders its own preview images. It keeps the last 5 versions; older clients automatically receive the newest version matching their engine level via `/feed/<slug>.json?level=N`.
- **Caldera Skins API:** Create a token at `https://caldera.homes/music/skins/settings#tokens`, then upload with a unique `Idempotency-Key` (never reuse a key for a different upload):
  ```sh
  curl -H "Authorization: Bearer $TOKEN" \
       -H "Idempotency-Key: $(uuidgen)" \
       -F bundle=@dist/<slug>.plexampskin \
       -F license="CC-BY-4.0" \
       -F notes="Release notes" \
       https://caldera.homes/music/skins/api/skins
  ```
  For updates, add `-F skin=<slug>` and `-F expected_version=<n>`. Keep the `"published"` object inside downloaded bundles intact (`published.feed` drives app auto-updates; `published.skin` links updates and remixes).
