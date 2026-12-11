# Assembly rework: handoff (Dec 2026)

Branch `codex/assembly-immersive-rework`. Everything below is checked in this branch only as **low-res previews**
(960×540 stills in `docs/previews/`). Nothing was rendered at full quality, and nothing was pushed.

## Running order
Title, Film, Prayer, Thought of the Day, **Skit 1**, Skit 1 backdrops, **Band**, **Skit 2**, Skit 2 backdrops, Dance, Thank you, Anthem.
Number keys 1–9, then 0, - and = jump to the 1st to 12th slide that has something to show (empty backdrop slides take no key); End jumps to the last. P only plays/pauses the music; it never steps back. A backdrop slide with no images is skipped going forward and back.

## Last-minute things to drop in (no code needed)
| What | Where | Notes |
|---|---|---|
| Band song (Heart Shaped Box backing track) | `public/media/band/track.mp3` | `.m4a`, `.wav` and `.ogg` also work. Or drag the file onto the band slide while it is showing. Press the round button or **P** to play/pause; the timeline below it can be clicked to seek. |
| Dance song | `public/media/dance/track.mp3` | Same as the band. |
| Backdrop images | `public/media/backdrops/` | Then list them in `src/content.js` → `backdrops: { skit1: ['media/backdrops/a.jpg'], skit2: [...] }`. Each click shows the next image. You can also drag images onto a backdrop slide while it is showing. |
| Thought of the Day text | `src/content.js` → `thought` | `paragraph` (wraps itself), `last` (the big closing line), `author`. The current text is a placeholder. |
| Skit lines | `src/content.js` → `skits` | `hero`, `name`, and `pairs` of `[old stereotype, new reality]`. |
| Thank-you lines | `src/content.js` → `thanks` | Reads "Thank You" with "Class 8I Assembly" under it. |

Without a song file the music buttons still work: they show a simulated beat so the visuals move, and the timer counts up.

## What changed
- **Band**: rebuilt from scratch. No band name, members or instrument list. The previous slide shatters into a singularity,
  a supernova ignites, and "CLASS 8I / LIVE" floods with neon while the camera flies down a tunnel of rings, ribbons, beams and
  48k particles. The next click is the drop: shock rings, lasers, the song starts. Every detected beat fires a supernova ring.
- **Dance**: one dance. A huge centred "DANCE", each letter slamming in from behind the camera, with the music's spectrum running
  inside the letters; five dancers in formation, moving on the same count; LED floor equaliser; sweeping beams; sparks.
  The music button sits bottom-right so it does not cover the dancers.
- **Thought of the Day** ("the press"): English only. Each line is printed as four misaligned CMYK plates that slam into register,
  then the closing line arrives with photocopies of itself collapsing into one. Printer's registration marks sit in the corners.
- **Skits 1 and 2**: one screen split down a seam: PAST (sepia film, serif) on the left, PRESENT (neon grid, poster face) on the right.
  Stereotype phrases stream through and are rewritten as they cross. The click sweeps the seam so the present takes the whole screen.
  Skit 1 is cyan, Skit 2 is magenta.
- **Backdrops**: new slides between the skits. Images fly in from depth as cards.
- **Transitions**: the new slides break the previous slide's last frame into 3D glass shards (`src/sections/_shared/shatter.js`).
- **Sound**: `src/sections/_shared/cine.js`: reverb, impacts, risers, whooshes, shimmer and pads under each entry.

## Not done in this run
- **Film**: it is a pre-rendered video (`public/media/film/film-hd.mp4`) made in Blender in another repository. The bigger "8I",
  the stereotype emphasis, the clearer voice and the higher-quality render all need that project and a full render, so they wait
  for your go-ahead.
- **National Anthem**: the sunny outdoor scene with a flag on a tall pole was not built yet. The chakra animation is unchanged.
- **Morning Prayer**: the supernova was not added yet (the band now uses a supernova; the prayer can borrow `band/glsl.js` `CORE_FS`).
- No outside assets (3D models, sounds, images) were downloaded: downloads need your permission. Everything is procedural.
- The slide-to-slide hand-offs were checked only by reading the code; the stills were taken by jumping straight to each slide.

## Checking it
```
npm run dev
```
Open http://127.0.0.1:5173. Stills: `CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe" node tools/shot.mjs <slide> <step> <seconds> out.png 960x540`
(slide ids: `thought`, `skit1`, `backdrop-skit1`, `band`, `skit2`, `backdrop-skit2`, `dance`, `thanks`).
