# Class 8I Assembly show: the contract every section follows

One web app, nine sections, one continuous show. Repo: `tdryhf/fictional-octo-fortnight`.
Integrator (owns everything outside your folder): the "Class 8I assembly PPT" thread, session `session_014LraTUua9n55kN6yu51L5T`.
Ask for any shared change (core/, main.js, content.js, styles.css, media registry, package.json) by message; don't edit them.

## Audience and tone
- **Audience: about 13 years old, in a school hall, on a projector.** Cool and cinematic, never kiddish: no cartoon bounces,
  no clip-art, no comic-sans energy, no "neon AI" glow. Think film title sequence, not birthday card.
- Words read at a glance: at most ~8 words on screen at once outside the prayer. Headlines ≥ 8 vh, body ≥ 3.2 vh.
- Theme everywhere: **Past vs Future: Breaking Stereotypes**. Past = warm bronze, paper, letterpress, sepia.
  Future = clean daylight, glass, clear colour.

## Stack
- Vite 5 + three.js 0.170 (plain JS modules, no React). Fonts from @fontsource (offline). No CDN anything.
- `npm i && npm run dev` → http://127.0.0.1:5173. Keys: → / Space / click = next, ← = back, F fullscreen, M mute,
  B blackout, 1–9 jump to section, H hud, Q toggles pixel ratio.
- If a shader won't build on the hall PC's GPU, `main.js` hides only the objects using it (`userData.brokenShader`),
  turns bloom off if bloom's shaders fail, and draws straight to the screen if the grade pass fails, so a slide is
  never left black. The driver's log goes to the console as "shader failed on this GPU". Test: `node tools/_shaderfail.mjs`.
- Jump straight to your section: `/?s=band&step=2&t=3` (`t` = simulate seconds).
- Screenshots: `node tools/shot.mjs <section> <step> <seconds> [out.png] [WxH]` (dev server running). Use them to check
  every step; post stills in your thread. Needs a headless Chromium: set `CHROME=<path>`. If your container has none,
  `npm i --no-save @sparticuz/chromium` and use `CHROME=$(node -e "require('@sparticuz/chromium').executablePath().then(console.log)")`.

## Folders you own
| Task | Folder(s) | Branch |
|---|---|---|
| 1 Opening | `src/sections/title/`, `film/`, `prayer/` | `sec/opening` |
| 2 Thought + skits + backdrops | `src/sections/thought/`, `skit/`, `backdrop/` | `sec/thought-roleplay` |
| 3 Band | `src/sections/band/` | `sec/band` |
| 4 Thank you → anthem (dance removed 11 Dec; `dance/` kept for its shared fx) | `thanks/`, `anthem/` | `sec/finale` |
| shared | `src/sections/_shared/` (TrackDeck music button, Shatter 3D seam, Cine sound design) | any |

Your section's own media/audio files go in `public/media/<section>/`. Push to your branch only; the integrator merges to `main`.
Each folder's `index.js` default-exports a class extending `Section` (`src/core/section.js`).

