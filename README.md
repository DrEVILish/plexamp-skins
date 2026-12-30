# plexamp-skins

Custom Caldera Music and Plexamp skins inspired by [`ftl-themes`](https://github.com/DrEVILish/ftl-themes).

Every skin is authored in the Caldera skin language (engine level 37, verified on engine level 40) with external SkSL shaders under `skins/<slug>/shaders/`, full portrait / landscape / TV / beside-queue layouts, and Listen Together party & pool support.

## Skins

| Skin | Folder | Aesthetic | Built-in Variant Settings |
|---|---|---|---|
| **LCARS** | [`skins/lcars/`](skins/lcars/) | Star Trek Okuda design aligned with [`adejong5/lcars-spec`](https://github.com/adejong5/lcars-spec): circular elbows, half-circle caps, two gaps (4/12pt), dynamic WCAG contrast, alert banner | **Era Palette:** Classic TNG (`tng-2369`), Voyager, Picard (2399)<br>**Alert Status:** Normal, Red Alert, Yellow Alert, Blue Alert, Gray Alert, Black Alert |
| **Windows XP** | [`skins/winxp/`](skins/winxp/) | Luna gloss window chrome, tan workspace, green Start/GO | **Luna Color Scheme:** Luna Blue, Olive Green, Silver, Royale Noir, Zune |
| **XMB** | [`skins/xmb/`](skins/xmb/) | PS3 / PSP Cross Media Bar over deep translucent glass wave | **Wave Palette:** Original Blue, Midnight Obsidian, Crimson PSP, Emerald Wave, Dynamic Cover |
| **Windows 7** | [`skins/win7/`](skins/win7/) | Aero frosted glass frame over opaque white Explorer pane | **Aero Glass Color:** Sky, Frost, Twilight, Sea, Ruby, Slate |
| **Skyrim** | [`skins/skyrim/`](skins/skyrim/) | Smoke panels, silver knotwork corners, chevron bars, SkyUI queue | **Attribute Bar:** Level (Frost), Health (Red), Magicka (Blue), Stamina (Green) |
| **Weyland-Yutani** | [`skins/yutani/`](skins/yutani/) | Freighter steel, bone-beige header plate, CRT readouts, hazard lamp | **Terminal Variant:** Nostromo (Amber), MU/TH/UR 6000 (Green), Emergency (Red), Alien: Earth (Cyan) |
| **Windows 95** | [`skins/win95/`](skins/win95/) | Zero-radius pixel-snapped 3D bevels, navy title bar, teal desktop | **Desktop Scheme:** Windows Standard, Rainy Day, Desert, BSOD |

## Documentation

- [`docs/skins.md`](docs/skins.md) — official Caldera skins format reference, ingested verbatim from `https://caldera.homes/music/skins/docs/skins.md`.

## Trying a Skin

- **Live authoring (desktop):** In Plexamp / Caldera Music, open **Skin › Skins Folder…** and select `skins/`. Edits reload within a second.
- **Single-file install:** Open a packaged `dist/<slug>.json` or `dist/<slug>.plexampskin` with **Skin › Your Skins › Open Skin…**.

## Tooling

- **Lint one skin:**
  ```sh
  node tools/skin-lint.mjs skins/lcars
  ```
- **Lint all skins (strict — fails on errors or warnings):**
  ```sh
  node tools/lint-all.mjs --strict
  ```
- **Package standalone `.json` and `.plexampskin` bundles into `dist/`:**
  ```sh
  python3 tools/package.py
  ```
