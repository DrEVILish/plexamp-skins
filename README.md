# plexamp-skins

Custom Caldera Music and Plexamp skins inspired by [`ftl-themes`](https://github.com/DrEVILish/ftl-themes).

Every skin is authored in the Caldera skin language (engine level 37, verified on engine level 40) with external SkSL shaders under `skins/<slug>/shaders/`, bundled static fonts, real sonic audio visualizers (`spectrum[]`, `peaks[]`, `waveL`/`waveR`, `chroma[]`, `levelL`/`levelR`), full portrait / landscape / TV / beside-queue layouts, and Listen Together party & pool support.

All **47 skins** cover **93 / 93** themes from `ftl-themes` plus 5 iconic hardware, retro OS & UI classics (all grouped with sub-theme variant selectors and non-intrusive **Easter Egg** settings).

## Skins

### Core 12 Collection (`v1.0` – `v1.2`)

| Skin | Folder | Aesthetic | Bundled Fonts (SIL OFL) | Special Feature | Built-in Variant Settings |
|---|---|---|---|---|---|
| **LCARS** | [`skins/lcars/`](skins/lcars/) | Star Trek Okuda TNG console (`#ff9900` flush thick→thin elliptical elbows with **transport controls structurally embedded directly in the bottom Okuda sweep**, clickable Okuda metadata links, Starfleet chirp audio) | `Antonio` (Regular, Bold) | **`47-TEL` Subspace Telemetry** (real dual-channel `waveL`/`waveR` oscilloscope + 16-band peak-hold Okuda EQ + dominant-band lock) + tap-banner Alert Cycle | **Era Palette:** Classic TNG, Voyager, Picard (2399)<br>**Alert Status:** Normal, Red, Yellow, Blue, Gray, Black |
| **Windows XP** | [`skins/winxp/`](skins/winxp/) | Full-bleed seamless Luna chrome across player & queue, **desktop "My Music" Explorer Window** (Address bar + blue gradient Left Task Pane with `Music Tasks` & `Details` accordions), glossy pill-right italic `start` button, Explorer click audio | `Noto Sans` (Regular, SemiBold, Bold, Bold Italic) | **Luna Visualizations** (`Viz` toggle: real 16-band `spectrum[]` peak-hold energy bars + real `waveL`/`waveR` plasma oscilloscope) | **Luna Color Scheme:** Luna Blue, Olive Green, Silver, Royale Noir, Zune |
| **XMB** | [`skins/xmb/`](skins/xmb/) | PS3 / PSP Cross Media Bar over silk translucent wave ribbons, glass lift selection, OKLCH Dynamic Cover | `M PLUS 1p` (Light, Regular, Medium) | **PS3 Dynamic Wave Visualizer** (`Viz` toggle: real `waveL`/`waveR` + `spectrum[]` silk ribbons + `chroma[0..11]` harmonic bokeh) | **Wave Palette:** Original Blue, Midnight Obsidian, Crimson PSP, Emerald Wave, Dynamic Cover |
| **Windows 7** | [`skins/win7/`](skins/win7/) | Full-bleed WMP 12 Aero Now Playing: dark-glazed glass dock, sapphire Play orb, curved wings, framed Aero Play list | `Selawik` (Regular, Semibold) | **WMP 12 Glass Stadium Capsule** + **Bars & Waves** (real 20-band `spectrum[]` peak-hold bars + dual stereo `waveL`/`waveR` ribbons) | **Aero Glass Color:** Sky, Frost, Twilight, Sea, Ruby, Slate |
| **Skyrim** | [`skins/skyrim/`](skins/skyrim/) | **Full-bleed open-world HUD**: atmospheric cover/artist-fog backdrop (`backdropArt`), **42 drifting Nordic snow / ash particles**, pinned top-center Compass bar, knotwork cover & SkyUI arrow-tip queue, stone click audio | `Sofia Sans Condensed` (Regular, Medium, SemiBold) | **Compass Progress HUD** + **Full-Bleed Animated 3D Constellation Visualizer** (3D-tilting 12-star `chroma[0..11]` constellation, Magicka pulses, `spectrum[]`/`wave` Sovngarde aurora, beat meteors) | **Attribute Bar:** Level (Frost), Health (Red), Magicka (Blue), Stamina (Green)<br>**Backdrop Art:** Album Cover Fog, Artist Portrait Fog, Nordic Mist Only |
| **Weyland-Yutani** | [`skins/yutani/`](skins/yutani/) | Freighter steel ruler, bone-beige riveted plate, CRT readouts, danger-gated hazard lamp | `Michroma`, `Share Tech` (+ built-in `mono`) | **MU/TH/UR 6000 Acoustic Radar** (`TRK` polar 16-band `spectrum[]` wedge, real stereo-pan/centroid contact blips, CRT waveform) | **Terminal Variant:** Nostromo (Amber), MU/TH/UR 6000 (Green), Emergency (Red), Alien: Earth (Cyan) |
| **Windows 95** | [`skins/win95/`](skins/win95/) | Full-bleed zero-radius 3D bevel CD Player chrome (0px beveled trackbar volume, square TV art, no teal margin) | `W95FA`, `DSEG7 Classic` | **3-Mode CD Player LCD** (tap LCD: Stereo Peak / real 16-Band `spectrum[]` VGA Scope with peak dots / Enlarged Time) | **Color Scheme:** Windows Standard, Rainy Day, Desert, BSOD |
| **Winamp Classic** | [`skins/winamp/`](skins/winamp/) | Brushed indigo-grey ridged chassis, gold-lined titlebar, green LCD marquee, 1-based title-first black/green Playlist | `W95FA`, `DSEG7 Classic` (+ built-in `mono`) | **Real 16-Band Peak-Hold Spectrum & Green CRT Oscilloscope** (`spectrum[]`, `waveL`/`waveR`) inside LCD well | **Chassis Variant:** Classic 2.x Indigo, Modern Slate, Bento Dark, Amber Gold |
| **Cassette Futurism** | [`skins/cassette/`](skins/cassette/) | Continuous molded ABS deck, seamless triple racing stripes, chunky 3D keycaps, embossed Dymo labels | `DSEG7 Classic`, `Noto Sans` Bold (+ built-in `mono`) | **Live Animated Anti-Aliased Dual Spinning Cassette Reels** (radius-coupled physics) + real 16-band `spectrum[]` VFD bar | **Hardware Finish:** Warm Beige ABS, Technics Charcoal, TR-808 Ivory, Nostromo Olive |
| **Teenage Engineering** | [`skins/teenage/`](skins/teenage/) | Bead-blasted aluminum chassis, circular dish keycaps, jet-black `#131416` OLED display | `Lexend Exa` (Light, Regular) (+ built-in `mono`) | **4-Color Interactive Rotary `dial` Encoders** + Vector Tape OLED (with live 16-band micro-EQ & 4-track VU) & Real Synth Scope | **Body Edition:** OP-1 Field Aluminium, OP-Z Graphite, KO-II Slate |
| **Cyberpunk 2077** | [`skins/cyberpunk/`](skins/cyberpunk/) | Maroon/teal-black Night City HUD, 45° chamfered coral-red frames, cyan active/focus, yellow tags | `Rajdhani` (Medium, SemiBold, Bold) (+ built-in `mono`) | **`BREACH` Kiroshi HUD** (aspect-locked 3×5 bitmap hex matrix driven by real `spectrum[]` + dominant-band lock + 16-band cyberware EQ + beat RGB glitch) | **HUD Profile:** Night City Red, Edgerunner Yellow, Netrunner Cyan, Arasaka Black |
| **Vaporwave** | [`skins/vaporwave/`](skins/vaporwave/) | Deep midnight purple glass cards, magenta-to-cyan neon rims, chrome Play key, high-contrast sunset queue scrim | `Audiowide` (+ built-in `inter`/`mono`) | **Animated Outrun Sun & Real Sonic Horizon** (AA wireframe mountains breathing with mirrored `spectrum[]` + beat-pulsed perspective grid + `SUN` solo mode) | **Horizon Palette:** Outrun Sunset, Miami Vice, Tokyo Midnight, Laser Chrome |

### Handhelds, Broadcast & Retro CRT (`v2.0`)

| Skin | Folder | Layout & Aesthetic | Bundled Fonts | Sonic Visualizer & Easter Egg Setting | Sub-Themes (`ftl-themes` Covered) |
|---|---|---|---|---|---|
| **iPod Classic** | [`skins/ipod/`](skins/ipod/) | Brushed/gloss iPod faceplate, recessed LCD screen, circular Click Wheel `dial` ring | `Noto Sans` | 16-band LCD EQ; **Easter Egg:** `Brick Mini-Game LCD` (sonic breakout) | Classic Silver, Classic Black, U2 Special Edition (`ipod-classic`) |
| **Game Boy** | [`skins/gameboy/`](skins/gameboy/) | Grooved DMG-01 handheld, **live 4-shade Bayer pixel-dithered LCD cover shader**, BATTERY LED, Cross D-Pad, tactile click audio, A/B & tilted SELECT/START, speaker louvers | `Silkscreen` (Regular, Bold) | 16-band pixel EQ + 2D chiptune scope; **Easter Egg:** `Falling Blocks LCD` + `Full-Color Cover Art` toggle | DMG-01 Classic, Game Boy Pocket, Game Boy Light (EL Cyan) (`gameboy`) |
| **Nokia 3310** | [`skins/nokia/`](skins/nokia/) | Sculpted candy-bar faceplate, `#84a94c` green pixel LCD, Navi bar, working 3×4 numeric keypad | `Silkscreen`, `Jersey 15` | Live stereo signal bars + 12-band pixel EQ; **Easter Egg:** `Snake II Sonic Mode` | Classic Dark Navy, Arctic Silver, Xpress-On Red, Xpress-On Yellow (`nokia-3310`) |
| **MS-DOS** | [`skins/msdos/`](skins/msdos/) | Edge-to-edge 80×25 VGA CRT terminal, double-line box frames, Norton F-key bar | `VT323`, `Share Tech Mono` | 16-band VGA block EQ + 2D CRT wave; **Easter Egg:** `DEFRAG.EXE Sector Map` | DOS Prompt, Norton TUI, Amber Monochrome, Green Hercules (`msdos`) |
| **Teletext** | [`skins/teletext/`](skins/teletext/) | 40-column CEEFAX `P100` broadcast page, **live 2×3 SAA5050 8-color mosaic cover shader**, double-height header, clickable metadata links, remote click audio, 4-color Fastext bar | `Bedstead` (SAA5050) | 2×3 SAA5050 mosaic 16-band spectrum; **Easter Egg:** `Page 888 Subtitles Mode` + `Unprocessed Cover Art` toggle | BBC CEEFAX, NOS Teletekst (CRT), ITV Oracle, ARD Text (`teletext`) |
| **Departures** | [`skins/departures/`](skins/departures/) | Architectural Solari split-flap / Hanover flip-dot departure board & gate timetable | `Barlow Condensed`, `Share Tech Mono` | 16-band mechanical flap / flip-dot meter; **Easter Egg:** `Gate Status Lamps` | Solari Split-Flap, Hanover Flip-Dot, Heathrow Blue, Grand Central Brass (`departures`) |
| **Motorsport Telemetry** | [`skins/motorsport/`](skins/motorsport/) | Carbon-fiber F1 steering HUD, top 15-LED RPM shift-light bar, 3-sector seek, Timing Tower queue | `Titillium Web`, `Barlow Condensed`, `Share Tech Mono` | Dual 2D throttle/steering traces + 16-band tire EQ; **Easter Egg:** `DRS & Box Box Pit Calls` | F1 Pit Wall, Scuderia Rosso, Silver Arrows, Papaya Racing, Le Mans Night (`motorsport-telemetry`) |
| **Oscilloscope** | [`skins/oscilloscope/`](skins/oscilloscope/) | Tektronix anodized bench instrument, 10×8 etched CRT graticule, rotary aluminum `dial` | `Share Tech Mono`, `Space Mono` | Dual-beam 2D scope, 32-band FFT, X-Y vectorscope; **Easter Egg:** `Default to X-Y Stereo Vectorscope` | Tektronix P31 Green, HP P3 Amber, P7 Dual-Beam Blue, Lab Monochrome (`oscilloscope`) |

### Apple, Linux & Windows Shells (`v2.0`)

| Skin | Folder | Layout & Aesthetic | Bundled Fonts | Sonic Visualizer & Easter Egg Setting | Sub-Themes (`ftl-themes` Covered) |
|---|---|---|---|---|---|
| **Aqua & iMac G3** | [`skins/aqua/`](skins/aqua/) | Classic Mac OS X pinstripes & candy polycarbonate, traffic lights, gel pills, iTunes LCD | `Noto Sans` | iTunes LCD 16-band EQ + Jelly Visualizer; **Easter Egg:** `Liquid Gel Beat Shimmer` | Aqua Blue, Aqua Graphite, iMac G3 Bondi / Blueberry / Grape / Tangerine (`aqua`, `imac-g3`) |
| **iOS Evolution** | [`skins/ios/`](skins/ios/) | Era-adaptive linen/steel skeuomorphic, clean Flat, and refractive Liquid Glass capsules | `Noto Sans` | 20-band ambient spectrum + 2D stereo ribbons; **Easter Egg:** `Dynamic Stereo Sheen` | iOS 6 Skeuomorphic, iOS Flat Light/Dark, Liquid Glass Light/Dark (`ios-skeuomorphic`, `ios-flat`, `liquid-glass`) |
| **WMP 11 & Live** | [`skins/wmp11/`](skins/wmp11/) | Glossy Vista black-glass capsule, electric blue Play orb, seamless Aero ribbon | `Selawik` | WMP 11 Alchemy/Battery 20-band EQ + 2D wave; **Easter Egg:** `Messenger Nudge Pulse` | WMP 11 Obsidian, WMP 11 Sapphire, Windows Live Light/Dark (`wmp11`, `windows-live`) |
| **Stereo Deck** | [`skins/stereo/`](skins/stereo/) | Brushed hi-fi rack aluminum faceplate, dual damped analog needle VU meters, knurled volume `dial` | `Barlow Condensed`, `DSEG7 Classic` | Analog L/R VU + spinning vinyl / 16-band VFD + 2D scope; **Easter Egg:** `Warm Vacuum Tube Glow` | Studio Black, Silverline 1978, Mixtape Deck, CD Player, Vinyl Turntable (`stereo-deck`) |
| **Xbox & XBMC** | [`skins/xbox/`](skins/xbox/) | Curved media-center dashboard blades & glowing 4-quadrant Ring-of-Light Play orb | `Chakra Petch`, `Share Tech Mono` | XBMC MilkDrop/Plasma EQ + 2D stereo wave; **Easter Egg:** `Red Ring of Clipping` | Original Xbox, XBMC Project Mayhem, Xbox 360 Blades (`xbox`, `xbmc`) |
| **Adwaita & Fluent** | [`skins/adwaita/`](skins/adwaita/) | Modern GNOME GTK4 HeaderBar & Windows 11 Mica rounded-card HIG player | `Noto Sans` | Minimal sonic EQ ribbon + 2D stereo wave; **Easter Egg:** `Dynamic Cover Mica Harmonics` | Adwaita Dark/Light, Windows 11 Fluent Dark/Light (`adwaita`, `fluent`) |

### Iconic Sci-Fi Worlds (`v2.0`)

| Skin | Folder | Layout & Aesthetic | Bundled Fonts | Sonic Visualizer & Easter Egg Setting | Sub-Themes (`ftl-themes` Covered) |
|---|---|---|---|---|---|
| **The Matrix** | [`skins/matrix/`](skins/matrix/) | Hard-corner CRT phosphor terminal, bracketed keys, falling digital rain stage | `Share Tech Mono`, `VT323` | 32-band sonic digital rain + 2D phosphor wave; **Easter Egg:** `Red Pill Overdrive / Blue Pill Construct` | Matrix Green, Nebuchadnezzar Cyan, Zion Amber, Sentinel Red (`matrix`) |
| **TRON: Legacy** | [`skins/tron/`](skins/tron/) | Obsidian perspective Grid backdrop, chamfered neon glass, circular Identity Disc | `Michroma`, `Chakra Petch` | 24-band polar Identity Disc + 12-pitch chroma ring; **Easter Egg:** `Light-Cycle De-Rez Pulse` | Legacy Cyan, CLU Amber, Rinzler Red, Flynn Iso White (`tron`) |
| **Pip-Boy 3000** | [`skins/pipboy/`](skins/pipboy/) | Curved monochrome RobCo CRT, `STAT / DATA / RADIO` tabs, `HP / CND / AP` footer | `Share Tech Mono`, `Barlow Condensed` | Dual 2D radio signal scope + 16-band scanner; **Easter Egg:** `Geiger RADS Peak Meter` | Vault-Tec Green, Mojave Amber, Pip-Boy White, Quantum Blue (`pipboy`) |
| **NERV MAGI** | [`skins/nerv/`](skins/nerv/) | Evangelion honeycomb HUD, hazard tape, 3-node `MELCHIOR / BALTHASAR / CASPER` consensus bar | `Barlow Condensed`, `Share Tech Mono` | Octagonal AT-Field spectrum + 2D Sync-Ratio scope; **Easter Egg:** `400% Sync Ratio Berserk Alert` | MAGI Amber, EVA-01 Berserk, Pattern Blue, Ayanami Ice (`nerv`) |
| **Aperture Science** | [`skins/aperture/`](skins/aperture/) | Ceramic test-chamber tile wall, illuminated Chamber Sign, Blue-to-Orange portal bars | `Archivo`, `Noto Sans` | Dual Blue/Orange portal rings + Hard-Light 2D wave; **Easter Egg:** `Companion Cube & Cake Protocol` | Test Chamber Clean, Dual Portal Slate, 1970s Cave Johnson, GLaDOS Dark Core (`aperture`) |
| **Death Star Tactical** | [`skins/deathstar/`](skins/deathstar/) | Gloss obsidian Imperial overbridge, backlit diorama console keys, polar radar | `Chakra Petch`, `Share Tech Mono` | Polar tactical radar + superlaser EQ + 2D scope; **Easter Egg:** `1977 Vector Trench Run` | Imperial Overbridge, Trench Vector Gold, Yavin Rebel Blue, TIE Cockpit Green (`death-star`) |
| **Silo & Westworld** | [`skins/silo/`](skins/silo/) | Bunker archive terminal / Delos surgical cognitive diagnostic tablet | `Share Tech`, `Noto Sans` | 12-pitch cognitive loop + 16-band polar EQ + 2D EEG; **Easter Egg:** `The Center of the Maze` | Silo Green Terminal, Silo Legacy Amber, Westworld Delos Glass, Cradle Red (`silo`, `westworld`) |
| **Prometheus** | [`skins/prometheus/`](skins/prometheus/) | Radial holographic star-map bridge console with optical frame brackets | `Michroma`, `Titillium Web` | Orbital star-map + 16-band holo EQ + 2D stereo wave; **Easter Egg:** `Holographic Planetary Orrery` | Prometheus Holo-Blue / EVA Suit, Blue Future Clean / HUD, Cyber-Goth UV Neon (`prometheus`, `blue-future`, `cyber-goth`) |
| **Steampunk** | [`skins/steampunk/`](skins/steampunk/) | Riveted brass clockwork / Tracy Island control desk with sight-glass bars | `IM Fell English SC`, `Barlow Condensed`, `Noto Sans` | Meshing brass clockwork gears + pressure gauge + pipe EQ; **Easter Egg:** `High-Pressure Steam Relief` | Victorian Brass, Copper Foundry, International Rescue IR-1, Thunderbird 2 Heavy (`steampunk`, `international-rescue`) |

### Finance, Studio, Toys, Design Systems & Superheroes (`v2.0`)

| Skin | Folder | Layout & Aesthetic | Bundled Fonts | Sonic Visualizer & Easter Egg Setting | Sub-Themes (`ftl-themes` Covered) |
|---|---|---|---|---|---|
| **Alienware AlienFX** | [`skins/alienware/`](skins/alienware/) | Faceted gaming-rig armor with stereo-backlit diagonal AlienFX vents & chevron bars | `Chakra Petch`, `Michroma` | 20-band slanted vent EQ + 2D cyber-wave; **Easter Egg:** `AlienFX Chroma Spectrum Breathing` | Classic Green, Darkstar, Invader, ALX Amber, AlienMorph, Area-51, Aurora Dark/Light (`alienware`) |
| **Bloomberg Terminal** | [`skins/bloomberg/`](skins/bloomberg/) | Zero-radius Wall Street `<GO>` trading desk, ticker bar, Order Book queue | `Share Tech Mono`, `Barlow Condensed` | 16-candle real-time OHLC financial chart + 2D EMA curves; **Easter Egg:** `Live Audio Index Ticker %` | Classic Amber, Phosphor Terminal, Equities Cyan (`bloomberg`) |
| **Pro Audio Console** | [`skins/proaudio/`](skins/proaudio/) | Mixing desk with top IEC PPM bridge, motorized studio faders, Cue Sheet queue | `Barlow Condensed`, `Share Tech Mono` | 32-band RTA spectrum + 45° X-Y stereo phase goniometer; **Easter Egg:** `Default to Stereo Phase Goniometer` | ProSeries Studio, Cue Lab Broadcast, SSL 4000 Slate, Neve Classic Blue (`proseries`, `cue-lab`) |
| **Toy Box** | [`skins/toybox/`](skins/toybox/) | Brand-adaptive 3D molded LEGO studs, Barbie glossy pink jewels, Hot Wheels track boosters | `Archivo`, `Noto Sans` | Stacking 3D brick towers / sparkle pop wave / flame EQ; **Easter Egg:** `Rainbow Studs / Sparkle / Nitro` | LEGO Classic, Barbie Malibu, Hot Wheels Track (`lego-classic`, `barbie`, `hot-wheels`) |
| **Design Studio** | [`skins/design/`](skins/design/) | Adaptive canvas across editorial paper, Bauhaus neobrutalism, billiard wool felt, psychedelic poster | `IM Fell English SC`, `Archivo`, `Noto Sans`, `Space Mono` | 20-band typographic analyzer + 2D stereo ink ribbon; **Easter Egg:** `Swiss Print Registration Marks` | 20 sub-themes: Catppuccin (×4), Neobrutalism (×3), Editorial (×5), Material You, Minimal (×2), Tokie, Baize (×2), Haight (×2) |
| **Marvel HUD** | [`skins/marvel/`](skins/marvel/) | Circular J.A.R.V.I.S. / Arc Reactor & Cerebro polar HUD with dynamic hero callsigns | `Chakra Petch`, `Titillium Web`, `Share Tech Mono` | 12-segment chroma Arc Reactor + 24-band polar EQ + 2D wave; **Easter Egg:** `400% Power Overdrive` | 30 hero sub-themes covering all 21 Marvel `ftl-themes` + Stealth, Banner, Symbiote & 5 X-Men variants |
| **DC Watchtower HUD** | [`skins/dc/`](skins/dc/) | Angular faceted stealth-wing Batcomputer & Justice League Watchtower console | `Barlow Condensed`, `Archivo`, `Share Tech Mono` | Symmetrical winged 16-band sonar EQ + 2D echo waveform; **Easter Egg:** `Gotham Bat-Signal Beacon` | 14 hero sub-themes covering all 12 DC `ftl-themes` + Batman Beyond & Fortress of Solitude |

### Iconic Hardware, Retro OS & UI Classics (`v2.2` – `v2.3`)

| Skin | Folder | Layout & Aesthetic | Bundled Fonts (Zero-RFN SIL OFL) | Sonic Visualizer & Easter Egg Setting | Sub-Theme Variants |
|---|---|---|---|---|---|
| **Amiga Workbench** | [`skins/amiga/`](skins/amiga/) | Commodore Amiga 12-bit Workbench **2-pane `DF0:COVER.IFF` + ProTracker drawer**, **live 12-bit OCS Bayer + PAL scanline cover shader**, vertical right-edge proportional hatched scrollbar, Guru glyph jitter, micro-switch click audio | `Silkscreen`, `Space Mono` | ProTracker 4-channel Paula scope + 16-band MOD spectrum; **Easter Egg:** `Boing Ball 3D Demo` + `Raw Cover Art` toggle | Workbench 1.3, Workbench 2.04, ProTracker 2.3D, Guru Meditation |
| **Macintosh 1984** | [`skins/macintosh/`](skins/macintosh/) | Susan Kare 1-bit monochrome desktop: **two floating pinstripe windows (`CD Remote` + `Sound` Desk Accessory)** over 50% checkerboard, **live 1-bit Bayer MacPaint cover shader**, native `chicago` Menu Bar & double-bordered Play button, crisp click audio | `W95FA`, `Silkscreen` (+ built-in `chicago`) | 4×4 Bayer ordered-dither SoundEdit 1-bit waveform & 16-band spectrum; **Easter Egg:** `Happy Mac & SoundEdit Mode` + `Color Cover Art` toggle | 1984 Macintosh 128K, Classic P4 Phosphor, Macintosh Portable, System 7 Platinum |
| **TR-808 Rhythm Composer** | [`skins/roland/`](skins/roland/) | **Authentic 1980 drum-machine hardware console**: compact left cover cartridge + `MEASURE` plate beside **4 live vertical `BD / SD / LT / CH` voice channels** (fluted rotary pots & meters), tall 16-step TR-REC sequencer, left `START/STOP` paddle, right rotary `LEVEL` `dial`, mechanical switch thock audio | `Barlow Condensed`, `Space Mono` | 4-voice drum channel console + 2D analog oscilloscope + 16-band spectrum; **Easter Egg:** `303 Acid Squelch Mode` (acid-yellow step sweep & resonance trace) | TR-808 (1980), TR-909 (1983), TB-303 Bass Line (1981), SP-1200 Sampler (1987) |
| **Phantom HUD** | [`skins/persona/`](skins/persona/) | **Asymmetric Persona 5 comic spread**: tilted **Ben-Day halftone cover shader**, **per-glyph ransom-note `glyphs` headlines**, staggered jagged starburst Play key, hazard-striped chevron bars, punchy comic snap audio | `Archivo`, `Antonio`, `Noto Sans` | Phantom Starburst 16-spike comic sonic stage + 2D ink-outlined waveform + beat speed-lines; **Easter Egg:** `Calling Card Mode` + `Clean Cover Art` toggle | Phantom Red (P5), Velvet Room, Midnight Channel (P4), Dark Hour (P3 Reload) |
| **Braun Atelier** | [`skins/braun/`](skins/braun/) | Dieter Rams **SK 4 horizontal diptych / T 3 pocket radio** split: walnut side trim, permanent **live perforated speaker dot-grid**, analog Vernier MHz seekbar with **`seekprint[]` dynamic loudness hairline**, **dual knurled rotary `dial` controls (`TUNING` seek + `LEVEL` volume)**, muted mechanical click audio | `Noto Sans`, `Space Mono` | 16×12 perforated speaker dot-grid acoustic field + stereo vector scope; **Easter Egg:** `Good Design Vernier Edition` (`FS 1 // LESS, BUT BETTER` + Vernier caliper ticks) | SK 4 Alabaster (1956), Atelier Black (1982), T 3 Warm Sand (1958), ET 66 Calculator (1987) |

## Compatibility & Requirements

- **Player:** Plexamp `5.1.0-beta.3+` desktop/mobile/TV (verified live on `5.1.0-beta.5` macOS) or Caldera Music (`caldera-skins >= 0.37.0`).
- **Engine level:** All 47 skins include synced `lyrics` views toggled by `lyricsOn` and `action: "lyrics"`, which require **engine level 37**, verified on **engine level 41** (`caldera-skins`).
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
