// SAFETY NET for the Class 8I assembly show. Owned by the reliability task; read before changing main.js hooks.
//
// A plain script (not part of the bundle), loaded before the show, so it still works when the 3D show can't
// start at all: no WebGL, a crashed bundle, or the page opened straight from a USB stick (file://, where the
// show's modules can't load). It never draws anything while the show is healthy.
//
// Layers, from mildest to strongest:
//   1. cover:   the show keeps running, but the backup still of the current slide and step sits on top of it
//               (a slide threw, the canvas reads pure black, frames stalled, or the graphics context was lost).
//   2. resume:  the graphics context can't come back, so the page reloads straight into the same slide and
//               step, with that slide's still on screen the whole time (no start screen, no black).
//   3. stills:  a complete stills player (videos for the title and film) with the same keys as the show.
//               Starts by itself when the show can't boot, and toggles with S (shown nowhere on screen).
// The page background is always the show's dark theme colour, never pure black.
(function () {
  'use strict';
  var STILLS = window.STILLS || { list: [] };
  // Every URL carries the build, so a browser that opened an older show never shows its cached stills.
  var BUILD = (document.querySelector('meta[name=build]') || {}).content || STILLS.build || '';
  var V = BUILD ? '?v=' + encodeURIComponent(BUILD) : '';
  var LIST = (STILLS.list || []).map(function (e) {
    var c = {}; for (var k in e) c[k] = e[k]; if (c.src && V) c.src = c.src + V; return c;
  });
  // Videos the stills player plays in place of a still (they are the real content of these slides).
  var VIDEOS = { title: { src: 'media/title/title-shadow.mp4' + V, loop: true }, film: { src: 'media/film/film-hd.mp4' + V, loop: false } };
  var INK = '#0b0907';
  var css =
    'html,body{background:' + INK + ';}' +
    '#safety-still{position:fixed;inset:0;z-index:30;pointer-events:none;opacity:0;transition:opacity .18s linear;' +
    'background:radial-gradient(ellipse at 50% 60%,#1a130c 0%,' + INK + ' 70%);}' +
    '#safety-still.on{opacity:1;}' +
    '#safety-still img,#safety-stage img,#safety-stage video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;}' +
    '#safety-still .t,#safety-stage .t{position:absolute;inset:0;display:grid;place-items:center;color:#efe5cf;' +
    'font:600 9vh "Playfair Display",Georgia,serif;text-align:center;}' +
    '#safety-stage{position:fixed;inset:0;z-index:40;display:none;cursor:none;' +
    'background:radial-gradient(ellipse at 50% 60%,#1a130c 0%,' + INK + ' 70%);}' +
    '#safety-stage.on{display:block;}#safety-stage .blk{position:absolute;inset:0;background:' + INK + ';opacity:0;transition:opacity .6s;}' +
    '#safety-stage.black .blk{opacity:1;}#safety-stage video{opacity:0;transition:opacity .3s;}#safety-stage video.on{opacity:1;}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  var S = window.SAFETY = {
    mode: 'live',          // 'live' | 'stills'
    pos: null,             // { id, step } reported by the show
    covering: null,        // reason the still is on top of the live show, or null
    booted: false, lastBeat: 0, beats: 0, log: [],
    list: LIST,
  };
  function note(m) { S.log.push(Math.round(performance.now()) + ' ' + m); if (S.log.length > 60) S.log.shift(); try { console.warn('[safety]', m); } catch (e) {} }

  // ---------- stills lookup and preloading ----------
  var imgs = {};
  function find(id, step) {
    var best = null;
    for (var i = 0; i < LIST.length; i++) {
      var e = LIST[i]; if (e.id !== id) continue;
      if (e.step === step) return i;
      if (e.step < step) best = i; else if (best === null) best = i;
    }
    return best;
  }
  function img(i) {
    var e = LIST[i]; if (!e) return null;
    if (!imgs[e.src]) {
      var im = new Image(); im.decoding = 'async'; im.src = e.src; imgs[e.src] = im;
      im.onload = function () { lumaOf(e, im); };
    }
    return imgs[e.src];
  }
  function warmAround(i) { for (var k = -1; k <= 3; k++) { var im = img(i + k); if (im && im.decode) im.decode().catch(function () {}); } }
  function lumaOf(e, im) {      // average brightness of a still (0..255); unknown on file:// (canvas is tainted)
    try {
      var c = document.createElement('canvas'); c.width = 16; c.height = 9; var g = c.getContext('2d');
      g.drawImage(im, 0, 0, 16, 9); var d = g.getImageData(0, 0, 16, 9).data, s = 0;
      for (var k = 0; k < d.length; k += 4) s += 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2];
      e.luma = s / (d.length / 4);
    } catch (err) { e.luma = 255; }
  }
  S.hasStill = function (id, step) { var i = find(id, step); return i !== null && LIST[i].step === step; };
  S.count = function (id) { var n = 0; for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) n++; return n; };
  S.stillLuma = function (id, step) { var i = find(id, step); return i === null ? null : (LIST[i].luma == null ? null : LIST[i].luma); };

  // ---------- layer 1: cover the live show with the current still ----------
  var cover = document.createElement('div'); cover.id = 'safety-still'; cover.setAttribute('aria-hidden', 'true');
  var coverImg = document.createElement('img'); coverImg.alt = ''; cover.appendChild(coverImg);
  var coverTxt = document.createElement('div'); coverTxt.className = 't'; cover.appendChild(coverTxt);
  function paintCover() {
    if (!S.pos) return;
    var i = find(S.pos.id, S.pos.step);
    if (i !== null) { coverImg.style.display = ''; coverTxt.textContent = ''; if (coverImg.getAttribute('src') !== LIST[i].src) coverImg.src = LIST[i].src; }
    else { coverImg.style.display = 'none'; coverTxt.textContent = S.pos.title || ''; }   // no still: theme colour and the slide's name
  }
  S.cover = function (reason) {
    if (S.mode === 'stills') return;
    if (S.covering !== reason) note('cover: ' + reason + (S.pos ? ' at ' + S.pos.id + '/' + S.pos.step : ''));
    S.covering = reason; S.coverAt = performance.now(); S.beatsSinceCover = 0;
    paintCover(); cover.classList.add('on');
  };
  S.uncover = function (why) {
    if (!S.covering) return;
    note('uncover (' + (why || '') + ') after ' + S.covering); S.covering = null; cover.classList.remove('on');
  };
  /** The show calls this whenever the slide or step changes. */
  S.at = function (id, step, title) {
    S.pos = { id: id, step: step, title: title };
    var i = find(id, step); if (i !== null) warmAround(i);
    if (S.covering) paintCover();
    try { sessionStorage.setItem('show-pos', JSON.stringify({ id: id, step: step, at: Date.now() })); } catch (e) {}
  };
  /** The show calls this after every frame it draws successfully. */
  S.beat = function () {
    S.lastBeat = performance.now(); S.beats++;
    if (S.covering) S.beatsSinceCover = (S.beatsSinceCover || 0) + 1;
  };
  S.booted_ = function () { S.booted = true; S.lastBeat = performance.now(); };

  // watchdog: frames stopped arriving (a hung GPU, a slide stuck in a loop) -> cover; they come back steadily -> uncover
  setInterval(function () {
    if (S.mode !== 'live' || !S.booted || !S.pos || document.visibilityState !== 'visible') return;
    if (window.SHOW && window.SHOW.black) return;
    var now = performance.now(), gap = now - S.lastBeat;
    if (gap > 1500 && !S.covering) S.cover('stall');
    if (S.covering === 'stall' && gap < 400 && S.beatsSinceCover > 20) S.uncover('frames are back');
    if (S.covering === 'context' && S.beatsSinceCover > 40 && !(window.SHOW && window.SHOW.contextLost)) S.uncover('graphics restored');
    if (S.covering === 'resume' && S.beatsSinceCover > 40 && gap < 400) S.uncover('resumed');
  }, 200);

  // ---------- layer 2: reload straight back into the same slide ----------
  S.resumeInfo = (function () {
    try {
      var r = JSON.parse(sessionStorage.getItem('show-resume') || 'null');
      if (r && Date.now() - r.at < 120000) return r;
    } catch (e) {}
    return null;
  })();
  try { sessionStorage.removeItem('show-resume'); } catch (e) {}
  S.reloadInto = function (why) {
    var n = 0, t0 = Date.now();
    try { var h = JSON.parse(sessionStorage.getItem('show-reloads') || '[]'); h = h.filter(function (x) { return t0 - x < 180000; }); n = h.length; h.push(t0); sessionStorage.setItem('show-reloads', JSON.stringify(h)); } catch (e) {}
    if (n >= 2 || !S.pos) { note('reload refused (' + why + '), going to stills'); S.stills(true, 'reload limit'); return; }
    note('reloading into ' + S.pos.id + '/' + S.pos.step + ': ' + why);
    S.cover('context');
    try { sessionStorage.setItem('show-resume', JSON.stringify({ id: S.pos.id, step: S.pos.step, title: S.pos.title, at: Date.now() })); } catch (e) {}
    setTimeout(function () { location.reload(); }, 120);
  };

  // ---------- layer 3: stills player ----------
  var stage = document.createElement('div'); stage.id = 'safety-stage';
  var sImg = document.createElement('img'); sImg.alt = ''; stage.appendChild(sImg);
  var sVid = document.createElement('video'); sVid.playsInline = true; sVid.preload = 'auto'; stage.appendChild(sVid);
  var sTxt = document.createElement('div'); sTxt.className = 't'; stage.appendChild(sTxt);
  var blk = document.createElement('div'); blk.className = 'blk'; stage.appendChild(blk);
  var cur = 0, started = false, muted = false;
  sVid.addEventListener('playing', function () { sVid.classList.add('on'); });
  sVid.addEventListener('error', function () { sVid.classList.remove('on'); });
  sVid.addEventListener('ended', function () { /* hold the last frame */ });
  function show(i) {
    if (!LIST.length) { sImg.style.display = 'none'; sTxt.textContent = 'Class 8I Assembly'; return; }
    cur = Math.max(0, Math.min(LIST.length - 1, i));
    var e = LIST[cur]; sTxt.textContent = '';
    sImg.style.display = ''; sImg.src = e.src; warmAround(cur);
    var v = VIDEOS[e.id];
    if (v && e.step === 0) {
      if (sVid.getAttribute('src') !== v.src) { sVid.classList.remove('on'); sVid.src = v.src; }
      sVid.loop = v.loop; sVid.muted = muted; sVid.style.display = '';
      if (started) { try { sVid.currentTime = 0; } catch (err) {} var p = sVid.play(); if (p && p.catch) p.catch(function () { sVid.muted = true; sVid.play().catch(function () {}); }); }
    } else { sVid.pause(); sVid.classList.remove('on'); sVid.style.display = 'none'; }
  }
  /** Turn the stills player on or off. Off hands back to the live show at the same slide and step. */
  S.stills = function (on, why) {
    if (on && S.mode === 'stills') return;
    if (!on && S.mode !== 'stills') return;
    if (on) {
      note('stills mode on: ' + (why || ''));
      S.mode = 'stills'; S.uncover('stills mode');
      var i = S.pos ? find(S.pos.id, S.pos.step) : 0;
      if (S.pos || started) started = true;
      stage.classList.add('on'); show(i === null ? 0 : i);
      if (!started) stage.classList.remove('on');   // not started yet: the start screen stays until the first click
      try { window.SHOW && window.SHOW.pauseForStills && window.SHOW.pauseForStills(); } catch (e) {}
    } else {
      if (!(window.SHOW && window.READY && !window.SHOW.dead)) { note('live show unavailable, staying on stills'); return; }
      note('stills mode off'); var e = LIST[cur];
      sVid.pause(); stage.classList.remove('on'); S.mode = 'live'; S.lastBeat = performance.now();
      try { window.SHOW.resumeFromStills(e ? e.id : null, e ? e.step : 0); } catch (err) { note('resume failed ' + err); S.stills(true, 'resume failed'); }
    }
  };
  function stillsKey(e) {
    var k = e.key;
    if (k === 's' || k === 'S') { if (!e.repeat) S.stills(false); return; }
    if (e.repeat) return;
    if (!started) { if (k === 'f' || k === 'F') fullscreen(); else { started = true; stage.classList.add('on'); show(cur); } return; }
    if (['ArrowRight', 'ArrowDown', ' ', 'Enter', 'PageDown', 'n'].indexOf(k) >= 0) show(cur + 1);
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].indexOf(k) >= 0) show(cur - 1);
    else if (k === 'f' || k === 'F') fullscreen();
    else if (k === 'b' || k === 'B' || k === '.') stage.classList.toggle('black');
    else if (k === 'm' || k === 'M') { muted = !muted; sVid.muted = muted; }
    else if (k === 'End') show(LIST.length - 1);
    else if ('1234567890-='.indexOf(k) >= 0 && k.length === 1) {     // n-th slide, like the show
      var n = '1234567890-='.indexOf(k), seen = -1, last = null;
      for (var i = 0; i < LIST.length; i++) { if (LIST[i].id !== last) { last = LIST[i].id; seen++; if (seen === n) { show(i); break; } } }
    }
  }
  function fullscreen() { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {}); }
  // These run before the show's own listeners (capture phase) and swallow input while the stills player is on.
  addEventListener('keydown', function (e) {
    if (S.mode === 'stills') { e.preventDefault(); e.stopImmediatePropagation(); stillsKey(e); return; }
    if ((e.key === 's' || e.key === 'S') && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.stopImmediatePropagation(); S.stills(true, 'S key');
      if (!S.pos) { started = false; }       // pressed on the start screen: wait for the first click like the show
    }
  }, true);
  addEventListener('pointerdown', function (e) {
    if (S.mode !== 'stills') return;
    e.stopImmediatePropagation();
    if (!started) { started = true; stage.classList.add('on'); show(cur); return; }
    if (e.button === 0) show(cur + 1); else if (e.button === 2) show(cur - 1);
  }, true);
  addEventListener('wheel', function (e) { if (S.mode === 'stills') e.stopImmediatePropagation(); }, true);

  // ---------- keep the laptop screen awake for the whole show ----------
  // A screen that dims or sleeps in the middle of a skit is a black screen too. Asked for on the first click or
  // key (browsers want a gesture), and again whenever the page comes back into view (the lock drops when hidden).
  var lock = null;
  function wake() {
    if (lock || !navigator.wakeLock || document.visibilityState !== 'visible') return;
    navigator.wakeLock.request('screen').then(function (l) { lock = l; l.addEventListener('release', function () { lock = null; }); }).catch(function () {});
  }
  addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true);
  document.addEventListener('visibilitychange', wake);

  // ---------- when the show can't start, play stills instead ----------
  addEventListener('error', function (e) {        // the show's own script failed to load
    var t = e && e.target; if (t && t.tagName === 'SCRIPT' && t.type === 'module') { note('show script failed to load'); S.stills(true, 'script failed'); }
  }, true);
  var bootT0 = performance.now(), lastProg = '', lastProgAt = performance.now();
  var bootWatch = setInterval(function () {
    if (window.READY && window.SHOW && !window.SHOW.dead) { clearInterval(bootWatch); return; }
    if (window.BOOT_ERROR || (window.SHOW && window.SHOW.dead)) { clearInterval(bootWatch); S.stills(true, 'show failed to start'); return; }
    var p = document.getElementById('progress'), w = p ? p.style.width : '';
    if (w !== lastProg) { lastProg = w; lastProgAt = performance.now(); }
    var now = performance.now();
    // loading has made no progress for 60 s (or is still not done after 4 min): give up on it
    if (now - lastProgAt > 60000 || now - bootT0 > 240000) { clearInterval(bootWatch); S.stills(true, 'show never finished loading'); }
  }, 1000);
  function mount() {
    document.body.appendChild(cover); document.body.appendChild(stage);
    if (location.protocol === 'file:') {
      note('opened from a file: the 3D show needs the Play Show launcher; playing stills');
      var p = document.getElementById('progress'); if (p) p.style.width = '100%';
      S.stills(true, 'file');
    } else if (S.resumeInfo) {
      // back from a reload: keep the slide on screen while the show rebuilds underneath
      S.pos = { id: S.resumeInfo.id, step: S.resumeInfo.step, title: S.resumeInfo.title };
      var i = find(S.pos.id, S.pos.step); if (i !== null) img(i);
      S.cover('resume');
    }
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
