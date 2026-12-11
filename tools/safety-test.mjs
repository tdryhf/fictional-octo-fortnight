// Breaks the show on purpose and checks the safety net catches each failure (public/safety/net.js).
// Needs the built show served (npm run build && npm run preview, port 4173) and CHROME=<headless chromium>.
// Usage: CHROME=... node tools/safety-test.mjs [testName...]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs'; import path from 'node:path'; import url from 'node:url';
const CHROME = process.env.CHROME;
const BASE = `http://127.0.0.1:${process.env.PORT || 4173}/`;
const OUT = process.env.OUT || 'shots/safety'; fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
async function open(extraArgs = [], href = BASE) {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 300000,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle', '--no-sandbox',
      '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--allow-file-access-from-files', ...extraArgs] });
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.log('  [pageerror]', e.message.slice(0, 200)));
  await page.setViewport({ width: 1280, height: 720 });
  await page.goto(href, { waitUntil: 'load', timeout: 120000 });
  return { browser, page };
}
const state = (page) => page.evaluate(() => ({ mode: SAFETY.mode, covering: SAFETY.covering, pos: SAFETY.pos,
  coverOn: document.getElementById('safety-still')?.classList.contains('on'), stageOn: document.getElementById('safety-stage')?.classList.contains('on'),
  coverSrc: document.querySelector('#safety-still img')?.getAttribute('src'), stageSrc: document.querySelector('#safety-stage img')?.getAttribute('src'),
  idx: window.SHOW?.idx, step: window.SHOW?.cur?.step, log: SAFETY.log.slice(-4) }));
async function ready(page) { await page.waitForFunction('window.READY || window.BOOT_ERROR', { timeout: 300000 }); }
async function begin(page) { await ready(page); await page.mouse.click(640, 360); await sleep(2500); }
async function waitFor(page, fn, ms = 15000) { const t = Date.now(); while (Date.now() - t < ms) { if (await page.evaluate(fn)) return true; await sleep(250); } return false; }
function check(name, ok, info) { results.push({ name, ok }); console.log(ok ? 'PASS' : 'FAIL', name, ok ? '' : JSON.stringify(info)); }

