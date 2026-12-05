// Tiny promise-based tweens, ticked by the show's main loop (so they freeze in shot mode
// and stay in sync with section.update). Owned by the integrator.
import { ease as E, clamp } from './util.js';

const live = new Set();

/** anim(seconds, (p)=>{}, easeFn) -> Promise. p goes 0..1 with easing applied. */
export function anim(dur, fn, ease = E.silk, { delay = 0 } = {}) {
  return new Promise((resolve) => {
    const a = { t: -delay, dur: Math.max(1e-4, dur), fn, ease, resolve, dead: false };
    a.cancel = () => { a.dead = true; live.delete(a); resolve(false); };
    live.add(a);
    if (delay <= 0) fn(ease(0));
  });
}
export const wait = (s) => anim(s, () => {}, E.linear);

/** Cancel every running tween (used on section exit). Optionally only those tagged. */
export function cancelAll(tag) { for (const a of [...live]) if (!tag || a.tag === tag) a.cancel(); }

/** Like anim() but tagged so a section can cancel only its own. */
export function tagged(tag) {
  return (dur, fn, ease, opts) => {
    const p = anim(dur, fn, ease, opts);
    // the newest added is ours
    const last = [...live].pop(); if (last) last.tag = tag;
    return p;
  };
}

export function tick(dt) {
  for (const a of [...live]) {
    if (a.dead) continue;
    a.t += dt;
    if (a.t < 0) continue;
    const p = clamp(a.t / a.dur);
    a.fn(a.ease(p));
    if (p >= 1) { live.delete(a); a.resolve(true); }
  }
}
