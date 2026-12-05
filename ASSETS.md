# Assets and facts for the Class 8I assembly show

Event: **Class 8I Assembly**, Friday 11 December 2026, 9:05 AM, MP Hall, Heritage Xperiential Learning School (HXLS).
Theme: **Past vs Future: Breaking Stereotypes** (old and new stereotypes, social norms). Audience ≈ 13 years old.

## Running order (from Deepti, 5 Dec)
Title loop → Short film → Morning prayer → Thought of the day → Roleplay → Band → Dance → Thank you → National anthem.

## What exists, and where it comes from
| Section | Source | Status |
|---|---|---|
| **Title loop** | Shadow-play loop, 12 s seamless 1080p30 (360 frames) with its own soundtrack timed to the two light sweeps (AAC 192k, -18 LUFS). Copy: `public/media/title/title-shadow.mp4` (29.9 MB). Blade path per frame: `src/sections/title/blade.js`. Earlier letterpress loop retired (5 Dec). | Final. |
| **Short film** | **BUILT DIFFERENT**, 58 s seamless loop, 24 fps, from `tdryhf/Assembly` → `built-different/renders/film/built_different_animatic.mp4` (960×540 animatic with soundtrack; same 31 MB file as Drive `film.mp4`). Copy: `public/media/film.mp4`. Ends on grey smoke (= its first frame). | Animatic quality only. The HD render (`built_different_hd.mp4`) needs Blender/Colab and hasn't been made; swap it in when it exists. |
| **Morning prayer** | Four versions were found (prayer thread, 4 Dec). Most finished: the **orbital sunrise** animation from Jamshed's 1 Dec Claude Code session ("The Collapse" transition), but it only had filler text. The real words are on slide 4 of the first deck (in `src/content.js`). Stills: project files `assembly/prayer-ideas/`. | **Using the orbital sunrise look with the deck's real words.** Nobody recorded which version was finally chosen; this is the most finished one. |
| **Thought of the day** | "You were born an original. Don't die a copy." (John Mason). 4-click graffiti/paper/photocopier piece in `tdryhf/Assembly` → `thought-of-the-day/` (branch `ccr-8a3a3dee-x0ip1i` has the latest "swag pass"). Beat videos 6 / 9 / 15 / 12.5 s copied to `public/media/totd-1..4.mp4`. | Draft-quality renders ("final render pending feedback" in that session). Live HTML version also exists there. |
| **Roleplay** | Script was requested from Kartik Rao on 29 Nov; no reply in the school inbox. | **Missing: script, scene title, cast.** Placeholders in `src/content.js`. |
| **Band** | Only the invented first-deck content: "The Rewind Band", song "Break the Mould" (opens old-style, switches to a modern beat), vocals / guitar / keyboard / drums. | **Names and song are placeholders.** No band audio recording; the walkthrough's music is synthesised. |
| **Dance** | First deck: Then (Classical Kathak) · Bridge (Retro Bollywood) · Now (Modern Hip-hop); six invented dancer names. | **Names are placeholders.** |
| **Thank you** | First deck: "The future has no stereotypes. Let's build it together." Presented by Class 8I. | Text final unless changed. |
| **National anthem** | Jana Gana Mana. Silent slide; the school sings. | Final. |

## Other related work (not in the show)
- Walk-in slide "Beta, doctor banega → Beta, tu kya banega?" (`tdryhf/Assembly` → `slide1-FINAL.html`).
- Posters (several, in project files and `tdryhf/Assembly` branches). Teacher Ms Bollamma asked (1 Dec) that Class 8I be clear and the stereotypes-in-society theme be explicit.