const tests = {
  async normal() {   // the healthy show: nothing covers it while clicking through the opening
    const { browser, page } = await open(); await begin(page);
    let bad = null;
    for (let k = 0; k < 6; k++) { await page.keyboard.press('ArrowRight'); await sleep(2500); const s = await state(page); if (s.covering || s.mode !== 'live') bad = s; }
    await page.screenshot({ path: path.join(OUT, 'normal.jpg'), type: 'jpeg' });
    const s = await state(page);
    check('normal show is never covered', !bad && s.pos, bad || s);
    await browser.close();
  },
  async fault() {    // a slide that throws every frame: its still goes up, and clicks step through its stills
    const { browser, page } = await open(); await begin(page);
    await page.evaluate(() => { const i = SHOW.sections.findIndex((s) => s.constructor.id === 'prayer'); SHOW.jump(i); SHOW.cur.update = () => { throw new Error('test: broken slide'); }; });
    const up = await waitFor(page, () => SAFETY.covering === 'fault' && document.getElementById('safety-still').classList.contains('on'));
    const a = await state(page);
    await page.keyboard.press('ArrowRight'); await sleep(600);
    const b = await state(page);
    await page.screenshot({ path: path.join(OUT, 'fault.jpg'), type: 'jpeg' });
    check('broken slide shows its still', up && /prayer-0/.test(a.coverSrc), a);
    check('click on a broken slide shows its next still', b.covering === 'fault' && /prayer-1/.test(b.coverSrc), b);
    await page.keyboard.press('ArrowRight'); await sleep(400); await page.keyboard.press('ArrowRight');
    await waitFor(page, () => !SAFETY.covering, 20000);
    const c = await state(page);
    check('moving past it to a healthy slide takes the still down', !c.covering && c.pos.id === 'thought', c);
    await browser.close();
  },
  async blank() {    // a slide that draws nothing (pure black canvas): its still goes up, and comes down when it draws again
    const { browser, page } = await open(); await begin(page);
    await page.evaluate(() => { const i = SHOW.sections.findIndex((s) => s.constructor.id === 'thought'); SHOW.jump(i);
      window._r = SHOW.post.render.bind(SHOW.post); SHOW.post.render = () => { const r = SHOW.renderer; r.setRenderTarget(null); r.setClearColor(0x000000, 1); r.clear(); }; });
    const up = await waitFor(page, () => SAFETY.covering === 'blank', 20000);
    const a = await state(page);
    await page.screenshot({ path: path.join(OUT, 'blank.jpg'), type: 'jpeg' });
    await page.evaluate(() => { SHOW.post.render = window._r; });
    const down = await waitFor(page, () => !SAFETY.covering, 20000);
    check('black canvas is covered by the still', up && /thought-0/.test(a.coverSrc), a);
    check('still comes down when the picture is back', down, await state(page));
    await browser.close();
  },
  async video() {    // the film's file won't play on this PC: its still goes up; the next slide takes it down
    const { browser, page } = await open(); await begin(page);
    await page.evaluate(() => { const i = SHOW.sections.findIndex((s) => s.constructor.id === 'film'); SHOW.sections[i].plate.video.src = 'media/film/missing.mp4'; SHOW.jump(i); });
    const up = await waitFor(page, () => SAFETY.covering === 'video', 15000);
    const a = await state(page);
    await page.evaluate(() => SHOW.jump(SHOW.idx + 1));
    const down = await waitFor(page, () => !SAFETY.covering, 15000);
    check('a video that will not play is covered by its still', up && /film-0/.test(a.coverSrc), a);
    check('the next slide takes the still down', down, await state(page));
    await browser.close();
  },
  async stuck() {    // a hand-off whose leave() never finishes must not freeze the clicker
    const { browser, page } = await open(); await begin(page);
    await page.evaluate(() => { const i = SHOW.sections.findIndex((s) => s.constructor.id === 'thought'); SHOW.jump(i); for (let k = 1; k < SHOW.cur.steps; k++) SHOW.cur.setStep(k, true); SHOW.cur.leave = () => new Promise(() => {}); });
    await page.keyboard.press('ArrowRight');
    const moved = await waitFor(page, () => SAFETY.pos && SAFETY.pos.id !== 'thought', 15000);
    check('a stuck hand-off moves on by itself', moved, await state(page));
    await browser.close();
  },
  async blackout() { // B (the presenter's own blackout) must never be mistaken for a failure
    const { browser, page } = await open(); await begin(page);
    await page.keyboard.press('b'); await sleep(6000);
    const s = await state(page);
    check('B blackout is left alone', !s.covering, s);
    await browser.close();
  },
  async stall() {    // frames stop arriving: still goes up; they come back: it comes down
    const { browser, page } = await open(); await begin(page);
    await page.evaluate(() => { window._f = SHOW.frame.bind(SHOW); SHOW.frame = () => {}; });
    const up = await waitFor(page, () => SAFETY.covering === 'stall', 8000);
    await page.evaluate(() => { SHOW.frame = window._f; });
    const down = await waitFor(page, () => !SAFETY.covering, 20000);
    check('frozen frames are covered by the still', up, await state(page));
    check('still comes down when frames resume', down, await state(page));
    await browser.close();
  },
  async context() {  // graphics context lost and restored
    const { browser, page } = await open(); await begin(page);
    await page.evaluate(() => { window._ext = SHOW.renderer.getContext().getExtension('WEBGL_lose_context'); window._ext.loseContext(); });
    const up = await waitFor(page, () => SAFETY.covering === 'context', 5000);
    const a = await state(page);
    const back = await waitFor(page, () => !SHOW.contextLost, 8000);
    const down = await waitFor(page, () => !SAFETY.covering, 30000);
    await sleep(2500);
    await page.screenshot({ path: path.join(OUT, 'context-after.jpg'), type: 'jpeg' });
    check('lost graphics: still goes up at once', up, a);
    check('graphics come back by themselves', back, await state(page));
    check('still comes down after the graphics come back', down, await state(page));
    await browser.close();
  },
  async reload() {   // the last resort: reload straight into the same slide and step
    const { browser, page } = await open(); await begin(page);
    await page.evaluate(() => { const i = SHOW.sections.findIndex((s) => s.constructor.id === 'skit1'); SHOW.jump(i); SHOW.next(); });
    await sleep(1500);
    const before = await state(page);
    await Promise.all([page.waitForNavigation({ timeout: 60000 }), page.evaluate(() => SAFETY.reloadInto('test'))]);
    const covered = await page.evaluate(() => SAFETY.covering);
    await ready(page); await sleep(3000);
    const after = await state(page);
    const down = await waitFor(page, () => !SAFETY.covering, 30000);
    await page.screenshot({ path: path.join(OUT, 'reload-after.jpg'), type: 'jpeg' });
    check('after reload the still is up straight away', covered === 'resume', { covered });
    check('after reload the show is at the same slide and step', after.pos.id === before.pos.id && after.step === before.step, { before: before.pos, after: after.pos });
    check('no start screen after reload', await page.evaluate(() => !document.getElementById('start')), {});
    check('resume still comes down once the show is drawing', down, await state(page));
    await browser.close();
  },
  async stillsKey() { // S: stills player on, step through, S again: back to the live show at the same place
    const { browser, page } = await open(); await begin(page);
    await page.keyboard.press('ArrowRight'); await sleep(2500);
    await page.keyboard.press('s'); await sleep(500);
    const a = await state(page);
    await page.keyboard.press('ArrowRight'); await sleep(400); await page.keyboard.press('ArrowRight'); await sleep(400);
    const b = await state(page);
    await page.screenshot({ path: path.join(OUT, 'stills-mode.jpg'), type: 'jpeg' });
    await page.keyboard.press('s'); await sleep(3000);
    const c = await state(page);
    check('S turns the stills player on', a.mode === 'stills' && a.stageOn, a);
    check('stills player steps with the arrow keys', b.stageSrc && b.stageSrc !== a.stageSrc, b);
    const sname = b.stageSrc.split('?')[0]; const id = sname.split('-').slice(1, -1).join('-'), step = +sname.split('-').pop().replace('.jpg', '');
    check('S again returns to the live show at the same slide and step', c.mode === 'live' && !c.stageOn && c.pos.id === id && c.pos.step === step, { c, id, step });
    await browser.close();
  },
  async lowPower() {
    const { browser, page } = await open(); await begin(page);
    await page.keyboard.press('l'); await sleep(1500);
    const a = await page.evaluate(() => ({ low: SHOW.low, pr: SHOW.renderer.getPixelRatio(), lp: SHOW.post.lowPower }));
    await page.screenshot({ path: path.join(OUT, 'low-power.jpg'), type: 'jpeg' });
    await page.keyboard.press('l'); await sleep(800);
    const b = await page.evaluate(() => ({ low: SHOW.low, pr: SHOW.renderer.getPixelRatio(), lp: SHOW.post.lowPower, ls: localStorage.getItem('low') }));
    check('L turns low-power on', a.low && a.pr <= 0.75 && a.lp, a);
    check('L again turns it off', !b.low && b.pr >= 1 && !b.lp && b.ls === '0', b);
    await browser.close();
  },
  async noWebGL() {  // no WebGL at all: the stills player takes over by itself
    const { browser, page } = await open(['--disable-webgl', '--disable-3d-apis']);
    const ok = await waitFor(page, () => SAFETY.mode === 'stills', 20000);
    await page.mouse.click(640, 360); await sleep(800);
    const s = await state(page);
    await page.screenshot({ path: path.join(OUT, 'no-webgl.jpg'), type: 'jpeg' });
    check('without WebGL the stills player starts', ok && s.stageOn, s);
    await browser.close();
  },
  async fileUrl() {  // opened straight from the folder (USB stick, double-clicked index.html)
    const href = url.pathToFileURL(path.resolve('dist/index.html')).href;
    const { browser, page } = await open([], href);
    await sleep(2000); await page.mouse.click(640, 360); await sleep(1500);
    const s = await page.evaluate(() => ({ mode: SAFETY.mode, stageOn: document.getElementById('safety-stage').classList.contains('on'),
      img: document.querySelector('#safety-stage img').complete && document.querySelector('#safety-stage img').naturalWidth }));
    await page.keyboard.press('ArrowRight'); await sleep(800);
    const t = await page.evaluate(() => document.querySelector('#safety-stage img').getAttribute('src'));
    await page.screenshot({ path: path.join(OUT, 'file-url.jpg'), type: 'jpeg' });
    check('opened from the folder: stills player runs with pictures', s.mode === 'stills' && s.stageOn && s.img > 0, s);
    check('opened from the folder: arrow moves on', /01-film/.test(t), { t });
    await browser.close();
  },
};
for (const [name, fn] of Object.entries(tests)) {
  if (only.length && !only.includes(name)) continue;
  console.log('--', name);
  try { await fn(); } catch (e) { check(name + ' (ran)', false, String(e).slice(0, 300)); }
}
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