## The section interface (src/core/section.js)
- `static id`, `static title`; `this.scene`, `this.camera`, `this.steps` (click-stops), `this.post` (bloom/tone/grain overrides, see `core/post.js`).
- `async load()` build everything heavy (runs once at boot, all sections in parallel).
- `enter(from)` start. `from = { id, tex, raw, state }`: `tex` is the previous section's **last frame**, full screen, in **linear light**
  (use it as a normal map, or sample it in a shader and output as-is: post's grade re-encodes it to exactly the frame shown).
  `raw` is the same frame as display-referred sRGB bytes (decode yourself if you use it).
  `state` is what the previous `leave()` returned. Both are `null` on a dev jump or when going back: always handle that.
  `from.tex` is overwritten at the next hand-off; copy it if you need it longer than your entry.
- `setStep(i, instant)` click-stop i; `instant` = jump to that step's settled state (used going back).
- `hurry()` optional: called on a click while a reveal is still building. Settle the reveal and return true to use up the click, so an impatient presenter never skips a line the hall hasn't read. Default false.
- `update(t, dt)` every frame. `wheel(dy)` optional (the band uses it).
- `async leave()` the outgoing half of your seam; resolve when the frame to hand over is on screen (≤ 1.5 s). Fade your DOM text out first: the capture only sees WebGL.
- `exit()` pause your media, fade your bus, stop loops.
- DOM text: put it in `this.el` (your own overlay layer). WebGL text: `textTexture()` / `sampleText()` in `core/util.js`.
- Audio: always `this.ctx.audio.bus('<id>')`, never `ac.destination`. Videos: `this.ctx.media.play(name)`.
- Tweens: `this.ctx.anim(seconds, p => …, ease.silk)` (ticked by the show, so screenshots are deterministic). Use `ease` from `core/util.js`. No GSAP: its own clock would break deterministic screenshots.
- Several sections in one task may share code: put it in one of your folders and import it from the other.

## Seams (the incoming section owns the seam unless noted)
Every transition carries one element from the slide before into the next, like a plane window that opens into the sky.
1. **Title → Film** (task 1): a blade of light ignites across the shadow-play loop (on the loop's own light sweep when it is crossing the middle of the stage, else at the centre), sparks fly, the stage splits into two flats that swing away, light floods the gap and the camera flies through into the film's smoke (2.95 s; the film starts 1.7 s in). Title `leave()` returns `{ gateX, onBlade, bladeX, videoTime }`: `gateX` is the cut's x in uv (0..1), `onBlade` whether it rides the loop's own blade, `bladeX` where that blade is this frame (null if none) so the film can paint it out, `videoTime` the loop's current time.
2. **Film → Prayer** (task 1): the film's last frame (grey smoke) parts like cloud around a rising sun: the orbital sunrise.
3. **Prayer → Thought** (task 1 leaves, task 2 enters): prayer's `leave()` ends with the sunrise drawn in to **one warm dawn glow (`#ffd59a` core) on near-black, centred, about 25 % of screen height**. Thought's `enter()` catches that light on its first sheet of paper.
Running order (Dec 2026): Title, Film, Prayer, Thought, Skit 1, Skit 1 backdrops, Band, Skit 2, Skit 2 backdrops, Thank you, Anthem. (Dance removed 11 Dec: there is no dance in the assembly.)
A backdrop section with no images listed in `content.backdrops` is skipped automatically.
4. **Thought → Skit 1 → backdrops → Band → Skit 2 → backdrops**: each incoming section breaks the previous slide's last frame
   (`from.tex`) into 3D glass shards with `_shared/shatter.js` (skits: explode outward; backdrops: peel toward the camera; band:
   implode into the singularity). On a dev jump (`from.tex` null) each section starts on its own.
   Exceptions (Dec 11): **Band → Skit 2**: the band's last frame is sucked down a 3D vortex into one hot star
   (`_shared/exits.js`), and Skit 2 (`src/sections/skit2/`, rule cards stamped OUTDATED flipping to new roles) takes it.
   **Skit 2 → Thank you**: the rule wall burns away into rising embers (the Embers exit the Dance used). **Backdrops**: after the peel, each picture drops in from above on two fly lines with a pulley
   sound and the one before is hauled up (stage scenery), not a glass-card fly-in.
7. **Skit 2 → Thank you**: the rule wall burns into embers; spread points over the card wall (`leave()` returns `{ spots }` in NDC) become rising sky lanterns.
8. **Thank you → Anthem** (task 4): the lanterns gather into the 24 spokes of the Ashoka Chakra; the tricolour unfurls behind it.

## Design language
- Anthem uses the official tricolour: saffron `#FF9933`, white `#FFFFFF`, green `#138808`, chakra navy `#000080`.
- Type: Playfair Display (headlines), Cormorant Garamond (lyrical lines), Inter (body), Space Mono (small kickers, letter-spaced),
  Anton (only for the hip-hop beat), Noto Serif Devanagari (Hindi).
- Motion: `ease.silk` for arrivals, `ease.glide` for camera moves, `ease.land` for weighty landings. Entries 1.2–2.4 s.
  Camera always moving a little (slow drift); never a dead-still frame, never a jerk. No linear fades longer than 0.6 s.
- Sound: each section on its own bus; −16 LUFS-ish, mids not sub-bass (school PA). Fade your bus over ~1 s in `exit()`.
  Title and film carry their own soundtracks. Anthem: silent (the school sings it).
- Post: ACES tone map for 3D scenes (`post.toneMap = 1`), off for video (`0`). Bloom only on genuinely bright things.

## Quality bar (checked before merge)
- 60 fps on an ordinary laptop at 1080p (integrated GPU): instancing, < ~300k triangles, no per-frame allocations, textures ≤ 2048.
- Works offline once built (`npm run build`), no network calls.
- Every step screenshotted; every seam tested from the real previous section (`/?s=<previous>` then advance).
- Text spelled exactly as in `src/content.js`; names there marked PLACEHOLDER stay placeholders.
