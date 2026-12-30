# Caldera skins

The format for skins in Caldera Music and Plexamp, in one file. The guide, with pictures, is https://caldera.homes/music/skins/docs.

Every skin that ships with Plexamp is written in exactly this format, and their sources are public:
https://caldera.homes/music/skins/docs/demos/index.json lists them, and each is a single `skin.json` (shaders inline) at
`https://caldera.homes/music/skins/docs/demos/<name>.json`. Reading a few is the fastest way to learn the format. To try one, or one
you've written, use **Open Skin…** in the player's Skin menu, which takes a `.json` or a `.plexampskin`.
Skins people have made and shared are at https://caldera.homes/music/skins.

A skin's program and its expressions are in the skin language, https://caldera.homes/music/skins/docs/language.md. Bringing a skin written with
`frame` statements up to it, and what makes a skin cheap to draw, is https://caldera.homes/music/skins/docs/upgrading.md.

The examples: Amp, Amrta, Apollonian, Baize, Bloom, Canon, Cassette, CD Player, Contact, Crossbar, Cutout, Datamosh, Delay, Departures, Discovery, Dusk, Ferro, Flow, Flurry, Glass, Haight, HUD, Indra, Kaleido, Lava, Liquid, Marble, Morphogen, Phonautograph, Phosphor, Qobuz, Rain, Raygun, Rose, Scope, Shelf, Spinner, Stretch, Swiss, Tracer, Trinitron, Unit, Vinyl, Washi, Wheel.

Skins are a preview, for beta testers for now, and the format may still change.

## Skin files

A skin is one `skin.json` (shaders inline, as the bundled skins in `skins/` have them), or a bundle, which is how skins travel
and how they're authored:

```
my-skin.plexampskin      a zip, the same layout as the folder below
my-skin/
  skin.json              the tree, its program and layout
  shaders/crt.sksl       a shader skin.json names, in a file of its own (an inline one wins)
  pictures/key.png       a picture an art or shader node names (`image: "pictures/key.png"`)
  sounds/thock.wav       a sound a key or dial names (`sound: "sounds/thock.wav"`)
  fonts/lcd.ttf          a font a text names (`font: "fonts/lcd.ttf"`)
  preview.png            a thumbnail (not read by the engine)
```

- **Open Skin…** (Skin › Your Skins) takes a `.plexampskin` or a `skin.json` from Files on a phone, or the
  open panel on the desktop. It's kept in the app's documents, so it survives the original moving, and
  opening a skin with the same name replaces it.
- **Skins Folder…** (desktop) picks a folder to author in; each subfolder with a `skin.json` is a skin in
  the menu, and the one being worn is re-applied within a second of saving any of its files. The folder
  can't be a hidden one (the desktop's file access doesn't reach paths starting with a dot).
- **Edit a Copy in Skins Folder** writes the skin being worn into the folder, its shaders split out into
  `.sksl` files, and wears the copy: the way to start from a bundled skin.
- **Package Skin…** zips the skin being authored into a `.plexampskin`, to AirDrop or share.

## Engine levels

The engine has a level (`kEngineLevel`, in `include/caldera/skins/level.h`), which goes up each time it learns
something a skin can use, and the skins site records the lowest level each version of a skin needs, from what it uses.
Every host asks for skins with its level: a feed (`/feed/<slug>.json?level=N`) names the newest version that engine
can wear, an install link to a version too new for it installs the newest one it can, and a build pulls the newest
bundled versions it can. So a skin that takes up something new keeps reaching older Plexamps and Caldera players in
the version before. Level 1 is everything the engine knew at Plexamp 4.50.21-beta.6, the first host to install and
update skins from the site. A change to the engine that a skin can use (a node type, a key on a node or its style, an
input, a function) gets a line in `src/level.cc` with the next level, and `kEngineLevel` goes up to it; `scene_test`
fails for a new type, input, prop or function without one.
What each level and release brought a skin is at https://caldera.homes/music/skins/docs/changes.

Levels 15 and 16 changed how a skin is written. Level 15 is the skin language (https://caldera.homes/music/skins/docs/language): a `program` in
SkSL's syntax and types, per-item `item()` programs, events and the actions they ask for (`onTap`, `skin.next()`),
`role` and `cursor`, `words` and `language`, named `styles`, a `library`, a text's formats (`{=position|time}`),
`transition`, the inputs `muted` and `item.hovered`, `skin.oklch` and `skin.mixOk`, and a warp's `warpGrid` and
`warpWrap`. Level 16 is its shorthand: `parts` placed with `use` and `with`, arithmetic in a layout, `hovered` and
`current` blocks and the input `hovered`, the `rating` node, `"landscape": "root"` with `landscape` blocks and `when:
"landscape"`, `"portrait"` or a list, a `transition` of a shader's uniforms, `skin.haptic()` given a choice, and
`mod()`. A skin still written in `frame` statements needs neither, so a host older than level 15 keeps the version of
a skin from before it was brought up to the language.

## Checking a skin

Plexamp can be driven from a script or an agent, so a skin can be checked at every size and in every state
without anyone tapping through it. On a beta build, turn on Settings › Debugging › Debug File Server (it
turns itself off after an hour). Plexamp then answers on its companion port: 32500 on the desktop, and on a
phone 32500 too, or another port if something else has it. Every route is a GET that answers JSON.

- `/debug/skin/watch?url=http://<host>:8000/skin.json`: wear a skin file served over HTTP, applied again
  within a second of each save (serve its folder with `python3 -m http.server 8000`). A compile error keeps
  the last good skin, and `/debug/skin/state` says what went wrong.
- `PUT /debug/skin/push` with a skin.json as the body (`curl -T skin.json …`): wear it at once, with nothing for
  the device to fetch. The way to live-edit on a release Android build, which won't fetch over `http`. A skin
  sent this way isn't kept across a restart, and only the skin.json travels: a shader kept in `shaders/` has to
  go inline, in the file's `shaders`, to come with it.
- `/debug/skin/use?name=swiss` wears a bundled skin, and `/debug/skin/off` the standard player.
- `/debug/skin/state`: the skin worn, its last error and its frame rate.
- `/debug/player/show` and `/debug/player/hide`: the full-screen player.
- `/debug/window/size?width=402&height=874`: the desktop window's size in points, for a phone's shape
  (402 by 874), a tablet's (834 by 1194), a landscape one or a desktop's. Some Wayland compositors (COSMIC)
  ignore a window resizing itself; it answers ok all the same, so size the window by hand there.
- `/player/playback/pause` (or `play`, `skipNext`, `skipPrevious`), the companion routes on the same port, for a
  skin's paused look or the next track. They drive the selected player and need no arming.
- `/debug/server/container?path=/hubs/search%3Fquery%3Dblue%26limit%3D5`: a container from the server Plexamp is
  browsing, through its own sign-in, to find an album's `key` (and the server's `machineIdentifier`); then
  `/debug/player/play?source=<machineIdentifier>&key=/library/metadata/<id>` plays it as a play button would, for
  the cover a skin needs testing against.
- `/debug/skin/quality?grade=lossless` (or `enhanced`, `highQuality`, `lowQuality`, `off`): a signal-path
  grade to show.
- `/debug/skin/redraws?seconds=2`: each part drawn again over those seconds, most often first, with what
  moved it; what frames drew beyond those parts (node `-1`: drawn whole and why, or the strip a scroll
  uncovered); and in `sample`, the frames drawn a second and how much of each was redrawn, over the same frames.
- `/debug/skin/vars?names=lamp,overload`: inputs and the skin's own variables by name, as its last frame left
  them (`null` for a name it doesn't have); without `names`, every variable the skin keeps.
- `/debug/skin/set?mode=2&lamp=1`: set the skin's own variables by name, a setting's among them, as a key's
  `set:` does, for a state that's slow to reach by playing (`null` back for a name it doesn't have). They hold
  until the program or a key changes them, or the skin is compiled again.
- `/debug/skin/screenshot`: the skin's next frame as a PNG, at the screen's pixels (`curl -o skin.png …`): what the
  skin draws, without the app's own controls over it. It answers only while the player is showing.
- `/debug/skin/tv?on=1` (desktop): wear the skin as a TV does, with `when: tv`, `styleTv`, the `tv` input and a
  TV's title-safe margins in `safe`; `on=0` puts it back. Size the window to 16:9 for a TV's shape.

Then take a screenshot of the window (on a Mac, `screencapture -l<window id>`). The skin is drawn by the
same engine as on a listener's screen, so what it shows is what they'll see.

## Format (v0)

```jsonc
{
  "format": 0,
  "name": "Vinyl",
  "author": { "name": "Ada Lovelace", "email": "ada@example.com", "url": "https://example.com" },
  "program": "out float pulse;\nvoid main() { pulse = skin.decay(beat ? 1.0 : 0.0, 0.86); }",
  "shaders": { "warp": "uniform shader image; …" }, // SkSL
  "parts": { "key": { … } },                        // trees placed with "use" (level 16)
  "styles": { "caption": { … } },                   // named styles (level 15)
  "root": { "type": "box", "style": { "flex": 1 }, "fill": "#000000", "children": [ … ] },
  "landscape": "root",                              // optional: the root in landscape too, or a tree of its own
  "below": { … },                                   // optional: drawn under the player, the play queue
  "queueAt": "=beside ? right : below",             // optional: where `below` goes (level 17)
  "lists": { "shelf": { "of": "albums" } },         // optional: the listener's library (level 38)
  "screens": { "library": { "seconds": 0.4 } },     // optional: pages over the player (level 38)
  "grabber": false                                  // optional: the skin draws its own grabber, or none (level 23)
}
```

`program` is the skin's code, in the skin language (https://caldera.homes/music/skins/docs/language, engine level 15): SkSL's syntax and types with
the engine's vocabulary. It holds `state` (kept from frame to frame), `out` (worked out each frame) and `const`
declarations, functions, a `main()` the engine runs once a frame, and handlers (`onTap`, `onDrag`, `onRelease`,
`onHover`, `onLeave`, `onAdjust`) that run before it when their event arrives and are alone in asking the player for
actions (`skin.next()`, `skin.seek(30.0)`, `skin.haptic("tick")`). A node's property written `"=…"` is an expression
in the same language, over the inputs (below), the program's `state`, `out` and constants, and its functions. Beside
it, `words` and `language` hold the skin's words by language (`{@key}` in a text), `styles` named sets of a node's
keys, `library` functions the program and every shader can call, and `parts` trees placed more than once (see
"Parts, blocks and styles" below).

The older form is `"frame": "pulse = max(pulse * 0.86, beat)"`: MilkDrop-style statements, run once a frame, whose
variables persist, with node expressions in the same style and the functions below without `skin.`. A skin already
installed in that form keeps working, but the skins site takes only skins in the language: one with `frame` statements
is refused at publish. Convert it with `POST https://caldera.homes/music/skins/api/convert`, its `skin.json` as the
body and an API token from the site's Settings, which answers `{"skin": …}` in the language, drawing exactly what it drew (or
`{"skin": …, "already": true}` for one with nothing to convert, or `{"error": …}`); bringing it the rest of the way is
https://caldera.homes/music/skins/docs/upgrading.

skin.json holds the skin's code: its tree, programs and shaders. What it plays and draws its words in are files in its
package beside it, named by their path where they're used, as its pictures are:

- Sounds, for its keys and dials to make the noise physical ones do: each a short WAV (16-bit PCM; mono, 44.1 or 48
  kHz, a few KB for a click) such as `sounds/thock.wav`, named by a `button`'s `sound` and `soundUp` or a `dial`'s
  `sound` and `soundEnd`. They play over the music, at the system's volume for sounds, as the listener presses (a
  remote's select or the keyboard makes none), and not at all when the listener turns Skin Sounds off (Settings ›
  Experience › Skins) or, on an iPhone, the ring switch is on silent. Engine level 3.
- Fonts of its own, a .ttf or .otf such as `fonts/lcd.ttf`, named by a text's `font` in place of a bundled face's
  name. At most 1 MB a font; one that's missing, broken, too big or not a TrueType or OpenType font is drawn in Inter.
  Only its outlines, spacing and features are read: a color font's colors and a variable font's other weights aren't.
  Characters it lacks fall back as the bundled faces' do, or to the kind of face a text's `fallback` names: a font
  covering Japanese, Korean or Chinese is far over the limit, and the phone already has one. Only a font whose
  licence lets it be shared with the skin (the SIL Open Font License, say). Engine level 3.

`author` is who made it: `{ "name", "email", "url", "role" }`, only `name` required, or a list of them for
co-authors and credits (`"role": "original shader"`); a plain string is just a name. The skin picker shows the
names; nothing ever contacts an author.

`settings` are the listener's choices for a skin, set in the player menu's Skin Settings, in the format a Caldera
player's settings use: each has a `key`, a `type` (`bool`, `int`, `double` or `enum`), a `label`, a `default`, and
optionally a `group` (settings with the same one are shown together), a `description`, a `min`, `max` and `step`
(a number with both a min and a max is a slider), an `enum`'s `options` (`[{ "value": 0, "label": "Wrap" }, …]`,
numeric values) and a `dependsOn` (`{ "key": "gradient", "op": "eq", "value": true }`, greying the row out, or
with `"unmet": "hide"` hiding it, while it doesn't hold). Each `key` is a variable the skin reads like any other,
`"when": "=queueStyle == 1"` or `"opacity": "=gradient"`, a bool 1 or 0 (to the program, a `state float` it needn't
declare); don't assign it in the program, as it's the listener's. Choices are kept per skin by its name, through restarts and other skins worn in between, and
Reset to Defaults puts them back. A key can't be an input's name, and an enum's default must be one of its values.

```jsonc
"settings": [
  { "key": "gradient", "type": "bool", "label": "Gradient on the seekprint", "default": true },
  { "key": "titleMode", "type": "enum", "label": "Long titles", "default": 0,
    "options": [{ "value": 0, "label": "Wrap" }, { "value": 1, "label": "Scroll" }] },
  { "key": "queueStyle", "type": "enum", "label": "Queue", "group": "Below", "default": 1,
    "options": [{ "value": 0, "label": "Standard" }, { "value": 1, "label": "The skin's own" }] }
]
```

A landscape player (a phone on its side, an iPad, a wide window) wears `landscape`; a skin without
one leaves a landscape player stock. Where landscape is the same face laid out differently, `"landscape": "root"`
wears the root there too (engine level 16): a node's `landscape` block holds what it changes in landscape, each key
over its own (its `style`, `styleRegular`, `styleTv`, a text's `size`, a shader's `uniforms`, a placed part's
`with`), and `when: "landscape"` or `"portrait"` keeps a node to one orientation. Where the two are different
designs, `landscape` is a tree of its own, its big blocks parts it shares with the root. Either way the program, its
state and the shaders are shared, so turning the phone loses nothing. Which one is the host's call (a phone on its side, a desktop window once it's 1.3 times as wide as it is
tall), unless the skin makes it: `"landscapeAt": 1.05` at the top of the file wears the landscape tree in
any window more than that much wider than tall, and the portrait one otherwise, the same in every app. An
older engine ignores it and its host decides, so a skin that sets it should still read either way round.
Every bundled skin works in landscape, most of them from one tree.

