// Base class every section extends. Read CONTRACT.md before changing anything here.
import * as THREE from 'three';

export class Section {
  /** Unique id; must match the folder name in src/sections/. */
  static id = 'base';
  /** Human title, shown in the dev menu. */
  static title = 'Base';

  constructor(ctx) {
    this.ctx = ctx;               // { renderer, audio, media, content, size, show, anim }
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.05, 2000);
    this.camera.position.set(0, 0, 10);
    this.steps = 1;               // number of click-stops; step 0 is shown on enter
    this.step = 0;
    this.time = 0;                // seconds since enter (advanced by the show)
    this.post = {};               // overrides for POST_DEFAULTS (see core/post.js)
    this.el = document.createElement('div');   // this section's own DOM overlay layer
    this.el.className = 'section-layer';
    this.el.dataset.section = this.constructor.id;
    ctx.overlayRoot.appendChild(this.el);
    this.el.style.display = 'none';
  }

  /** Build heavy things (geometry, textures, audio buffers). Called once, during preload. */
  async load() {}

  /**
   * Start the section. `from` describes the hand-off from the section before:
   *   from.id    id of the previous section, or null (dev jump / going back)
   *   from.tex   THREE.Texture of the previous section's very last frame (graded, sRGB), or null
   *   from.state whatever the previous section's leave() returned (shared hand-off data), or null
   * Must not block; start your entry animation and return.
   */
  enter(from) {}

  /** Go to click-stop i. `instant` = jump to that step's settled state (going back / dev). */
  setStep(i, instant = false) { this.step = i; }

  /** Called every frame while live. dt is clamped to <= 1/20 s. */
  update(t, dt) {}

  /**
   * The presenter clicked "next" while this step's reveal is still building. If a payoff the
   * audience must read is not on screen yet, jump the build to its settled state and return true
   * (the click is used up). Return false to let the click advance as normal.
   */
  hurry() { return false; }

  /** Mouse wheel / trackpad. Return true if consumed. */
  wheel(dy) { return false; }

  /**
   * The outgoing half of the transition. Resolve when the last frame you want captured is on
   * screen (fade your DOM text out first: the capture only sees WebGL). Return hand-off state.
   * Keep it under ~1.5 s; the incoming section does the rest.
   */
  async leave() { return null; }

  /** Stop everything: pause media, fade/stop your audio, hide DOM. Called after the capture. */
  exit() {}

  /** Window resized. */
  resize(w, h) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
}