`below` is a tree drawn under the player, which the player's scroll view moves up into as the standard player's
queue scrolls up from under it: a skin with one draws its own play queue there, a `repeat` of `queue`, and a skin
without one gets the standard queue under it. It follows whichever tree is worn, either way up. The page above it is
the window's height, and the skin as a whole is as tall as both. The skin's backdrop has to run on under it: its
layers `"fixed": true` (drawn where they sit on the screen however far the skin has scrolled) and `"bleed": true`,
at the start of the root, or a bleeding backdrop as the below tree's first child. Every bundled skin has one (Canon's
PROGRAMME and Amp's PLAYLIST are good models); the recipe is in https://caldera.homes/music/skins/docs/upgrading, "A play queue". Its rows take a finger as
the app's own queue does, with nothing to add: a row still to play swiped right to left goes out of the queue (the
other way is kept for other actions), and one held a moment and then dragged moves, the rows it passes making room (a
party's host swipes, nobody drags there, as in the app); held and let go where it was, it opens the row's menu. That's
any `repeat` of the queue laid out as a column. A swiped row slides with the finger, whole, with the standard player's
own look drawn behind it (`"swiped": "none"` on the repeat fades it instead, with nothing behind it): Up Next's
red uncovered as it slides with a trash can in it that fills once letting go would take the row out, and once the
row's gone the red closes up as the rows after it glide into its place, along the repeat's `animate` (engine level
35). For a look of your own, the item reads `item.swipe` (how far the row is pulled, a share of its width, 0 to -1 and
on past it as it leaves) or `item.swipeX` (the same in points), `item.swipeArmed` (1 once letting go takes it out; a
tick is felt each way it crosses) and `item.held` (1 while it's held to be moved), all engine level 35. An item that
reads `item.swipe` or `item.swipeX` draws the swipe itself: the engine leaves the row where it is, neither sliding nor
fading it, so the item slides what should go with the finger (`"translateX": "=item.swipeX"` on its content) and draws
what's uncovered at rest behind it; `item.swipeArmed` alone changes nothing of the engine's.

The queue can go beside the player instead (engine level 17): a column the screen's height on its right or left,
scrolled on its own (a finger, the wheel, a remote's focus moving down it), with the player laid out in the rest of
the screen. Where it goes is `queueAt` at the top of the file: `"below"`, `"right"`, `"left"`, `"none"` or `"app"`, or an expression whose
answer is one of those, in which `below`, `right` and `left` stand for 0, 1 and 2 (`"=beside && width > 1.4 * height ?
right : below"`). A skin without one follows the listener, if it was written for engine level 18 or later (it uses any
of what follows, `queueFade`, `styleBeside`, `scrolls`, `queueBackdrop`): the player's menu has a setting for the queue
beside the player, read as `beside` (1 or 0), and such a skin goes on the right while it's 1 and below while it's 0. A
skin written before then keeps its queue below whatever the setting, as it was designed, until its author updates it,
and the app doesn't offer the setting while it's worn.
`"none"` (engine level 20) leaves the queue out altogether: the below tree isn't drawn, the player has no page to
scroll down to, and the app doesn't put its own queue under the skin either. In an expression it's -1, and so is
`queueAt` as the skin reads it: `"=width > height ? none : below"` for a skin whose landscape layout is one page, its
sliders free of the scroll. (`queueAt > 0` still means beside, and `queueAt == 0` below.)
`"app"` (engine level 25) leaves the skin's below tree out too, but puts the app's own queue under the player, the
one a listener can reorder and swipe away, as under a skin with no below tree: `"=tv ? right : app"` for a skin whose
queue goes beside the player on a TV and is the app's everywhere else. The skin reads it as -2.
The expression is worked out as the skin is laid out, from the window's `width` and `height`, `beside` and `tv`, so a
window resized across a breakpoint moves the queue on the very layout that crosses it, and again after any frame it
comes out otherwise (a setting the skin reads); the skin is laid out again only when the answer turns over, and what
moves glides there. A column is `queueWidth` wide (points, or a share of the screen, `"40%"`; 38% by default, at least
320 points), and a screen that would leave the player under 320 points beside it keeps the queue below. Beside a
column the player is laid out exactly as it would be in a window the size of its own part of the screen: that is the
`width` and `height` it reads, the scale it's drawn at, whether it's compact, and its tree (landscape when its part is
1.3 times as wide as it is tall, or by the skin's `landscapeAt`, on a TV as anywhere else: a TV's 960 by 540 points with a
320-point column leaves the player 640 by 540, which wears the portrait tree). Only `queueAt`
itself reads the whole window, so its answer can't turn the column away by narrowing what it reads. The column is laid
out and drawn at the player's scale, point for point, so a heading and a rule in the queue line up with the player's.
It's padded clear of the screen's insets on its own side and at its top and bottom (a TV's title-safe margins too), the
player on its other sides. `queueAt` reads where the queue went (0 below, 1 right, 2 left), so a row can be styled for
a column: `"when": "=queueAt > 0"`. An older engine ignores `queueAt` and draws the queue below.

What's behind the column is `queueBackdrop` (engine level 18): `"continue"`, the default, runs the skin's backdrop on
behind the whole window, as if the window were that large, the column's rows drawn over it; `"scrim"` does the same
with a scrim between the backdrop and the rows, for rows that must read over a busy one: `queueScrim`, its colour
(`"#80000000"` by default), and `queueScrimBlur`, how far it blurs what's under it in points (20; 0 for none), drawn
as the below tree's own `fill` and `backdropBlur` while it's beside the player (a below tree with its own keeps them);
`"own"` shows only what the below tree draws, for a skin whose backdrop lines up with the player's content (Glass). The
backdrop is the player's root's own fill and paint, and those of its children laid over the whole of it (absolute, at
or past all four edges, the same as a chosen `bleed`) that hold nothing to read or touch; with `"continue"` and
`"scrim"` they're laid out across the whole window, and everything else stays in the player's part.

Any node can be styled for the column with `styleBeside` (engine level 18), merged over its other styles while the
queue is beside the player (after `styleRegular` and `styleCompact`), as `styleTv` is on a TV: a heading's padding, a
list's width (`"maxWidth": 100000` to let a list capped for a phone fill the column), a player's tighter gaps to give
its cover more room. Nodes in the player's tree are styled by it too, so a player can make room for the column it
shares the screen with: smaller transport keys, a codec line moved under the seek bar.

In the column only the rows scroll. The box that scrolls is the one marked `"scrolls": true` (engine level 18), usually
the box holding the `repeat` (with more than one, the first that's laid out: one hidden by its `when` is passed over); a skin that marks none has its queue's `repeat` wrapped in one, so a heading or a rule
above the list stays put as the list moves under it. Give the scrolling box `"flex": 1` (and the boxes round it, down
from the below tree, `flex: 1` too) and it takes the column's height that's left, clipped top and bottom (not at its
sides, so a playing row's highlight can reach past them); a frame or a card drawn round it belongs outside it, as its
parent's child, so it stays put while the rows go by. The host scrolls it with a scroll view of the platform's own
laid over the box (momentum, bounce, the trackpad's rubber band), the rows following it frame by frame; while it's
pulled past an end they're drawn displaced, and nothing else in the column moves or stretches. The list is as long as
its rows, so it stops with the last one at the box's foot.
The scrolling box can keep a row in view (engine level 20): `"follow": "current"` the playing one, or an expression
giving a place in its list (for the queue, a position from 0, as `queue[i]` reads it: `"=queuePosition + 2"`), and
`"followAlign"` where it goes: `"center"` (the default), `"start"` or `"nearest"` (only as far as it takes to show it).
It follows the first `repeat` in the box that's laid out, and moves only when the row it names changes (a new track
playing, a variable a key sets), gliding there, held to the list's length; not while the listener's scrolling, nor for
a few seconds after. The program reads how far the column has scrolled as `queueScroll` (points; 0 below the player).

`queueFade` (points, engine level 18) fades the rows out over that far at the foot of the scrolling box, so the list
doesn't end in a row cut in half: the rows only, not the column's backdrop or a card behind them. Its foot is the
bottom of the scrolling box: line it up with the player's lowest control by the below tree's bottom padding beside
(`"styleBeside": {"paddingBottom": 24}`), and keep the fade about a row's height or less.

A skin grows with a big window: past `reference` points on its shorter side (600) it's laid out that much
smaller and drawn scaled up, to at most `max` (2.5), type, spacing and baseline grid together. In a window
smaller than the smallest phone (`below`, 360, by 16:9 of it, either way up) it's drawn as that phone, scaled
down to at most `min` (0.75). So a skin only has to work from a small phone to a 600pt window: let the art give
way (`flexShrink`, `contain`), not the controls. Set it with `"scale": {"reference": 600, "max": 2.5,
"below": 360, "min": 0.75}` at the top of the file, or `"scale": false` to keep to its points. A tall design of fixed
sizes can say how tall it needs with `belowLong` (points, the longer side; without it, 16:9 of `below`): on a
screen shorter than that it's drawn that much smaller whatever its width, as on the iPhone Duo's outer display, so
nothing falls off its foot (an older engine ignores it). A skin of one fixed design, a device drawn whole, says its size with
`fit` (`[w, h]`, points): it's drawn as large as fits inside the insets, either way up, so a portrait design keeps its
shape on a phone on its side; centre it in the tree and fill round it (an older engine ignores it and draws it at its
points).

On the desktop, Plexamp's Font Size zooms a skin with the rest of the window: at its default (Normal, 0.8) a skin
point is 0.8 of the window's, so a skin lays out in the window's size over 0.8. Caldera Amp draws skins at the same
zoom. On phones and tablets these are the view's own points.

A skin covers its whole view: on phones the view is opaque, so the compositor never blends it with what's
behind, and anything left clear shows black. Start the tree with a background that fills it.

Every node: `style` (Yoga: flex, sizes, padding, position…, or a named style or a list of them, see "Parts, blocks and styles" below; a negative margin widens a node, so a row's children sized in percent grow with it), `styleRegular` (merged over `style` in a
tablet or desktop window, so margins and caps can step up while the phone keeps `style` exactly), `styleTv` (merged over both on a
TV: see "On a TV" below), `safe: top | bottom | both` (pad clear of
the status bar and home indicator, so a background can bleed while content stays put), `children`,
`when: mesh | !mesh | compact | regular | love | stars | tv | !tv | beside | !beside | landscape | portrait`, a list of them that must all hold (`["landscape", "!tv"]`), or an expression such as `"=quality > 0"` or `"=dj > 0"` (a `bool` in the skin language; laid out again the moment its answer changes; the TypeScript engine always shows such a node) (show the node only while the player is, or isn't, a Caldera player, whose rooms can be
routed, or while the player is compact, its shorter side under 500pt as on a phone either way up, or regular,
a tablet or desktop window, or by how the listener rates: `love` for love or hate, `stars` for five stars or half stars, or on a TV or not, or by
whether the listener would rather have the queue beside the player (`beside`, engine level 17), or in one orientation of a skin worn with `"landscape": "root"` (`landscape`, `portrait` and lists, engine level 16); while hidden it leaves the layout, so its row closes up rather than keeping a
hole). To show the rating, a `rating` node draws it in the listener's style. For keys that set it in both styles, give the skin both and let `when` pick: a heart key with `when: love` and a row of five star keys with `when: stars`, side by side in the same row; only one is ever laid out, so the row fits whichever shows, `contain: true` (the node is the largest box of its aspect ratio (from `style`, or `styleRegular` to contain it only in a tablet or desktop window) inside the space the rest of
its style gives it, placed by `containAlign: start | center | end`, or one word per axis such as `"start center"`: for art and heroes that keep their shape in a
window of any shape; Yoga alone can't, since clamping the axis an aspect ratio derives doesn't shrink the
other), `containStartBelow` in its style (a share, 0-1, or `[x, y]`: along an axis the box fills less than that share of its space, it's placed at the start instead, so a cover stays centred while big and tucks to the edge once small; in `style` so `styleRegular` can change it), and drawing properties that
take a number, a colour (`#rrggbb`, `#aarrggbb`) or an expression (`"=0.9 + 0.1 * pulse"`):
`fill stroke strokeWidth radius opacity rotate(turns) scale translateX translateY blur backdropBlur`,
`rotateX rotateY` (turns, in 3D about the node's centre) and `perspective` (the viewer's distance in
points, default 800), which carry the node's children with it: a card, its glint and its text tilt as one
(`stretch`, engine level 38, draws a turned node that many times wider before it turns, for a face seen from off to
one side, which looks wider than a turn about its own centre can make it),
(transforms move the drawing only; a button's touch target stays where layout put it),
`shadow shadowBlur shadowX shadowY` (a drop shadow under the node and everything in it, cast by their shapes as CSS's
`drop-shadow()` is: a text's glyphs, an icon, a seek bar's track, not their boxes; `shadow` its colour, `shadowBlur` in
points as `blur`'s, `shadowX` and `shadowY` how far it falls; `"shadow": "#99000000", "shadowBlur": 4, "shadowY": 2`
on the box holding a skin's controls keeps white type legible on a pale cover, and
`"=skin.alpha(#000000, 0.6 * awake)"` fades it with them),
`transition` (properties that ease to a new value rather than jump to it: seconds for every one the node sets that can
ease, `"transition": 0.15`, or by property, `{"opacity": 0.15, "color": 0.3, "curve": "ease"}`, `curve` being `ease`
(the default), `linear` or `spring`. Those that ease are `fill stroke color shadow` and a seek bar's, volume's or
rating's `track` (engine level 21) (through Oklab, so a colour keeps its lightness on the way), `opacity strokeWidth radius rotate scale translateX translateY blur shadowBlur shadowX
shadowY`. When what the property's expression says changes, what's drawn moves there from wherever it is; its first
value is drawn at once. In a repeat's item each entry eases its own, so `"opacity": "=item.hovered ? 1.0 : 0.0",
"transition": 0.15` fades a queue row's hover in and out. `"uniforms": 0.2`, or `{"uniforms": {"glow": 0.2}}`, eases a
shader's uniforms the same way (engine level 16). Engine level 15),
`bleed: true` (the skin's backdrop: when the player is pulled down past its top, as a phone's or a Mac's scrolling
rubber-bands, it grows evenly from its bottom edge to fill the gap while everything else moves down with the pull, so
the gap shows the skin rather than what's behind it; pushed up past the end of a below tree, it grows from its top
edge the same way. Mark each layer of the backdrop, a full-bleed shader, art, post or
feedback node, and nothing holding type or controls, which would grow with it; on the root it means the root's own fill
or shader, which always grows, and not what it holds. A bleed node inside a box that clips it or draws it at its own
`density` grows with that box, when the box holds nothing to read or touch, so a cover set past the edges and clipped
to them fills the gap too. A skin that marks none has its first full-bleed layers chosen, and is warned about it on
upload),
`waitFor` (the pictures the node waits for before it shows, one name or a list: `art`, the playing track's cover;
`artist`, its artist's picture; and in a repeat's item, `item`, its entry's cover, and `itemArtist`, its entry's
artist's picture. Until each it names has come, the node and everything in it aren't drawn, so a title doesn't hang in
the air while its cover loads, and then they appear together. A cover that's already in shows at once; one on its way
is waited for `wait` seconds at most, and then the node shows without it. Outside a repeat it waits again for each new
track's: `"waitFor": "art"` on the box holding a title and its cover. In a repeat's item it's per entry, and the
entries placed together, a new queue, wait for all of their pictures and appear as one, from the playing track out;
once they've waited `together` for them, each appears as its own come, so a slow network never shows a title before
its cover, only one whose cover hasn't come after `wait`. On
the item itself the whole entry waits, and where the place showed another entry (with `crossfade`) that one stays
until it's crossfaded to; on a node inside it, only that node. `item.ready` reads 1 once an entry has stopped
waiting and `item.appear` how far it has appeared since, 0 to 1 and eased, for an entrance of the item's own:
`"translateY": "=(1 - item.appear) * 12"` rises it into place. Engine level 12),
`appear` (how a node that waits appears, with `waitFor`: `{"wait": 6, "together": 1.5, "fade": 0.3, "ease": "inOut",
"stagger": 0}`, those the defaults. `wait` is the longest it waits for its pictures, in seconds, before it shows without
them; `together`, in a repeat's item, the longest the entries placed together wait for each other's; `fade`, how long
it then fades in; `ease`, the fade's
easing, `linear`, `in`, `out` or `inOut`, or a cubic Bezier's control points as CSS's `cubic-bezier()` takes them,
`[0.2, 1.4, 0.4, 1]`; and `stagger`, in a repeat's item, how many seconds apart each entry placed together starts,
the playing one first, then the next, the one before and outwards, `0.03` a quick ripple. `"appear": false` shows it
the moment its pictures come, with no fade. A repeat's entries appear as its item's `appear` says, or its first waiting
node's. Engine level 12),
`swipe` (the points a swipe moves the queue one entry, `swipe: 200`: on a phone a sideways swipe across the node moves
the queue with the finger, a track at most each way and stretching past either end, and let go past halfway, or
flicked, plays the next track or the last; otherwise it springs back. The skin follows it through `queueOffset`, so
place each entry by `item.rel - queueOffset`, and its keys still take their taps. Flow's covers swipe this way),
`drag` (`true`, or a whole number from 1 to tell several apart: a finger can take hold of the node where it's drawn,
every transform above it and its own followed, rotation included, the top one first, and `dragMargin` points round it
as drawn, 8 unless given. Held, the finger is the skin's until it's let go: the player's own gestures, a scroll or a
swipe to close, don't take it, and each move is drawn on the next frame, with no round trip through the app. The skin
reads `dragging` (the node's number while it's held, 0 otherwise), `dragX dragY` (the finger, in the skin's points from
its top left, as `as:` publishes a node, so a skin works out what the finger means against a node it publishes),
`dragStartX dragStartY` (where it went down), `dragU dragV` (where it is across the held node's own box, 0-1, as its
shader draws it), `dragVX dragVY` (how fast it's moving, points a second, kept as it was when let go, for a flick; 0
for a finger that stopped before it let go) and `dragEnd` (1 for the one frame after it's let go); a skin in the skin language reads them as `drag.held`,
`drag.pos`, `drag.uv` and the rest, and can answer a drag in `onDrag` and `onRelease` (https://caldera.homes/music/skins/docs/language). `dragSeek` on the
node, an expression from 0 to 1, makes it a seek: once the finger has moved, the position is shown there (`position`,
`progress`, `scrubbing`, the seek bar and seekprint, and `{time}`, `{remaining}` and an `{end}` showing the time left,
all at once), and on letting go the player seeks there, the position held until the player reports it; a tap seeks
nothing, and a finger taken away puts the player's position back; where it's below 0, a needle lifted off the record
say, the player's own position shows and letting go seeks nowhere. `dragPlay`, an expression read as the finger lets
go after moving (both numbers, so a condition is `float(drag.uv.x > 0.5)`), plays the player when it's 1 and pauses it when it's 0 (after any seek), and leaves it be below 0: a needle dropped on the record plays, lifted off it pauses. Vinyl's headshell drags its arm over the record
this way, and Baize's balls each take a finger. A node in a repeat's item can't be dragged yet. Engine level 9),
plus `clip: true` and `blend` (`add screen multiply overlay darken lighten dodge burn hardLight
softLight difference exclusion hue saturation color luminosity`), how the node and its children
composite onto what's beneath. `safe` pads the node clear of the status bar, home indicator and notch. `spill: left | right | sides | even` lets a node inside a `safe` one reach back over that padding on the sides it names, as far as the insets there: a title, a rule or a panel that may run under a display's side column (the iPhone Duo's outer display keeps its clock down one side, a phone on its side its camera) while the controls stay clear of it; `spill: even` instead puts the node as far in on both sides as the deeper inset, so it centres on the screen and stays clear of the column (the title under a carousel that spills both ways). `spill: top` reaches up over the top inset instead, so what follows moves up with it: a top bar that belongs in a desktop window's top band, beside a Mac's traffic lights rather than under them (a phone's status bar is all inset, so keep it to the desktop, `when: "=!hasBattery && !tv"`); beside the queue, a node at the top of the column spills up over the inset the column pads itself by, so the two bars stay level. What spills can be touched there, so keep it to what isn't a control, or is one only in part (a title that can still be tapped at its start); an engine that doesn't know it lays the node out inside, as before.
`as: "<name>"` publishes where the node is laid out, in points from the skin's top left, as `<name>X <name>Y
<name>W <name>H`, for any expression or program in the skin to read (following the node as it eases to a new
place): Flurry's snow lands on the cover, the title and the seek bar this way. In the skin language it's also
`nodes.<name>`, with its `rect` (x, y, width, height), `size`, `center`, `hovered` (the pointer's over it) and `held`
(a finger holds it), and `self` in the node's own expressions.
`fixed: true` draws the node where it sits on the screen, not scrolled with a `below` tree: the backdrop's layers, so
the queue scrolls over a background that stays put. Fixed nodes first on the page are kept apart from the rest and
the page moves over them as a picture, so a scroll draws only what it uncovers. That holds only while nothing that
scrolls draws from what's under it: frosted glass (`backdropBlur`) or a blend mode anywhere on the page or below it
has to see the fixed nodes too, so the two can't be kept apart, and then every fixed node is drawn again on every
frame of a scroll, as it stays put while the rest moves. A fixed node the size of the screen under frosted glass
draws the whole screen each frame. When the page covers a fixed node anyway, leave out its `fixed`; when it must stay
put, keep frosted glass off what scrolls.
`role` makes a node a control of the skin's own (engine level 15): `button`, a key a screen reader reads by its
`label` and whose tap reaches the program's `onTap`; `adjustable`, with `value` (an expression, 0 to 1), one a screen
reader steps through `onAdjust`. `cursor: pointer | grab | grabbing | default` is the pointer's look over the node
on the desktop; without it a key, a queue row and a `button` role show the pointer, and a node with `drag` the open
hand, closed while it's held.
`density` (pixels per point, a number) draws the node and its children into a picture of their own at that
density, scaled up smoothly, and clipped to the node's box. Give it to a soft, full-screen layer, such as a sky
gradient, a slow shader or a feedback trail. That layer then costs a fraction of its pixels (a ninth at
density 1 on a 3x phone), and while nothing in it changes it isn't drawn again. Leave it off anything with
text or crisp edges. On a feedback or post node it sets the size of the node's own surfaces. It is the
density on a 2x screen or finer; a coarser screen draws the same share of its own pixels, so density 1 is half
resolution on a desktop at 100% scaling, as it is on a 2x Mac. On a TV finer than 1080p, a shader, post or
feedback node that covers half the skin or more and sets no `density` is drawn at 2 pixels per point (1080p on a 4K
TV, where such a node at the screen's pixels costs four times as much); set `density` on it to draw it finer.

**Parts, blocks and styles** (engine level 16; named styles 15; https://caldera.homes/music/skins/docs/language). A tree a skin draws more than
once (a key, a dial, a queue row, a face portrait and landscape share) is a part, written once under `parts` and
placed with `use`: `{"use": "key", "action": "next", "with": {"glyph": "next"}}`. The placing node's own keys go over
the part's, its `style` merged over the part's, and `with` gives the part's `$parameters` their values (the part's
own `with` holds their defaults; every `$name` needs one). A string that is only `$size` takes the value as it is;
among other text it takes the value's text. A part can place another, and a part that is a list of nodes is placed
among its siblings with no box round them, which a run of keys in a row wants (a box of its own can move them by a
device pixel). A layout's values, and a node's `size`, `lineHeight`, `tracking` and `imageSize`, can be arithmetic on
numbers worked out as the skin loads, `"width": "=$size * 1.5 - 4"` (`+ - * /`, brackets, `min max floor ceil round
abs`). A `hovered` block holds the properties a node changes while the pointer's over it, and in a repeat's item a
`current` block those it changes while its row is the one playing, eased there and back (0.15 s and 0.3 s, unless the
node's `transition` says otherwise); a `buffering` block, those it changes while the player waits on audio (0.15 s;
engine level 33); a `landscape` block, those it changes in landscape. `hovered`, in expressions, is
true in a control and everything inside it (a button, and a node with a `role` or `drag`; from engine level 20 a
`seek`, `seekprint`, `volume`, `dial` or `widget` too), while the pointer's over it or a TV remote's focus is on it (in
a repeat's item, the row's); a skin's own variable can't take the name. So a key lights itself with
`"hovered": {"color": "=lit"}` on its glyph, with no `as` and nothing in the program. `styles` names a set of a node's
keys once, taken with `"style": "caption"` or `["caption", {"marginTop": 4}]`, the node's own keys over them; a named
style's `style` object lays the node out, and it can carry a `hovered` block, so every key lights the same way. All of
this is written out as the skin loads and costs nothing to draw; `skin-render skin.json out.json --expand` (and
`--landscape`) prints what the engine sees.

| type        | draws                                                                                      | its own properties                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `box`       | nothing but its paint                                                                      |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `art`       | the cover (or with `image: "artist"`, the artist's picture), cropped to fill               | `image: cover | artist | source | addedBy | roomHost | roomListener1 … roomListener4 | <path>` (the artist's picture falls back to the cover; `addedBy` is the picture of whoever added the playing track to a Listen Together room's queue, and draws nothing without one, so pair it with `{addedBy}` text and `addedByImage`, engine level 6; `roomHost` the room's host's, the listener's own while hosting, nothing without one or outside a room, so pair it with `{roomHost}` and `roomHostImage`, engine level 27; `roomListener1` to `roomListener4` the first four people listening to a room the listener hosts, each one's picture, or for someone without one their initial on a colour from their name (the colour Plexamp and the room's web pages give them), nothing past `roomListenerFaces` or outside hosting, so a stack of faces is four nodes, `when: "=roomListenerFaces >= 2"` on the second and so on, each a third under the one before with a `-0.37cap` margin and a ring (`stroke`) so the overlap reads, beside `{roomStatus}` ("3 listening"), engine level 28; `source` is the picture of where the track comes from, a shared server's owner's, and draws nothing without one, as owners may have none, so pair it with `{source}` text; a path such as `pictures/key.png` is a .png, .jpg or .webp inside the skin's package, drawn as given, for keys and badges of your own); `fit: cover | contain` (cover crops it to fill the node, the default; contain shows it whole, as large as fits and centred, the node's rounded corners on the picture); `focus: face` with `image: "artist"` crops to the biggest face in the picture, as close as `zoom` says: 0 the picture cropped to fill as usual, 1 (the default) right round the face with `margin` round it (how much of the picture the crop takes in, as a multiple of the face's size: 1.8 by default, a little of the hair and neck; 1 just the face), in between a steady zoom from one to the other, so `zoom: "=smoothstep(0, 8, changed)"` pushes in on each new artist (a picture without a face isn't cropped, nor is one whose face is in profile, turned away or tilted well down, which the detectors mostly miss); `shader` + `uniforms` (the picture is the shader's `image`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `shader`    | an SkSL effect over its rect                                                               | `shader`, `uniforms`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `text`      | a template: `{title} {artist} {album} {albumYear} {year} {label} {trackNumber} {discNumber} {time} {end} {duration} {remaining} {format} {codec} {bitrate} {sampleRate} {bitDepth} {channels} {quality} {plays} {queuePosition} {queueLength} {source} {app} {player}` (`{end}` the end of the bar as the listener chose it, the time left or the whole length, as the standard player shows it, and a tap on a text showing it switches the two, on every skin and the standard player alike; `{duration}` and `{remaining}` are always the one; `{format}` the player's own codec line in full, FLAC 96 / 24 (rate, then depth) or MP3 320 kbps; `{codec}` its first word; `{quality}` the signal path's grade by name, Lossless, Enhanced, High Quality or Lossy, empty without one; `{bitrate}` 320 kbps, or 2.1 Mbps from 1000 kbps up, `{sampleRate}` 44.1 kHz, or 2.8 MHz for DSD, `{bitDepth}` 24-bit, `{channels}` Mono, Stereo, 5.1 or 7.1; `{bitrateValue}` `{bitrateUnit}` and `{sampleRateValue}` `{sampleRateUnit}` the same rates as number and unit apart (2.1 and Mbps), and `{bitDepthValue}` the bare 24, for a skin that sets them its own way; numbers are written as the listener's device writes them, 44.1 or 44,1; `{queuePosition}` and `{queueLength}` where the track is in the queue, for "4 of 22", empty for a radio or an endless queue; `{source}` where the track comes from when it isn't the server being browsed: a music service's name (Qobuz), a shared server's owner (their username), or another of the listener's servers (its name), empty otherwise; `{app}` the app the skin is worn in, by its name (Plexamp, or Caldera Music in Caldera's apps), so a skin can say whose player it is; `{player}` the player the music plays on, as the app names it (this device by its player name, or the speaker or room chosen to play on); `{addedBy}` who added the playing track to a Listen Together room's queue, by name, empty outside one; `{roomStatus}` the room's state in a few words, as the player's own status line has it ("3 listening", "Listening with Ann", "Waiting for Ann", "Catching up…", "Play to rejoin", "Reconnecting…"), and `{roomHost}` the host's first name (the listener's own while hosting), both empty outside a room; each empty when unknown, and in a host that doesn't set it, so put either in square brackets, `[on {player}]`, to drop it whole there). An optional segment in square brackets is dropped whole when any field in it is empty, so `{codec}[ · {bitDepthValue}/{sampleRateValue}]` reads FLAC · 24/96 for a lossless file and just MP3 for a lossy one, with no stray separator; brackets with no field inside stay as written, and `[[` or `]]` writes a bracket. `{=expression}` writes an expression's value among the words, worked out with the frame's other properties (`{=skipBackSecs}`, `{=min(queueLength - queuePosition, 99)}`): a whole number as it is, anything else to two places with its trailing zeros left off (0.5, 2.25), with a point for the decimal mark, and a string (in the skin language, engine level 29) as its words, `{=track.title.upper()}`. The text is filled again, and laid out again, whenever the value comes out as other words, so keep them to what changes seldom; in a repeat's item it's worked out for each row, `{=queuePosition + item.rel}` (engine level 14). After a `|`, a format, in the listener's locale: `{=position|time}` (3:07), `{=volume|percent}` (72%), `{=x|0.0}` (fixed places); and `{@key}` writes one of the skin's `words`, in the listener's language (both engine level 15; https://caldera.homes/music/skins/docs/language) | `size weight color align tracking` (tracking: points after each glyph, as CSS letter-spacing), `case: upper | lower` (the whole text in capitals or in small letters, the fields and the template's own words alike, so `{title}` can be set as a label is: ß becomes SS; scripts without case, Japanese say, are as they were), `lines`, `scroll: bounce | loop | once` (one line too long for its box slides to show its end and back instead of being cut, as an iPod's title did, or with `loop` runs on round as a marquee, its start following two ems behind, or with `once` slides to its end and back one time and then rests at its start until the text changes (engine level 4); held `scrollPause` seconds at its start, 1.5, and moving at `scrollSpeed` points a second, 25, though a bounce speeds up so no slide takes longer than 6 seconds; on the wall clock, from the start when the text changes; text that fits stays put; the TypeScript engine cuts it instead), `lineHeight` (points between lines, each line's box that tall with the type centred in it, as CSS sets a line; the text is then exactly its lines tall), `step` (points from the last baseline of the text just above it, in the same column, to this text's first: laid out and drawn exactly, when both have a lineHeight; a text heading a box, a row aligned any way or a button in a row steps from the text above that, so a row keeps the column's rhythm), `font: inter mono display pixel chicago serif italic blackletter groovy typewriter heavy marker system`, or a font of the skin's own by its path in its package, `fonts/lcd.ttf` (see the files beside skin.json) (`system` is the platform's UI font, SF or Roboto, on iOS and Android, and Inter on desktop; every font falls back per character first to a bundled symbols face (DejaVu Sans's ♭ ♯ ♮, notes, arrows, shapes, stars and dingbats, the same on every platform), then on the phones to a system face for what's still missing, CJK, emoji and the rest, unshaped, so Arabic draws unjoined; only Inter and system have weights; Pixel is capitals only, and kept crisp: its size snaps to whole device pixels per font pixel (an eighth of the size), so sizes in multiples of 8 come out exactly as asked; Chicago is ChiKareGo2 by Giles Booth (CC BY), a pixel-exact remake of the Mac's and the iPod's bitmap Chicago, kept crisp the same way at a sixteenth of the size, so sizes in multiples of 16 are exact (12 on a 3x screen is 4 device pixels a font pixel), and with no ellipsis of its own (a cut line's comes from the fallback); serif and italic are Instrument Serif, then UnifrakturMaguntia, Shrikhand, Special Elite, Bowlby One and Permanent Marker), `fallback: sans | serif | mono` (the kind of face a character the font lacks is drawn in, so a Japanese, Korean or Chinese title, or an accent a display face lacks, sits with the skin's own type: `sans`, the default, is the fallback described under `font`; `serif` draws it in the bundled serif where that has it and otherwise in the platform's serif, a Mincho for Japanese and a Myungjo for Korean, and `mono` in the bundled mono and then the platform's monospaced face, each such character set in whole cells of the font's figure width and centred in them, as a terminal sets a kanji in two, so a text in a monospaced font keeps its grid whatever face draws them; each at the nearest weight the platform has to the text's own, so a bold title falls back to bold; where the platform has no face of that kind for a character, as an iPhone has no Korean serif, it falls back as `sans` does; engine level 7), `glyphs`, a program run per glyph, `void item(int i, int n, out Glyph p)` setting `p.dy dx rotate scale alpha` and reading `c`, the glyph's character as a code point (engine level 29) (in a `frame` skin, an object of those as expressions of `i`/`n`), `shader` as its paint, `minSize`, the smallest it's set to show all of its words in its width and `lines` rather than cut them (engine level 36), `wrap`, how several lines break, `fill` (each as full as it goes, the default) or `even` (lines alike, so no last word sits alone; engine level 36), `sung` and `eachWord` for lyrics (see "Lyrics" in https://caldera.homes/music/skins/docs/language; engine level 36), `action` for what a tap on it does (any of a button's actions below but the play and queue keys, or `""` for nothing; the player's even in a repeat's item, so put a button round it to act on the entry; engine level 3): without one, as on the standard player, a text showing `{end}` switches it (`endFormat`), one showing `{title}`, `{artist}`, `{album}` or `{albumYear}` opens the player's menu, and any other does nothing |
| `spectrum`  | bars with peak caps                                                                        | `bars gap color`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `seek`      | the position; a real slider underneath                                                     | `color track vertical`; a transparent `color` and `track` leave the control for a skin that draws its own (Cassette's tape)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `volume`    | the player's volume; a real slider underneath (a mesh group's master when routed)          | as `seek`; `vertical` for a fader; `knob: true` for a knob you turn by dragging up and down (draw it from the `volume` signal)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `seekprint` | the track's loudness as a mirrored waveform, the played part lit; a real slider underneath. Drawn in the listener's seek bar style (`seekStyle`): the waveform, bars, or a line alone | `color track`; or draw your own from `seekprint[]` over a transparent `seek`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `button`    | an icon; a real button underneath                                                          | `icon action label color`, `shader` as its paint, `haptic: tap` for a light click on press, `sound` (as it goes down) and `soundUp` (as it's let go), each a WAV in the skin's package by path (`sounds/thock.wav`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `dial`      | its children; a real control over them that steps something as it's dragged             | `motion: ring` (the default: around the centre, a step per `detent` turns, 1/30) or `horizontal`/`vertical` (along it, a step per `detent` points, 12); `targets`, what it turns: `volume` (a 32nd of the range a step), `seek` (2s a step, previewed with `scrubbing` lit, sought on release), `rate` (in the listener's style: hate, unrated, love, or a star or half star) or `var:<name>` (one a step, within `min` and `max`), the first unless `select` names a variable whose value picks one (one target can be written bare, `"targets": "var:upAt"`, for a list of one, engine level 5; a name that isn't one of these is an error); `inner`, a ring's hole as a share of its radius (0.4); `haptic: tick` (one per step, a firmer bump at an end) or `none`; `sound` for each step and `soundEnd` at an end, WAVs in the skin's package by path; `label`; `reverse: true` to step it up the other way, dragged left along a horizontal strip, up a vertical one (which otherwise steps up dragged down) or anticlockwise round a ring, with a remote's left and right arrows and a sideways scroll following (for a scale that counts up to the left, as a lens's rings do; engine level 8). A tap anywhere on it reaches the button under the finger, so keys can sit on the ring; the desktop's scroll wheel turns it too. Draw the thumb from `dialAt`, a spin from `dialTurn` |
| `lyrics`    | the track's timed lyrics, following the song word by word, scrolled by hand and tapped to go to a line (engine level 36) | `size` (26), `weight`, `font`, `color`, `sung`, `align`, `wrap`, `gap`, `anchor`: see "Lyrics" in https://caldera.homes/music/skins/docs/language, which has the list it's made of |
| `repeat`    | its `item` (one node, with any children) once per entry of the play queue, or of the recommendations the Related tab finds, as a column unless the style says otherwise | `of`: `queue` (the default), `lyrics` or `words` (engine level 36: see "Lyrics" in https://caldera.homes/music/skins/docs/language), or `similarTracks` (tracks that sound like the one playing), `relatedTracks` (Related Tracks: rows of tracks each by one artist, the playing one's popular tracks then a row per similar artist) or `discoverTracks` (the same from outside the library, as Outside Your Comfort Zone lists them), all found while the skin is worn, or one of the skin's own lists of the library, `lists.<name>` (engine level 38: see "The library" in https://caldera.homes/music/skins/docs/language); the recommendations again on each track change, the rows shuffled each time as the tab shuffles them; `relatedTracks` and `discoverTracks` draw one track from each row, as the tab shows its cards, and with `group` (0 the first) that row's tracks, as swiping through a card does; a recommendation's entries start at the first, and its `play` key adds it to the queue as a tap in the tab does; an expression reads a list's length as `similarTracks.length`, `relatedTracks.length` (how many rows, an artist each) or `relatedTracks.1.length` (a row's), 0 until it arrives and for a track whose source has no recommendations (a streaming service's), so `when: "=relatedTracks.length > 0"` hides a section with nothing in it; `from`: `next` (the default: after the track playing), `current`, `start` (the whole queue), `previous` (the tracks before the one playing, the last played first, as Back To lists them), or a number of tracks from the one playing (`-2` with `count: 5`: two before it, it and two after), or an expression worked out each frame that gives that number (`"=queueAt > 0 ? -floor(height / 50.0) : -5.0"`: as many played tracks as a taller window has room for, then the playing one and everything after it, all in the queue's order; engine level 22); `count`, how many at most, a number or an expression worked out each frame (`"=ceil((stageW / 2 - 110) / 18)"`: as many spines as reach the edge of a stage it publishes, again as the window is resized; engine level 11) (every one there is without one, as many as the loaded queue holds: the host loads a window of the queue round the playing track, which can be shorter than `queueLength`, and `queueLoadedAhead` and `queueLoadedBehind` say how far it reaches). In the item, text reads the entry as `{item.title} {item.artist} {item.album} {item.duration}`, an `art` node shows its cover with `image: "item"` (fetched only for the entries drawn) and its artist's picture with `image: "itemArtist"` (its cover when the entry has none; no `focus: "face"`), and in a Listen Together room who added it, `{item.addedBy}` by name, `image: "itemAddedBy"` by picture (nothing without one) and `item.addedByMe` 1 when it was the listener (engine level 6), `item.byDj` 1 when a Guest DJ added it and `item.dj` which, by its id (`{item.dj}`; engine level 34), a button's `action: "play"` plays it (labelled "Play <title> by <artist>" unless the skin labels it), a button's `action: "menu"` opens its menu, as Up Next's ⋯ does (labelled "More for <title>"), `action: "playNext"` and `action: "addToQueue"` queue it (labelled "Play <title> next" and "Add <title> to the queue"; a recommendation added so, or from the app's Related tab, reads `item.added` 1 from then on, for a plus that turns to a check, engine level 26), and expressions read `item.index` (0 for the first drawn), `item.rel` (from the track playing: 1 the next, -1 the last played, 0 itself), `item.current`, `item.played` (1 before it), `item.sameAlbum` (1 on the playing track's album), `item.sameArtist` (1 by the playing track's artist), `item.rating` (0-10, -1 unrated), `item.similarity` (for `similarTracks`, how alike it sounds to the track playing, 0-100 as the Related tab's percentage shows it, -1 for any other list), `item.count`, `item.hovered` (true while the pointer is over the row's button; engine level 15), `item.swipe`, `item.swipeX`, `item.swipeArmed` and `item.held` (a finger on the row: see "A play queue"; engine level 35), `item.at` (where the entry is seen, in places from the playing track: `item.rel` at rest, and as the list moves, eased from its old place to its new one along the repeat's `animate`, `2.0` to `1.0` over its seconds; one arriving comes in from a place past the end, `3.0` to `2.0`, and one gone goes on out, `-2.0` to `-3.0`; engine level 18), and for an item that waits for its pictures (`waitFor`), `item.ready` and `item.appear` (engine level 12). `order: "reversed"` takes the entries it picks last first (engine level 22): `previous` oldest first, so played tracks read in the queue's order, and `next` furthest first; they're laid out, painted (a later one over an earlier where they overlap, so the nearest is on top in a cover flow's wing) and numbered (`item.index`) in that order, while `item.rel` and `item.at` still count from the playing track (`"forward"`, the default, as picked). `swiped` is how a queue row swiped out of it looks: `"standard"`, the default, draws the standard player's look behind it, and `"none"` fades the row with nothing behind it; an item that reads `item.swipe` or `item.swipeX` draws its own, and gets neither unless it says `"standard"` (engine level 35). `crossfade: false` shows a place's new entry at once rather than crossfading from the one it showed, for entries that visibly move from place to place (a cover flow). `animate` (engine level 18) is how its entries move as the list does (the queue moving on a track, an item put in or taken out): over `seconds` (0.3) along `ease` (`"inOut"`, the default, `"linear"`, `"in"`, `"out"`, or a cubic Bezier `[x1, y1, x2, y2]` as CSS gives one), an entry that stays glides from its old place to its new one (`move`), one that arrives slides in from past the edge the rest moved away from and fades in (`enter`), and one that goes slides on out past the other edge and fades away (`exit`); `enter` and `exit` are each `true`, `false`, or `{"fade": true, "from": "auto"}` (`"to"` for `exit`), the slide `"auto"` (the way the rest moved), `{"x": …, "y": …}` in points, or `false` for none; `"animate": false` turns it all off. A repeat whose item reads `item.at` places its entries itself: nothing is glided, its entries are worked out again every frame while they move (so a turn, size or haze worked out from `item.at` follows), one arriving fades in as it comes, and one that goes is still drawn by its item, at its `item.at`, as it fades away. The repeats of one list that read `item.at` move as one: an item passing from one to another (from a cover flow's wing to its middle) moves there by its `item.at`, neither arriving in the one nor leaving the other, along the curve of the first of them. A move a swipe showed (`queueSwiped`) moves `item.at` back with `queueOffset`, on the same frame, so `item.at - queueOffset` doesn't jump and nothing slides twice. An entry whose item waits for its pictures, moving between them with its pictures already in, doesn't wait for them again. An item whose own `translateX`, `translateY`, `opacity` or `scale` (while it doesn't turn) its program works out keeps its picture as those change: they're applied as it's drawn, so a list can slide, grow or fade its entries for free. An `image: "item"` or `image: "itemArtist"` node can say how large it draws the entry's picture with `imageSize` (points), when an expression rather than its style sets that; the queue's pictures are fetched at the largest size any item asks for. Holding its play key (or right-clicking it on the desktop) opens the entry's menu. A node in the item can be shown by an expression (`when: "=…"`), worked out for each entry: `"=item.addedByMe"` shows a "Your pick" only in the listener's own entries, `"=listenTogether > 0"` a picker's picture in every entry while in a party, and an entry is laid out without the node where it doesn't hold, and again when that turns over (engine level 19; before it, use `opacity`, or hide a whole repeat with `when` on it or a box round it). A `when` in an item turns at once: it takes no `animate`. Each entry is laid out and drawn once into a picture and drawn again only when its entry or a signal its item reads changes, so a list over a moving background costs nothing while the queue stands still. An item holds `box`, `art`, `text`, `shader`, `icon`, `path` and `button` nodes |
| `rating`    | the track's rating (a queue entry's, in a repeat's item) in the listener's style: five stars, half stars, or a heart for a loved track; nothing unrated (engine level 16; see https://caldera.homes/music/skins/docs/language) | `for`: `album` or `artist` for theirs rather than the track's (engine level 38), `color`, `track` (the unlit stars; the colour at a quarter without it, so `current` and `hovered` blocks recolour both), `size` (9), `gap` (2); its `style` lays it out. Use it in place of a `when: stars` box and a `when: love` heart for a rating that's only shown |
| `spinner`   | the standard player's activity arc, turning, for a wait of any kind; it turns while it's shown, so give it a `when` (`"=buffering"`), and hidden it costs nothing (engine level 33) | `color` (the theme's ink: white when `dark`, else black), `size` (22, square), `strokeWidth` (a ninth of its size, 1.5 at least), `rotate` (`=realTime * 1.1`); its `style` lays it out |
| `icon`      | any of the app's own icons, by the name `Icon.tsx` uses (every name is in https://caldera.homes/music/skins/docs/icons.json; ⋯ is `more`), or `source`: where the track comes from, a music service's logo, whole and centred in the node by its own outline (so a 13-point node draws any service's mark 13 points tall), drawn in its colour, and nothing for a track without one | `icon color`, `shader` as its paint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `particles` | `count` (up to 2000) dots, squares, lines, icons or shapes                                 | `shape: circle square line icon path` (`path` takes `d` and `viewBox`, as a `path` node, and draws each particle as that shape; paths and icons are drawn all at once from one picture, so hundreds cost little), `particle`, a program run per particle, `void item(int i, int n, out Particle p)` setting `p.x y x2 y2 size alpha color rotate` (x and y 0-1 across the node), reading the node's size in points as `nw`/`nh` and its place in the skin as `nx`/`ny`, with `carry` declaring what passes from one particle to the next (in a `frame` skin, an object of `let` statements and those as expressions), `shader` as their paint. `persist: true` gives each particle a memory: its `carry` variables (in a `frame` skin, every variable its program sets) are still its own the next frame, so a particle can carry a position and a velocity and move by physics (fall, bounce, settle) instead of by a formula of time. Such a node is drawn again while any particle is still moving                                                                                                                                                                                                                                                                                                                                                               |
| `path`      | SVG path data, fitted to the node                                                          | `d viewBox fit(contain/stretch)`; `fill`/`stroke`/`strokeWidth` paint the path, trimmed to `trimStart..trimEnd` (0-1 along it); `shader` as its paint                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `post`      | its children, offscreen, through `shader`                                                  | the shader samples them as `uniform shader content`: a post-process (glitch, refraction, CRT) for everything inside                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `feedback`  | its last frame, zoomed/spun/faded, under its children                                      | `decay zoom spin`, or `warp` (per-point motion, below), or `shader` with `previous` (its last frame; in its shader `image` is still the cover, as everywhere, and the children are drawn on top of what it returns, not given to it); `settle: 3` holds its last frame once 3 seconds have passed since anything it reads last changed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `widget`    | the player's own component, always above the canvas                                        | `widget`: `poster seekbar titles codec controls volume buttons rating` (`rating` is the player's own rating control, in the listener's style), and for a layout that mirrors the standard player at tablet and desktop sizes `titlesCentered controlsExtra buttonsCompact queue`; and `grabber` (engine level 23), the short pill a phone's or tablet's player is pulled down by, in the app theme's faint colour as the standard player draws it: placed, it's drawn there, rather than floated over the top of the skin, the app's place for it otherwise (nothing on the desktop, which has none). The widget follows the app theme, as a skin that does should; a skin with a look of its own, light or dark whatever the theme, draws its own grabber in its own colours (a short pill a point below the status bar: a box with `safe: "top"`, positioned absolutely across the top), or wants none, and says `"grabber": false` at its top, and the app draws none (and since the desktop has no grabber, a skin's own reads `hasGrabber`, 1 where the player is pulled down by one, a phone's or tablet's, and 0 on the desktop and in a Plexamp too old to say: `when: "=hasGrabber"`)                                                                                                                                                                                                                                                                                                                                                                                                             |

`{trackNumber}` is the playing track's number on its disc and `{discNumber}` its disc's, as bare numbers ("7", "2"), each empty when the server doesn't know it (a radio, a music service's track without one); `[Disc {discNumber} · ]{trackNumber}` drops the disc where there's none, and a program reads them as `track.number` and `track.disc`, 0 when not known (engine level 31; an older Plexamp leaves both empty). `{albumYear}` is the album as the player shows it, "Album (1997)", and `{year}` the year alone; both follow the Show Year setting, so with it off (or no year known) `{year}` is empty and `{albumYear}` is just the album. `{label}` is the album's record label, as the album page shows it (Plex's studio), empty until it has been fetched and for an album without one; Plexamp fetches it only for a skin that shows it. `{guestDjName}` is the Guest DJ that's on, by the name the player's own menu gives it (DJ Gemini), empty with none on and in an app older than engine level 39; a program tells which it is by `player.guestDj`.

**Links** (engine level 31). A text with `"links": true` makes the playing track's fields in it links, as the standard player's lines are: each credited artist in `{artist}` opens that artist's page, `{title}` and `{album}` the album, `{year}` that year's albums, and in `{albumYear}` the album and the year each their own (the year stays plain for a music service's track, which has no albums by year to open). The words between credited artists (" & ", " feat. "), the template's own words and every other field stay plain: a tap there does the text's `action` (by default, the menu). A hold, or a right-click on the desktop, anywhere on the text opens the player's menu. A text with links holds still while the pointer or a TV remote's focus is on it, so a name is never chased; let go, it waits its `scrollPause` and goes on from where it stopped, and the remote's focus on a link slid out of sight slides it just far enough to show it. On a TV each link is a key of its own that the remote's focus moves between, and is at least 24 by 16 points to it. Without credits from the host (a server that doesn't keep them, or an older Plexamp), `{artist}` is one link to the track's artist. Only the playing track's: a text in a repeat's item can't have links (put a button round the row). The look is the standard player's unless the skin says otherwise, `"links": {"chip": "#ffffff22", "radius": 4, "pad": 2, "color": "#ffffff", "hoverColor": "=lit", "joinOpacity": 0.6}`, each a value or an expression: `chip` the fill behind the link the pointer or the focus is on (the text's colour at 0.12 unless given, `"none"` for none), `radius` its corners (4), `pad` how far it reaches past the link's glyphs (2), `color` a link's colour and `hoverColor` the hovered one's (the text's own unless given), `joinOpacity` the joining words' opacity against the links' (0.6). On the desktop a link asks for the pointer cursor. Beyond that, a `glyphs` program reads `link` (each glyph's link, from 1, 0 for plain words) and `linkHovered` (1 while that link is hovered or focused), to lift, colour or move just the hovered name its own way.

Actions: `rateAlbum` and `rateArtist` (as `rate`, for the playing album and artist: `rateAlbum:8`; engine level 38), `open` (a library list's entry's page; engine level 38), `toggle prev next nextAlbum shuffle repeat` (held, as the player's own: `toggle` stops, `next` skips to the next album), `skipBack skipForward` (back or on by the listener's skip times, `skipBackSecs` and `skipForwardSecs`, as the player's skip keys do; the icon font has `track-skip-back-alt` and `track-skip-forward-alt` to set the seconds in, and `track-skip-back-10` and `track-skip-forward-30` with the defaults drawn in), `rate` (one key that steps the rating in the listener's style: love, hate and unrated; or one more star, or half star, each press, clearing after five) and `rate:<n>` (sets a rating of n, 0-10, or clears it when it's already n: a star key per rating), `speakers` (as the stock player's speaker button: a Caldera player's multiroom picker, or the network speakers the device can play through; only while `mesh`), `eq` (the equalizer on or off, with its bands as the listener last set them; light the key with the `eq` input. It's a Plex Pass feature in Plexamp, which offers Plex Pass to a listener without one rather than turning it on), `cast` (where to play, as the stock player's cast button; held on iOS, the AirPlay picker, as it does), `menu` (the player's ⋯ menu), `queue` (scroll down to it), `room` (the Listen Together room's own menu: inviting, its guests and people, ending or leaving it; nothing outside a room, so give its key `when: "=listenTogether > 0"`), `dj` (the Guest DJ picker, as the stock player's DJ button; nothing on a server too old for it), `mute` (silence the player, and again for the volume it had; `volume` reads 0 while muted), `signalPath` (the whole signal path, file to DAC, as the standard player's quality light opens it), `showAlbum` and `showArtist` (the playing track's album or artist page, as the player menu's Go to Album and Go to Artist open them, closing the player: a button round the album or artist line, which a remote's focus reaches too; nothing for a track without one, and an older Plexamp ignores them), `endFormat` (switch the time's end between the time left and the whole length, as a tap on `{end}` does) and `close` (out of the full-screen player: a key with a down chevron, in the skin's own style; a skin without one gets the desktop's small round close button in its top right corner instead, so leave that corner clear),
`flip:<var>`, `set:<var>=<n>`, `cycle:<var>=<n>` (steps the variable through 0, 1, … n - 1 and round again, for one button that walks through several layouts or colour schemes; the skin's own variables, which it keeps: whatever a button flips, sets or cycles is still that way after
closing the player, restarting the app or wearing another skin and coming back, and the rest of its variables carry on when the
player reopens or the phone turns, starting afresh on a cold launch or once the skin is edited). Give a skin a `menu` button unless it places the `buttons` widget: the menu
is where the skin picker lives, so without one there is no way back out.

In the skin language a switch of the skin's own is better a `state` that an `onTap` handler changes, on a node with
`"role": "button"`, than a `flip:` key. A handler asks the player for what a key's action would do with `skin.play()`,
`skin.pause()`, `skin.toggle()`, `skin.next()`, `skin.previous()`, `skin.nextAlbum()`, `skin.shuffle()`,
`skin.repeat()`, `skin.seek(seconds)` and `skin.setVolume(level)`, and for a haptic with
`skin.haptic("tick" | "thud" | "select")`, or a choice of them (`hard ? "thud" : "tick"`, engine level 16). Only a
handler can: a skin acts on the player only in answer to the listener, and an action whose control the player won't
take just now does nothing. A `state` that a key or a setting sets is kept as `flip:` keeps it.

**The library, screens and two fingers** (engine level 38). https://caldera.homes/music/skins/docs/language explains them, under "The library"; these
are the keys, by what carries them.

| On | Key | |
|---|---|---|
| the skin | `lists` | the lists it shows, by name: `of` (`albums`, `artists`, `tracks`, `styles`, `genres`, `moods`, or several, the first with anything in it), `by` (`track`, `album`, `artist`, `picked`; `track`, and several, from engine level 40), `similar` (`album`, `artist`), `sort` (`added`, `played`, `title`, `year`, `rating`, `plays`, `random`) and `when`, an expression, to load it |
| the skin | `screens` | its pages over the player, by name: `seconds` they take to come and go, `opens` (a list whose first entry is picked as the page opens) and `opensWhen`, an expression, for when it does |
| any node | `screen` | the screen it belongs to: left out while that's away, and its keys pressed only while it's up |
| any node | `when: "touch"`, `"!touch"` | only on a phone or tablet, or only elsewhere |
| any node | `pinch` | `true` takes two fingers, for `onPinch` and `onPinchEnd` |
| any node | `stretch` | how many times wider it's drawn, before its `rotateY` |
| a repeat | `of: "lists.<name>"` | that list's entries, from its first unless `from` says |
| a repeat of a list | `browse: true` | scrolls it, however long, a page loaded as the listener gets there; its entries one size, with no `from` or `count` |
| any other node | `browse: "lists.<name>"` | a finger, wheel or trackpad on it moves that list, whose entries the skin places by `item.at` |
| that node | `step`, `axis`, `snap`, `start`, `inset`, `picks` | points an entry (a number or an expression); `"x"` (the default) or `"y"`; `false` to stop anywhere; `"current"` to begin at the one playing; an expression, how many entries short of each end it stops; `true` for a swipe to pick the entry it stops at |
| a `drag` node | `axis` | `"x"` takes only sideways drags, leaving the rest to a list under it |
| any node | `dragScroll`, and `thumb` on its child | a scroll bar for the list named, and the part of it that shows where the list is |
| a `rating` node | `for` | `"track"` (the default), `"album"` or `"artist"`: whose rating it shows and sets |
| an `art` node | `image: "picked"` | the cover of what's picked |

Actions: `pick`, `open`, `play`, `playNext`, `addToQueue` and `menu` on an entry's key; the last five with `:picked` for
what's picked; `show:<screen>`, `back` and `unpick`; and `rateAlbum` and `rateArtist`. A handler has `skin.show("library")`
and `skin.back()`.

| Input | |
|---|---|
| `lists.available` | 1 when the app can supply lists for the playing track |
| `lists.<name>.state`, `.progress`, `.loaded`, `.length` | -1 not asked for, 0 loading, 1 ready, 2 empty, 3 can't be had; how far along, 0 to 1; how many are here; how many there are |
| `lists.<name>.current`, `.picked` | where the one playing is, and the one picked; -1 for neither |
| `lists.<name>.at`, `.moving`, `.scroll`, `.page` | where a browsed list has got to, in entries; 1 while it moves; how far along it is and how much of it shows, 0 to 1 |
| `screens.<name>.up`, `.shown` | 1 once it's asked for; 0 to 1 as it comes |
| `picked.depth`, `picked.kind`, `item.kind` | how many picks deep; and what one is: 1 an artist, 2 an album, 3 a track, 4 a style, genre or mood |
| `item.year`, `item.tracks` | an entry's year, and how many tracks it has |
| `album.discs`, `album.tracks`, `album.duration`, `album.year`, `artist.albums` | the playing album's and artist's, 0 until they're known |
| `album.rating`, `artist.rating` | 0 to 10, -1 unrated |

A text has `{pickedTitle}`, `{pickedArtist}` and `{pickedYear}`. An entry's picture is for an `art` node: its address reads
as nothing in a text.

**Transport controls.** A key whose action is a transport control, `toggle` (play and pause), `prev`, `next` or `nextAlbum` (next), `skipBack` or `skipForward` (seek), `shuffle`, `repeat`, `playNext` or `addToQueue`, and a `seek` or `seekprint` bar or a dial that turns only `seek`, follows whether the player takes that control (`nextControl` and the rest above), with nothing in the skin: hidden, it leaves the layout as a `when` would, so its row closes up; disabled, it stays where it is, drawn at 0.35 of its opacity, and a tap on it does nothing (a disabled seek bar or dial isn't dragged). A key that reads `disabled` in its own expressions or its shaders' uniforms, as it reads `pressed` (1 while its control is disabled, in the key and everything inside it), draws its own disabled look instead and isn't faded: `"opacity": "=disabled ? 0.2 : 1.0"`, or a shader uniform that greys it. `keepPlace: true` on a key keeps it where it is when its control is hidden, drawn disabled instead, for a skin whose keys are part of the object it draws (a camera's, a deck's), where a missing key would leave a hole; `disabled` is 1 then while it's hidden too. A queue `swipe` moves tracks only the way whose control, `previousControl` or `nextControl`, is 0, and a queue entry's `play` key is inert while `nextControl` is 2, hidden (the entry still shows, as its key is often the whole row; its `menu` key stays). While it's 1, at the queue's end, every entry can still be played. An entry's `playNext` and `addToQueue` keys follow their own controls in any repeat: hidden, they leave the entry's layout; disabled, they're inert, but not faded (an entry is drawn once and kept) and they don't read `disabled`. An engine before level 6 shows every key and the player refuses what it won't take, so a skin needs nothing new to work on both; reading `disabled`, `keepPlace` or the inputs needs level 6. From engine level 24 the player's own keys follow the same way, `speakers`, `cast`, `room`, `dj`, `menu`, `eq`, `mute`, `signalPath`, `showAlbum`, `showArtist` and `queue`, each by its own control (`djControl` and the rest above): a player without Guest DJ hides `dj`, one with no album pages hides `showAlbum`, and the row closes up. An older engine shows them and the player does nothing with a key it has nothing for, so a skin needs nothing new for this either.

Inputs, which a skin reads and never writes. In the skin language each has its own type, which the table of every
input in https://caldera.homes/music/skins/docs/language (Inputs) gives: most flags are `bool` (`playing`, `beat`, `lossless`, `buffering`…), most
counts and choices `int` (`queueLength`, `rating`, `listenTogether`, `artId`…), the palettes `color`, everything else
`float`, but some flags are floats (`scrubbing`, `dialTick`, `awake`…) and `bitDepth` is an `int`, so go by the table;
and nothing converts by itself, so `"opacity": "=float(playing)"` and
`when: "=queueLength > 0"`. In a `frame` skin every one is a number. `time dt frame progress position duration playing width height`, `position` (seconds into the track, moving on smoothly between the player's reports of it, and held at the finger while the seek bar or seekprint is dragged), `duration` (the track's length in seconds, 0 until it's known) and `progress` (`position / duration`, 0 to 1, and 0 while the length isn't known), `tiltX tiltY` (the phone
tipped away from how it's being held, -1 to 1, x right and y down; it settles back to 0 over a few
seconds, and is zero on the desktop), `volume` (0-1, the level a volume control shows), `changed` (seconds since the track changed, from 0 when the skin goes on, on the wall clock, so a transition on a skip finishes even while paused), `time` and `dt` (these run on the skin's clock, which winds down to a stop over 0.4s when the music pauses and back up when it plays), `realTime realDt` (the same on the wall clock, which never stops: drive motion that belongs to the music, a spinning record or a drifting background, from `dt`, so it comes to rest with it, and what answers the player, a cover that unblurs on pause or a transition that should finish, from `realDt`; `sharp = skin.ease(playing ? 0.0 : 1.0, 8.0)`, which eases on `realDt`. Once such an ease settles the skin stops redrawing, so it costs nothing while paused), `mesh` (1 while a `speakers` key has somewhere to go: a Caldera player, whose rooms can be routed, or network speakers (UPnP, Sonos) the device can play through; 0 otherwise; show a `speakers` button with it) and `rooms` (how many rooms it's playing to, as its speaker picker has them on: 1 for one room, 2 or more for a multiroom group, and 0 with none on or for a player that isn't a Caldera player, so `=rooms > 1` lights a skin for a group; engine level 3), `casting` (1 while the music plays somewhere other than here; light a `cast` button with it, as plainly as the player's own does, which fills its screen: a change of opacity alone is too subtle to see), `dj` (0 no Guest DJ, 1 one is on, 2 the track playing is one it chose; light a `dj` button with it, as the player's own DJ key lights), `repeat` (0 off, 1 the track, 2 the queue) and `shuffled` (1 or 0), to light their keys, `eq` (1 while the player's equalizer is on, for an `eq` key; engine level 3), `seed` (0-1, the same for a track every time it plays and different between tracks: with `progress`, for pages that build up over a track and differ from track to track), `plays` (how many times the track has been played before, from the server), `dark` (1 while the app's theme is Dark or Black, 0 in Light or White, so a skin can follow it), `remote` (1 while the music plays on a Caldera node elsewhere and the analysis comes from its stream), `quality` (the signal path's grade from a Caldera player that publishes one, Roon-style: 0 none, 1 lossy, 2 high quality, 3 enhanced, 4 lossless; leave the skin as it was at 0) and `qualityColor` (its colour, for the light or dark page, packed as an opaque ARGB number, 0xff000000 plus the RGB, and 0 with no grade), `source` (where the track comes from: 0 the server being browsed, 1 another of the listener's own servers, 2 a shared server, 3 a music service; `when: "=source > 1"` shows a badge only where it matters, and leave the skin as it was at 0), `sourceImage` (what there is to draw it with: 0 nothing, 1 a logo for `icon: "source"`, 2 a picture for `image: "source"`; a service has a logo, a shared server's owner may or may not have a picture, so a skin falls back to `{source}` alone) and `sourceImageId` (goes up by 1 on the frame that changes, as `artistArtId` does, since an owner's picture arrives late), `scrubbing` (1 while the seek bar is being dragged, once the finger has moved, when the position shown is the finger's; the engine's own seek bar and seekprint lighten their played part then, as the player's do), `seekTap` (1 for the one frame after the seek bar or seekprint is tapped rather than dragged, which seeks there too: flash something on it, as `beat` does on a kick), `dialAt` (where a dial's finger is: turns clockwise from the top on a ring, 0-1 along a strip), `dialTurn` (its steps so far, fractional), `dialTouch` (1 while it's held), `pressed` (in a `button` and everything inside it, the button's own: 1 from the moment a finger or the pointer goes down on it until it's let go, dragged away from or cancelled, or the player is hidden; it's set before the button's action fires and drawn at once, paused or not, and shows for a tenth of a second at least, so a quick tap lights its key too, so a key can light or sink as it's held: `"uniforms": {"down": "=float(pressed)"}` on its shader, `"opacity": "=0.6 + 0.4 * float(pressed)"` on its icon. A button inside another reads its own; outside any button `pressed` is an ordinary variable, and in a repeat's item it stays 0. A remote's select or the keyboard still presses the button without it. Engine level 3), `dialTick` (1 for the one frame after each step) and `dialDir` (+1 or -1, the way the last step went), `dragging dragX dragY dragStartX dragStartY dragU dragV dragVX dragVY dragEnd` (a finger holding a node with `drag`: see `drag`; engine level 9), `battery` (the device's charge, 0-1), `charging` (1 while it's plugged in, charging or full) and `hasBattery` (1 when the device has a battery and says how full it is; 0 on a desktop, a TV or a simulator, and in an app too old to say, where `battery` reads 0 too, so `when: "=hasBattery"` shows a gauge only where there's a charge to show and the skin draws something else elsewhere; engine level 10), `hasGrabber` (1 where the player is a sheet pulled down by a grabber, on a phone or a tablet, and 0 on a desktop or a TV, so a skin that draws its own grabber, `"grabber": false`, shows it only where it works: `when: "=hasGrabber"`; engine level 25), `queuePosition` and `queueLength` (where the track is in the queue, from 1, and its length; both 0 for a radio or an endless queue, so `=queueLength > 0` shows a "4 of 22" only when there is one), `queueLoadedAhead` and `queueLoadedBehind` (how many of the queue's entries the host has loaded after the playing track and before it, which a `repeat` of the queue can reach: the host's window, which can be shorter than `queueLength`; 0 and 0 with nothing playing; engine level 5), `artAspect` (the cover's width over its height: 1 square, 1.14 for a 1677×1465 scan, under 1 for a tall booklet; 1 without a cover) and `artistAspect` (the artist's picture's, often wide; the cover's when there's no picture), `artistFaces` (how many faces matter in the artist's picture, the band and not the crowd behind it; 0 for none; found with Vision on iOS and the Mac, ML Kit on Android and SeetaFace on Windows and Linux, so a picture can differ a little between them) and `artistFaceX artistFaceY artistFaceW artistFaceH` (the biggest face's box, 0-1 across and down the picture from its top left; all 0 without one), which change on the frame `artistArtId` does, as the host holds a new picture back until its faces are known too (finding them takes under a second on the phones and the Mac and up to a few on Windows and Linux; the host waits 5 seconds at most, then shows the picture and the faces follow when they come), `sampleRate` (Hz, 44100, or 2822400 for DSD64), `bitDepth` (16 or 24, 0 for a lossy file), `bitrate` (kbps, what's actually playing), `channels` (2 for stereo) and `lossless` (1 or 0), each 0 when unknown, for `=bitDepth >= 24` or `=lossless`, and in a style `"aspectRatio": "art"` gives a box the shape of the picture it shows (an `image: "artist"` node the artist's) (with `contain`, the largest box of that shape that fits), laid out again when a cover of another shape arrives,
`opens` (goes up by 1 each time the player view becomes visible: the player opening, the app coming back to it from the background, a desktop window restored with it showing; nothing else changes it, so it keeps no skin awake. For a skin that snaps to where it should be rather than animating across an open: `if (skin.changed(opens)) x = target;` before it eases), `artId` and `artistArtId` (go up by 1 on the frame the cover, or the artist's picture, becomes another picture; a track without a cover counts, two tracks sharing one don't; the picture's colours and shape, `art0`…`art3 artAccent artAspect` or the `artist` ones, change on that same frame, never one picture's colours with another's picture: the host holds a new picture back until its colours are in too), `artCurrent` and `artistArtCurrent` (1 when the cover, or the artist's picture, is the playing track's; 0 from the moment the track changes until its own has come, while the last one stays up: show what only fits this track, a sharp copy of the cover say, while it's 1), `awake` (1, or 0 once the listener has left the player alone, no touch, pointer, key, scroll or dial, for their Hide Skin Controls time, Settings › Experience › Skins; Never, the default, keeps it 1. It wakes on input, when `opens` goes up and when the app comes to the front; on the desktop it sleeps as soon as the window loses focus. A skin whose file mentions `awake` gets tap-to-wake: while it's 0, the first press anywhere only wakes it, so no key, seek bar, dial or title fires and no seek drag starts; on the desktop moving the pointer over the window wakes it first. Skins that don't read it keep every press), `nextSameAlbum` (1 when the queue's next track is on the playing track's album: album playback, where an "up next" has nothing to say), `queueMoves` (goes up by 1 each time the track playing moves to another entry of the queue, on the very frame the repeats' entries move; in a skin that lists no queue, which hosts hand no entries, when `queuePosition` changes) and `queueStep` (how far it moved then: 1 the next, -1 the one before, 0 when it can't tell), to turn a queue drawn as a flow the right way and in step with its entries: `if (skin.changed(queueMoves)) { dir = sign(queueStep); t0 = realTime; }`; `queueOffset` (how far a `swipe` has pushed the queue, in entries: 1 the next track's place, -1 the last's, 0 at rest; it springs to the track it's let go towards, and when the queue moves there it moves back by that entry on the same frame, so `item.rel - queueOffset` never jumps), `queueDrag` (1 while a finger is on it) and `queueSwiped` (1 when the last move was one a swipe made, and so already showed: `dir = queueSwiped > 0.0 ? 0.0 : sign(queueStep)` doesn't slide it again), `skipBackSecs skipForwardSecs` (the listener's skip times in seconds) and `skipShown` (1 when the player would show its own skip keys: a podcast, an audiobook, or Music Quick Skip on; `when: "=skipShown"` on a skip key), `listenTogether` (0 not in a Listen Together room, 1 hosting one, 2 listening along to someone else's; engine level 6), `roomState` (how the room is going, for an icon or a colour: 0 well, or not in one, 1 waiting, the host's player held up and the room with it, 2 catching up, this player loading its way to where the room is, 3 away, paused just for the listener, whose play rejoins, 4 reconnecting, the room's connection lost; `{roomStatus}` says it in words; engine level 6), `roomListeners` (how many are listening along to the room, 0 outside one: a host's badge, `when: "=roomListeners > 0"`, shows only once someone has tuned in; engine level 6), `roomMode` (what kind of room it is, which never changes while it lasts: 0 not in one, 1 a session, where guests add songs and can pause and skip, 2 a jukebox, where they add songs, 3 a broadcast, where the host plays their own music and the rest only listen; no track in a broadcast has an adder, so a skin shows who's broadcasting instead, `when: "=roomMode == 3"` round the host's picture and the word; engine level 27), `roomHostImage` (1 when there's a picture of the room's host, for `image: "roomHost"`; engine level 27), `roomListenerFaces` (hosting, how many of the first people listening have a face for `image: "roomListener1"` to `"roomListener4"`, 0-4: the first few of `roomListeners`, 0 when no one's listening or the listener isn't hosting; engine level 28), `buffering` (1 while the player means to play but is waiting on audio, starting a track, after a seek, or on a slow connection; `playing` is 0 meanwhile, so the clock and position hold still. A play key shows it as the standard player does with `"buffering": "spinner"` on the key: its glyphs, the `icon` and `path` nodes in it, fade out while buffering and a `spinner` in the first one's colour and the largest one's size turns over the key's middle (engine level 33; from 32 to 33 the engine put it on every play key unasked, and `"spinner": false` kept a key's glyphs). For a look of your own, a `buffering` block on any node and a `spinner` wherever it goes, or the input in an expression. Either way a screen reader calls the play key "Buffering" while it lasts. `playing` is the audio moving, not what the key does: a press while buffering stops the player, so a key that shows pause for it reads `playing || buffering`; engine level 6), `addedByImage` (1 when there's a picture of who added the playing track to the room's queue, for `image: "addedBy"`) and `addedByMe` (1 when the listener added it themselves; both engine level 6), `partyGuests` (how many guests a Listen
Together party has, 0 outside one) and `partyQr` (1 when the app has handed over the party's QR code, which an `art`
node draws with `image: "partyQr"`, drawing nothing without one), with the party's name and status as the texts
`{party}` and `{partyStatus}` (the status already in the listener's words, "3 here"): the engine draws no party header
of its own, so a skin that shows the party draws it, at the top of its queue say (all engine level 17), `beside` (1 when
the listener would rather have the play queue beside the player) and `queueAt` (where it's laid out: 0 below, 1 right,
2 left; both engine level 17), `playPauseControl previousControl nextControl seekControl shuffleControl repeatControl playNextControl addToQueueControl` (whether the player takes each transport control, and the queue's two adds, just now: 0 it does, 1 it's disabled, shown but refused, 2 it's hidden, refused and not shown, as the player's own keys are while following someone else's Listen Together room, where play next is hidden too and add to the queue adds to the room, on your turn, or both are hidden in a room that only broadcasts; 0 in a host that doesn't say; the keys standing for them follow on their own, see "Transport controls" below, so read these only for what else should follow, a label or a gesture; engine level 6), `speakersControl castControl roomControl djControl menuControl eqControl muteControl signalPathControl showAlbumControl showArtistControl queueControl` (the same for the player's own keys: 2 for one the player has no such feature for, as a desktop without Guest DJ hides `dj`, 1 for one it can't use just now; 0 in a host that doesn't say; their keys follow on their own as the transport's do; engine level 24), `lyricsOn` (1 while the listener has the lyrics up, which a `lyrics` key changes and the app remembers), `lyricsControl` (0 when the track has timed lyrics to show, 2 when it hasn't, its key hidden; both engine level 37), `volumeControl` (the same for a volume control: 2 when the listener turned it off in the app's settings, or the player's volume can't be set from here. Nothing hides on its own for it, as a knob may be part of how a skin looks; one that follows it says `when: "=!tv && volumeControl < 2"`; engine level 34), `tv` (1 on a TV), `idle` (whole seconds since the listener last did anything, on the wall clock, so it counts on while paused, unlike `time`; for a skin that changes over long stretches left alone: `side = mod(floor(idle / 600.0), 2.0)` moves something to the other side every ten minutes), `pull` (how far, in points, the player is pulled down past its top while it rubber-bands, 0 at rest, and negative while it's pushed up past the end of a below tree),
`bass mid treb` (1 = that band's long-run average, up to 4) and `bass_att mid_att treb_att` (smoothed),
`rating` (the track's rating, 0-10 as the player keeps it, -1 unrated: two a star, or 10 loved and 1 hated) and `ratingStyle` (how the listener rates: 0 love or hate, 1 five stars, 2 half stars), so a skin draws its own control in the right style (the icon font has `star-empty star-half star-full star-broken` for it), `seekStyle` (the listener's seek bar style in the player's settings: 0 smooth, 1 bars, 2 line; a skin that draws its own seek bar can follow it if it likes, a line alone for a listener who'd rather not see the loudness to come, and the engine's own `seekprint` does; engine level 13), `muted` (1 while the player is muted: its mute key, the stock one or a skin's `mute`, put the volume aside, so a skin draws its muted look even at a volume the listener had dragged to 0, and tells the two apart; engine level 15), `vol vol_att` (their mean), `beat` (1 for one frame on a kick), `bass_beat mid_beat treb_beat` (1 on a frame where that band jumps over its short-term average; hold it as a glow in the program, `bb = skin.decay(bass_beat ? 1.0 : 0.0, 0.85)`, since a single frame is too brief to see), `art0`…`art3` (the cover's palette, as colours) and `artAccent` (its accent, as the player picks it for its seekprint: the most vivid colour, kept readable), `artist0`…`artist3` and `artistAccent` (the same from the artist's picture, or the cover's when the artist has none), `spectrum[0..63]`, `peaks[0..63]` (the display spectrum, log-spaced, for bars), `peakmax` (the loudest of `peaks` this frame: ease a reference towards it, `ref = skin.decay(peakmax, 0.996)`, to draw bars that keep their shape), `seekprint[0..63]` (the track's loudness along its length, 0-1, flat until it loads), `waveL[0..575] waveR[0..575]` (the newest audio, -1 to 1, aligned frame to frame so a scope holds still; plot one against the other for an XY scope), `fft[0..511]` (the linear spectrum, 0-1, about 43 Hz a bin). `levelL levelR` (each channel's RMS level since the last frame, linear with 1 full scale, before the listener's volume, so a meter reads the music rather than the volume knob; 0 paused. For a VU meter, take decibels, `8.686 * log(levelL)`, put 0 VU at Plexamp's leveled loudness, 14 dB below full scale, and give the needle its own ballistics, a spring that settles in about 300 ms), `overload` (1 on a frame the output overloaded, after the listener's volume: the limiter loudness leveling turns on was acting, or without it a sample reached full scale, so turning the music down clears it; hold it as a lamp, `lamp = max(lamp - dt * 1.5, overload ? 1.0 : 0.0)`). The waves and `fft` are scaled to the music's recent peak, so they fill their range whatever the track's loudness or the volume; `vol` and the levels carry the loudness.
The bands, beats, waveform and `fft` come from the analyzer Plexamp's MilkDrop visualizer uses, run over what's playing (bass 0-250 Hz, mid to 4 kHz, treble to 20 kHz), so they read as they do in a MilkDrop preset. Like every visualizer, they're held back by the output's latency so they land with what's heard. `fft` is MilkDrop's own spectrum: 576 samples (13 ms at 44.1 kHz) under a Hann window, zero-padded to a 1024-point transform, so its 512 bins are about 43 Hz apart but each is about 77 Hz wide. A semitone only gets a bin to itself above about 1.3 kHz; below that, where the bass and the chords' roots are, neighbouring notes blur together, so it can't tell you a key. Each bin is also weighted by MilkDrop's tilt, `-0.02 * ln(1 - i / 512)`: 0 at the bottom bin, rising toward the treble to about 0.125, so the treble reads stronger than it is. Compare bins with that in mind, not as a flat spectrum. For harmony there's `chroma[0..11]` instead: the energy in each pitch class, C first (`chroma[9]` is A), 0-1 with the loudest 1, from a window about 0.2 s long ten times a second, its peaks between 52 Hz and 5 kHz split between the two nearest notes, so it follows the chords and the key where `fft` can't. It's computed only for a skin that reads it, from what's playing here or sent by a Caldera node that has it; from an older node it reads 0. `bassChroma[0..11]` is the same from the peaks below 250 Hz alone, with its own loudest 1: mostly the bass line, so its strongest class is usually the chord's root, which `chroma` can't tell apart from a chord sharing two of its notes (C major and A minor). It comes with `chroma`, under the same conditions; a node that sends `chroma` but not this leaves it at 0.
Don't name a variable `pos` in a shader, or name one after a built-in function (`dot`, `length`, `mix`…): the phones' GPU backend renames `main`'s coordinate to `pos` and confuses such names with the functions, so the shader is refused.

A shader uniform named after an input, or one of the program's `state` or `out` variables, is filled automatically;
`resolution` is the node's size, and `pixelRatio` the device pixels per point: for pixel art, work in `floor(p * pixelRatio)` and size cells in whole device pixels, or they come out unevenly wide. A `float3` or `float4` uniform takes a colour, as its 0-1 channels.

Besides `image` (and `previous` or `content`), a shader can sample pictures of the skin's own: name each on the node,
`"images": { "atlas": "pictures/glyphs.png" }` (a .png, .jpg or .webp in its package), and declare it by that name,
`uniform shader atlas;`. It's sampled in its own pixels, not stretched over the node as the cover is:
`atlas.eval(float2(x, y))` is its pixel at x, y, with a pixel's middle at + 0.5, so a glyph atlas's cells line up
exactly. `uniform float2 atlasSize;` (the picture's name and `Size`) is its width and height in pixels, so a shader
finds its cells without the skin writing the picture's size in. Every node drawing with the shader names the
picture; the node draws nothing until it's in. Engine level 7.

**Arrays a shader reads by a worked-out index** (engine level 30). SkSL indexes a uniform array only by a constant or
a loop's counter, so a shader that wants entry `k` for the pixel it's on (a board of letters, a bar per value) would
loop over the whole array for every pixel. Instead name the arrays on the node, `"data": { "cells": "row1" }`, and
declare `uniform shader cells;`: the engine hands them over as a picture, a value a pixel in its red channel,
unfiltered and as the program left it, so `cells.eval(float2(k + 0.5, 0.5)).r` is entry `k`, one lookup whatever the
array's length. A list makes rows, `"data": { "board": ["row1", "row2", "row3"] }`, row `r` at `y = r + 0.5`, short
ones padded with 0; `uniform float2 cellsSize;` is the longest row's length and the number of rows. An array is the
program's (`state float row1[32];`) or an input's (`spectrum`). Values are half floats: whole numbers exact to 2048,
and a fraction to about three significant figures (a value near 40 comes in steps of 1/32), so keep a fine fraction
in an array of its own, near 0. The picture is made again only when a value in it changes, so an array at rest
costs nothing. Because `data`, like `images`, belongs to the node, one shader serves many nodes, each pointing it at
arrays of its own.

A uniform array can be bound to an array by name the same way, in `uniforms`: `"uniforms": { "vals": "row1" }` fills
`uniform float vals[32];` from the program's `row1` (or an input's array), and a shader's array longer than the one
bound reads zeros past its end (engine level 30). Use it where a loop is fine: a few entries, or a value every
pixel needs.

**A seek bar of your own.** The engine's `seekprint` draws in its own look, its colours aside; for anything else (a
head of your own, an ink that fades with the skin), draw it yourself and keep the control: a shader under a clear
`seek`, which still takes the drags, taps and `disabled` as the engine's does. This one draws the listener's seek bar
style as the engine does, the smooth waveform, bars or a line alone, with its head in the skin's ink:

```jsonc
"shaders": { "wave": "…the SkSL below…" },
// in the tree:
{ "type": "box", "style": { "height": 40 }, "children": [
  { "type": "shader", "shader": "wave", "uniforms": { "style": "=seekStyle", "ink": "=ink", "rest": "=skin.alpha(ink, 0.3)" },
    "style": { "position": "absolute", "top": 0, "left": 0, "right": 0, "bottom": 0 } },
  { "type": "seek", "color": "#00000000", "track": "#00000000",
    "style": { "position": "absolute", "top": 0, "left": 0, "right": 0, "bottom": 0 } } ] }
```

```glsl
uniform float2 resolution;
uniform float seekprint[64];
uniform float progress;
uniform float style;
uniform float4 ink;
uniform float4 rest;
// The loudness at u (0-1 along the track), between the 64 points.
float loud(float u) {
  float b = clamp(u, 0.0, 1.0) * 63.0;
  int k = int(floor(b));
  int k1 = k < 63 ? k + 1 : 63;
  float lo = 0.0;
  float hi = 0.0;
  for (int i = 0; i < 64; i++) { if (i == k) { lo = seekprint[i]; } if (i == k1) { hi = seekprint[i]; } }
  return mix(lo, hi, fract(b));
}
half4 main(float2 p) {
  float w = resolution.x;
  float mid = resolution.y * 0.5;
  // Played in the ink, the rest in the track's colour.
  float4 c = p.x < w * progress ? ink : rest;
  float lit = 0.0;
  if (style > 1.5) {
    // 2. A line alone, which shows nothing of the loudness to come.
    float thick = max(resolution.y / 17.5 * 2.0, 1.0);
    lit = step(abs(p.y - mid), thick * 0.5);
  } else if (style > 0.5) {
    // 1. A bar every 5 points, 4 wide, from the loudness at its middle; its reflection below, shorter and dimmer.
    float cell = floor(p.x / 5.0);
    float s = loud((cell * 5.0 + 2.0) / w) * mid * 0.8;
    float inBar = step(p.x - cell * 5.0, 4.0);
    float up = step(mid - s, p.y) * step(p.y, mid);
    float down = step(mid + 1.0, p.y) * step(p.y, mid + 1.0 + s * 0.61) * 0.5;
    lit = inBar * max(up, down);
  } else {
    // 0. The smooth waveform, mirrored about the middle (a sliver of height where it's silent).
    float s = max(loud(p.x / w), 0.04) * mid * 0.8;
    lit = step(abs(p.y - mid), s);
  }
  // The head: the skin's own, here a 2-point line at the position in the ink.
  float head = step(abs(p.x - w * progress), 1.0);
  if (style < 0.5 && head > 0.0) { c = ink; lit = 1.0; }
  return half4(c.rgb * c.a * lit, c.a * lit);
}
```

Functions. In the skin language SkSL's keep their names, `sin cos tan abs min max clamp mix pow sqrt floor ceil fract
step smoothstep sign atan exp log` (`atan(y, x)` for two), `mod` (engine level 16), and on vectors `length distance
dot normalize`; the engine's own are under `skin.`: for colours `skin.rgb rgba hsv mixc alpha red green blue lum hue
sat val lumLin contrast`, and `skin.mixOk` and `skin.oklch` (a blend in Oklab, which keeps its lightness, and a colour
by lightness, chroma and hue in turns; engine level 15); `skin.art`, `skin.noise` and `skin.hash`; `skin.pi`,
`skin.tau` and `skin.e`; and five that keep their own state from frame to frame and come to rest exactly, so a skin
can stop drawing: `skin.ease(target, rate)`, `skin.decay(x, factor)`, `skin.changed(x)`, `skin.spring(target,
stiffness, damping)` and `skin.fling(velocity, friction)`, with `skin.snap` and `skin.rubber` beside them
(https://caldera.homes/music/skins/docs/language). In a `frame` skin they're bare names: `sin cos tan abs min max clamp mix pow sqrt floor ceil
fract step smoothstep sign atan2 exp log noise hash if above below equal`, and for colours `rgb rgba hsv mixc alpha red
green blue lum hue sat val lumLin contrast`.
`min` and `max` take two arguments or more (more than two from engine level 14). `lum(c)` is a colour's lightness
from its channels as stored (gamma-encoded); `lumLin(c)` is the same in linear light, the relative luminance WCAG
measures with, and `contrast(a, b)` the contrast ratio of two colours, 1 to 21, whichever is lighter (4.5 is WCAG's
floor for body text): the measures to choose an ink with, the choosing left to the skin (engine level 14). `skin.alpha(c, a)` sets the colour's alpha to `a`,
it doesn't multiply it: to fade an ink that is already translucent, keep its alpha as a variable of its own and set `skin.alpha(c, inkAlpha * fade)`, or fade the node with `opacity`.
`skin.art(u, v)` is the cover's colour at u, v (0-1 across and down; outside it, its nearest edge), from a 64 by 64 grid of its colours averaged, worked out once per cover: to pick type for the part of the cover under it (`skin.lum(skin.art(0.5, 0.99)) > 0.55`), or colour something from the art where it crosses it.

`skin.artArea(u, v, w, h)` (engine level 18) is the cover's mean colour over the rectangle centred on u, v, `w` wide and `h` tall, all shares of the cover, read at its own resolution rather than the grid's (up to 512 pixels on its long side), so a strip 0.3% wide reads as 0.3% of the cover: Time Out's thin white border reads white, where the grid's cell there is mostly the blue inside it (`skin.lum(skin.artArea(0.998, y, 0.004, 0.02))`). A rectangle reaching past an edge is clipped to the cover, taking no colour from outside it; one wholly outside reads the nearest edge, as `skin.art` does; a pixel of that copy only partly under the rectangle counts by the share of it that's covered, so a small rectangle moved across an edge blends evenly from one side to the other; a side thinner than a pixel is read as a pixel wide round its middle, so a `w` and `h` of 0 is a single point, read between its four nearest pixels. Colours are averaged as they're stored (sRGB), not in linear light. It costs about what `skin.art` does, whatever the rectangle: the engine builds a summed-area table of the cover when it arrives, only for a skin that calls `skin.artArea`, and each call is four reads of it.

Colours from the cover: the palette is picked for dark gradients, so take its hue and set your own
saturation and brightness, and let it ease so a track change doesn't snap: work it out as an `out`, and give the
nodes that paint with it a `transition` (a colour eases through Oklab), or ease it in the program (HUD, Amp, Phosphor):

```glsl
state color accent;
state bool ready;
void main() {
    color target = skin.hsv(skin.hue(art0), 0.75, 1.0);
    accent = ready ? skin.mixc(accent, target, 0.04) : target;
    ready = true;
}
```

Division by zero is zero, and NaN never sticks, as in MilkDrop.

A baseline grid: `baselineGrid` (points) on any node moves every text inside it down until its first
baseline sits on a multiple of the grid, counted from that node's top. For a stack of lines, say the rhythm
outright with `step`: each text's first baseline is exactly that far below the last baseline of the text
above it, whatever the fonts, sizes or centring, so no margins are needed. Liquid's caption:

```
"baselineGrid": 4, "children": [
  { "type": "text", "text": "{title}",     "size": 34, "lineHeight": 40 },
  { "type": "text", "text": "{artist}",    "size": 17, "lineHeight": 24, "step": 28 },
  { "type": "text", "text": "{albumYear}", "size": 17, "lineHeight": 24, "step": 24 } ]
```

Leave one extra 4pt unit after the title (28, then 24). For a font that's all capitals (the pixel font,
Bowlby One), judge the steps by the white space between lines rather than the baselines: the eye reads the
gap as the step less the capitals' height, so Amp sets its 12pt pixel lines on 24 with a 28 step after the
title. `skin-render --baselines` (caldera-skins) prints every text's baselines to check it.

A row of type and marks: a box with `"flexDirection": "row", "alignItems": "baseline"` lines its texts up on
their first baselines, at any font or size, and sits anything else in it (an icon, a picture) on that baseline
by its bottom edge. Inside such a row a size can be given in the first text's cap heights, `"cap"` or a multiple
(`"1.2cap"`), for `width`, `height` and their mins and maxes, so a mark spans the capitals in any face, and for
margins, which may be less than nothing (`"-0.37cap"` sets a mark a third under the one before); anywhere else a
`cap` size is ignored. The row counts as its first text in a column of steps: that text steps from the
text above the row, the text below steps from it, and the rest of the row moves with it. A child with
`"alignSelf": "caps"` is centred on the band of the first text's capitals instead of standing on its baseline: a
box by its middle (an avatar beside a name), a text by its own capitals' middle (a smaller name beside it), so the
two read as one group centred on the line.

```
{ "type": "box", "style": { "flexDirection": "row", "alignItems": "baseline", "gap": 6 }, "children": [
  { "type": "text", "text": "{artist}", "size": 17, "lineHeight": 24, "step": 28 },
  { "type": "icon", "icon": "source", "when": "=source", "style": { "width": "cap", "height": "cap" } } ] }
```

Type and icons, as the skins page puts it (scripts/assets/skins.html, "Type and icons"):
- One family, two sizes, two colours (ink and a quieter tint), weight only on the title. The second size is
  about half the title (17 against 34), not smaller.
- Every baseline a whole number of 4pt units below the last; lineHeights in units (34 on 40, 17 on 24); one
  extra unit after the title (28, then 24). Set it with the engine, not margins: `baselineGrid: 4` on the
  caption's box, a `lineHeight` on every text, a `step` on each text after the first (neighbouring texts in
  one box, both with a lineHeight). The seek bar, button rows and gaps take whole units, as they have no
  baseline to snap.
- An icon fills the square of its node's shorter side, centred, so give it a square box. Size it from the
  type beside it (about the capitals' height, 12 next to 17pt Inter); transport controls get one size for
  prev/next and one for play/pause. Centre icons on the middle of the capitals (with Inter, the middle of
  the line box). Correct by eye in whole units; a play triangle looks centred about a tenth of its size right
  of its box's centre. Icons take the type's colours.
- Measure with `--baselines` or a 4pt grid over a screenshot, and keep type still.

A warp, MilkDrop's per-vertex equations: a feedback node's `warp` is a program, `void item(out WarpPoint p)`, run
at each point of a grid (`warpGrid` cells along the longer side, 32 by default, up to 96) reading `x` and `y` (0-1
across and down the node), `rad` (distance from the centre, 1 at the corners) and `ang` (radians, 0 to the right,
counterclockwise), plus `nw`/`nh`. It sets how the last frame moves there: `p.zoom` and `p.spin` (turns), defaulting
to the node's own, about `p.cx p.cy` (0.5), `p.sx p.sy` stretch (1), `p.dx p.dy` drift (0-1 a frame, 0) and `p.gain`
(how bright the picture comes through there, 0-2, 1); `warpWrap: true` wraps the picture round its edges instead of
letting it fade out. (In a `frame` skin the warp is an object of those as expressions, with `let` statements run
first, and the node's `grid` and `wrap`.) The picture is sampled smoothly between
points, so 32 is plenty unless the motion has fine detail. A warp replaces the node's zoom and spin, and a
node has a warp or a shader, not both. For something that flows and should neither appear nor vanish as it
does (sand, ink), set `gain` to one minus the flow's divergence, so it thins where it spreads and piles up where
it gathers. A warp to stir the cover, as the node's `"warp"` string:

```glsl
void item(out WarpPoint p) {
    float b = spectrum[floor((ang / 6.2832 + 0.5) * 40.0)];
    p.zoom = 1.0 + 0.03 * b * rad;
    p.spin = 0.002 * (1.0 - rad) * bass_att;
}
```

A trace as `line` particles: a `carry` variable keeps its value from one particle to the next, so each particle
can compute its own point once and join it to the last one's (Scope, Phosphor). A particle's cost is
mostly the particle itself, not its program, so take every second sample (`waveL[i * 2]`, 288 segments)
when a full 576 would crowd a phone's frame:

```glsl
carry float lastY;
void item(int i, int n, out Particle p) {
    float y = 0.5 - 0.22 * (waveL[i] + waveR[i]);
    p.x = float(i) / float(n);
    p.y = y;
    p.x2 = i < 1 ? p.x : float(i - 1) / float(n);
    p.y2 = i < 1 ? y : lastY;
    lastY = y;
}
```

### What a skin costs

The same advice, gathered by what it's about, is the end of https://caldera.homes/music/skins/docs/upgrading, "What makes a skin cheap".

When expressions run: the program's handlers run as their events arrive, then its `main()` once a frame (in a `frame`
skin, the `frame` statements), and every drawing property given as an expression (`"opacity": "=…"`, a shader's
`uniforms`, a node's `translateX`…) is worked out in the same pass, straight after it, so it sees the variables the
program has just set. Frames come at the display's rate while anything moves, and a
few a second once a second of frames has drawn nothing, so an expression of `time` keeps running while the skin
looks still. Working a property out costs next to nothing; drawing is the cost, and a node is drawn again only when
something it reads came out visibly different. A repeat's item works its properties out per entry, and only when
what its item reads changes. Particles' and glyphs' per-item programs run as the node is drawn. A `when` is looked
at every frame, and a text's `{fields}` each time the player changes one; a change to either lays the skin out
again, which costs far more than drawing, so don't flip a `when` every frame.

A node with a `when` can come and go rather than appear and vanish (engine level 18): give it `animate`, as a repeat
takes it, and as its `when` turns it fades and slides in (`enter`) or out (`exit`) over `seconds` (0.3) along `ease`
(`"inOut"` by default), what's laid out round it moving to its new place along the same curve. `enter` and `exit` are
each `true`, `false`, or `{"fade": true, "from": {"x": 0, "y": 12}}` (`"to"` for `exit`), a slide in points from or to
where it rests; `"auto"`, a repeat's default, is just the fade for a single node, as it has no way the rest moved.
`"animate": true` takes all the defaults. Only a node that says `animate` moves: a `when` without one still turns at
once, as it always has.

A drop shadow (`shadow`) under a node that draws one thing, a text, an icon or a path with no children, is that thing
drawn again, blurred, under it: about as cheap as drawing it twice. Under anything else (a box round a group, a
node with a stroke and a fill) it's an offscreen layer and a blur, in proportion to the node's area. Either costs as
much while it's faint as while it's strong; one whose colour is fully transparent, or on a node at opacity 0, costs
nothing, so snap a fading shadow to 0 (`=a < 0.02 ? 0.0 : a`) rather than easing it towards 0. Under a node
that holds still it's cast once and kept with the node's pixels, whatever moves behind it.

Each frame the engine draws again only the nodes whose inputs changed, and the screen only where they
are. Positions and sizes may move a quarter of a device pixel before they count; a shader's inputs count
on any change at all, since nothing knows what it does with them, so a full-screen shader that reads
`progress` redraws the whole screen every frame for a seek bar's worth of motion. Most waste is one of three:

- A shader reading a slow input exactly. Step it in the node's `uniforms` to what can be seen,
  `"progress": "=floor(progress * 400) / 400"` for a bar about 400 pixels long, and it redraws when the bar moves.
- A big still shader that draws one small moving thing. Draw the moving part in a small shader node of its
  own, over it, and hold the big one still: Cassette's reels turn in a node the size of the reels.
- An ease that never arrives: `x = mix(x, target, 0.1)` creeps forever by amounts too small to see, and a
  shader reading `x` redraws forever. `skin.ease`, `skin.decay`, `skin.spring` and `skin.fling` come to rest
  exactly, and so does a `transition`, a shader's uniforms included; snap a hand-written ease home once it's close.

A blur or a shadow is drawn again whole when anything in it changes, as a part of one would blur against the edge of
what's redrawn. A shadow on the box of every control re-blurs all of them each time the seek bar moves, so put it on
what holds still (the title, the keys) and give the seek bar its own.

Motion that belongs to the music (a spectrum, a VU needle, a trail) is the point of the skin; leave it.

To see it, turn on Settings › Debugging › Skin Redraws: each node drawn again in the last second gets a box,
green to red as it's drawn more often, labelled with how often and why (`uniform progress (exact)`, `its
text`, a signal's name), and the region drawn this frame is tinted. The same, as JSON, from the debug server
(on in development builds): `GET /debug/skin/redraws?seconds=2` returns the skin, its frame stats, and each
node with `type`, `perSecond`, `why` and its `box` in points, then what whole frames or a scroll drew beyond
the nodes, with `sample` covering the same frames. Without a device, the engine's `skin-render
skin.json out.png --frames 180 --redraws` prints the same list, and `--damage` the share of the screen redrawn.

### On a TV

A TV wears a skin's `landscape` tree, laid out like a tablet on its side (a 1080p set is 960 by 540 points on Google
TV and tvOS alike, `regular`), so a skin that works in a landscape window works there.
What's different is answered with overrides rather than a tree of its own:

- **Title-safe margins.** Some sets crop their edges, so the host adds a TV's margins (about 5% of each side: Google's
  48 by 27 points, tvOS's own safe area) to the insets `safe` pads by. A background bleeds to the edges while what's in a `safe` node stays clear, as on a phone with a
  notch. A layout padded by its own style instead needs `styleTv` to pad past 48 by 27 points.
- **No touch, no pointer.** The remote's arrows move focus between the skin's controls by where they sit, select
  presses one, and a held seek bar, volume, knob or dial steps with the arrows along its axis. Keep controls apart:
  two whose boxes overlap (a tap area reaching under the key below it) can't be told apart by an arrow. Keep keys at
  least 24 points one way and 16 the other, or the focus ring around them is lost from across a room.
- **The focus ring outlines the key's box.** So a key's glyph belongs in the middle of its box: to line a key up with
  something (a row's edge, a title), move the key, with a margin on the button, not its glyph. A glyph nudged inside
  its box (a margin on the icon, `alignItems: "flex-end"`) looks right on a phone and lost in its ring on a TV. A key
  of words (a badge) is ringed the same way, so one stretched across its row is a bar round a word: keep its box
  near its words' size on a TV, with `styleTv` if the phone wants it wide.
- **The ring takes the key's shape.** Its corners are the button's own `radius`, or else its face's: the first child
  filling the button's box that draws one (a `box` with a fill, stroke or radius, a `shader`, an `art`), square unless
  it has a `radius`. So a square-cornered key gets a square ring and a pill a pill. Only a key that draws no shape of
  its own (a bare glyph) gets a guess: a circle round a squarish one, a rounded rectangle round the rest.
- **Focus is hover.** The focused control counts as hovered, exactly as under the desktop's pointer: its `hovered`
  blocks and the `hovered` input in it, its `nodes.<name>.hovered`, and on a queue row's key, the row's `item.hovered`,
  eased the same way. So a key's `hovered` look shows where focus is: make it strong enough to read from across a
  room, or keep the ring. `"focusRing": false` on a control, or at the skin's top level for all of them, draws no ring,
  leaving focus to the hover look (a control's own `focusRing` wins over the skin's; engine level 19). Every control
  the remote can focus has a hover look of its own, not just a key: a seek bar, seekprint, volume or dial takes a
  `hovered` block too (`{"type": "seekprint", "color": "=ink", "hovered": {"color": "=lit"}}`; engine level 20), so
  with the ring off nothing need be focused unseen.
- **The volume is the TV's.** A remote's volume keys drive the set, so a volume knob can go (`when: "!tv"`).
- **Burn-in.** The host looks after it: the whole frame orbits a few points over the minutes, and once the music's
  been paused and the listener away ten minutes it dims to half, until a key or the music comes back. A skin that
  wants to change over long stretches itself can read `idle`.

`styleTv` merges over `styleRegular` and `style`: a smaller display panel so a tall column fits in 540 points less
the margins, a tap area cut back to its own row, a key's box grown with a negative margin so its focus ring reads
while the row stays put (`"styleTv": {"width": 30, "height": 30, "margin": -6}` on an 18-point key).

To check one without a TV, wear it on the desktop with `/debug/skin/tv?on=1`, or in caldera-skins run
`skin-render skin.json out.png --tv`: it draws the title-safe frame and every control's box over the frame, red
where its lint finds a control no arrow reaches, two that overlap, a key too small, one outside the margins, a key
whose glyph isn't centred in its box, or a key of words over 60 points wide and more than twice as wide as them, and
prints them. `tools/tv-sheet.sh` does every bundled skin onto one sheet; `--lint` lints any other size the same way.
`--focus toggle` (an action, or `play#2` for the third queue row's key) focuses that control as the remote would,
drawing its ring and its hover look (add `--plain` to leave the lint off).

### The audit

The skins site audits each skin as it's uploaded and published, and `skin-render skin.json --audit` does the same
here: the skin is worn at a standard set of sizes (a 390 by 844 phone either way up, a 960 by 540 TV with its
title-safe margins, the TV with the queue beside the player, and a Listen Together party with three songs in its pool)
and what it really lays out is checked. Nothing it finds stops a skin being worn or published; each finding is advice,
with a code that stays the same, a severity (error, warn or info) and what to do about it:

- `tv.volume`, `tv.close`, `tv.cast`, `tv.queue-key`: a volume control, a close key, a cast or speakers key (the TV is
  where the music plays) or a key that opens the queue (a TV's skin shows it) showing on a TV, in any tree a TV wears
  (beside the queue a TV's player is portrait-shaped and wears the portrait tree, so hide them there too,
  `when: "!tv"`).
- `tv.unreachable`, `tv.overlap`, `tv.small`, `tv.outside-safe`, `tv.off-centre-glyph`: the remote's lint (see "On a
  TV" above).
- `tv.hover-with-ring`: a control that styles its own hover (a key's `hovered`, a queue row's `item.hovered`) with the
  focus ring still on. On a TV both show focus: if the hover look reads from across a room, `"focusRing": false` lets
  it do so alone.
- `tv.focus-unseen`: a control with its focus ring off (its own `"focusRing": false`, or the skin's) and no hover look
  of its own, so the remote's focus lands on it unseen. Give it a `hovered` block, or `"focusRing": true` on it.
- `tv.player-off-centre`: beside the queue, the player's controls further from one side of its part of the screen than
  the other. The player keeps the screen's insets on both sides beside the column, so it's the skin's own layout: a
  padding, a margin or a spill on one side only.
- `layout.no-landscape`: no landscape tree, nor `"landscape": "root"`. `layout.no-beside`: a skin with its own queue
  that keeps it below the player when the listener asks for it beside. `layout.text-clipped`: a short text (a label, a
  time, a codec) its box cuts short, or a text running off the screen's edge (a title or an artist cut with an ellipsis
  is how those fit, and isn't counted).
- `phone.outside-safe`: a control under a phone's status bar, notch or home indicator, or a text under the status bar
  or home indicator.
- `party.no-header`: nothing shows `{party}`, `{partyStatus}` or the party's QR code. `party.no-picker`: the queue
  doesn't say who picked each track. `party.no-pool`: the pool shows as more queue (split it with `"pool": false` and
  `"from": "pool"`). `party.pool-pinned`: the pool's repeat outside the box marked `"scrolls": true`, pinned at the
  column's foot while the queue scrolls; keep both lists in that one box. `party.queue-shows-current`: in a party the
  queue's list starts at the track playing, which guests read as up next. These are only for a skin that draws its own
  queue.
- `performance.heavy-shader`, `performance.redraws-all`, `performance.creeps`, `performance.blur`,
  `performance.particles`, `performance.layout`: what the skin draws again every frame while a track plays (on the
  phone, its music made up) that a phone or a TV box may not keep up with, each naming the node and what it reads. A
  costly shader over much of the view every frame; something that moves over the whole view, so costly things that hold
  still under it are drawn again too; a shader drawn again for changes too small to see; a blur or a shadow round
  something that moves; hundreds of particles moving; a layout worked out again many times a second. Nothing is timed,
  so it says what makes a skin slow, not how fast it is: "What makes a skin cheap" in https://caldera.homes/music/skins/docs/upgrading has the ways
  out. A skin's settings are at their defaults, so look at a heavier one yourself.
- `hygiene.compile`, `hygiene.no-bleed` and the engine's other warnings, as the upload page shows them.

`--audit` with `--size`, `--tv`, `--beside`, `--party` or `--pool` audits at that one size instead.

To lint a skin on your own machine before uploading it, without building anything, download the site's
[skin-lint.mjs](https://caldera.homes/music/skins/tools/skin-lint.mjs) and run it with Node 18 or later:
`node skin-lint.mjs path/to/skin` (a folder with `skin.json` and any `shaders/`, or a `skin.json`). It runs the
site's own engine, fetched the first time and again whenever the site's changes, so it finds what an upload would:
whether the skin compiles, the level it needs, and this audit by topic. `--json` gives the same as JSON, for a script
or an agent. It exits 1 when the skin doesn't compile or the audit finds an error. The pictures, sounds and fonts a
skin names are checked by the upload page alone.

## Changes

What each release of the engine changed for skins is at https://caldera.homes/music/skins/docs/changes.
