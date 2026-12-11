// Render the backup still of every slide and click-step, for the safety net (public/safety/net.js).
// The stills go to public/stills/ with a manifest (public/stills/manifest.js) that lists them in show order.
// Needs a server running the show (npm run dev, or npm run build && npm run preview) and a headless Chromium (CHROME=...).
// Usage: PORT=5173 CHROME=/path/to/chrome node tools/stills.mjs [WxH=1920x1080] [settleSeconds=6]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs'; import path from 'node:path';
const CHROME = process.env.CHROME;
const [sizeArg = '1920x1080', settleArg = '6'] = process.argv.slice(2);
const [W, H] = sizeArg.split('x').map(Number); const SETTLE = +settleArg;
const OUT = 'public/stills';
// a section whose best picture is later than the settle time (the film: its CLASS 8-I banner, film time ~55.4 s)
const AT = { film: 55.4 };
fs.mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 600000,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle', '--no-sandbox',
    '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.setViewport({ width: W, height: H });
const base = `http://127.0.0.1:${process.env.PORT || 5173}/`;
await page.goto(`${base}?shot&s=title`, { waitUntil: 'load', timeout: 300000 });
await page.waitForFunction('window.READY || window.BOOT_ERROR', { timeout: 600000 });
const err = await page.evaluate('window.BOOT_ERROR'); if (err) { console.error(err); process.exit(1); }
// hide anything that isn't part of the show picture (build tag, hud, safety layer)
await page.addStyleTag({ content: '#hud,#start,.build-tag,#safety-still,#safety-stage{display:none!important}' });
const secs = await page.evaluate(() => window.SHOW.sections.map((s, i) => ({ i, id: s.constructor.id, title: s.constructor.title, failed: !!s.failed })));
const list = [];
for (const s of secs) {
  if (s.failed) { console.log('skip (nothing to show)', s.id); continue; }
  const steps = await page.evaluate((i) => { window.SHOW.jump(i); return window.SHOW.cur.steps; }, s.i);
  for (let k = 0; k < steps; k++) {
    const t0 = Date.now();
    await page.evaluate((i, k, settle) => {
      const S = window.SHOW; S.jump(i);
      for (let j = 1; j <= k; j++) S.cur.setStep(j, true);
      S.advance(settle);
    }, s.i, k, AT[s.id] ?? SETTLE);
    if (AT[s.id]) await page.evaluate(async () => { const S = window.SHOW; if (S.cur.plate) await S.cur.plate.settle(); });
    await new Promise((r) => setTimeout(r, 900));          // CSS transitions and video frames run in real time
    await page.evaluate(async (exact) => { const S = window.SHOW; if (exact) { if (S.cur.plate) await S.cur.plate.settle(); S.post.render(S.cur, S.time); } else S.advance(0.1); }, !!AT[s.id]);
    const file = `${String(list.length).padStart(2, '0')}-${s.id}-${k}.jpg`;
    await page.screenshot({ path: path.join(OUT, file), type: 'jpeg', quality: 84 });
    list.push({ id: s.id, title: s.title, step: k, steps, src: `stills/${file}` });
    console.log(file, `${Date.now() - t0} ms`);
  }
}
const build = await page.evaluate(() => document.querySelector('meta[name=build]')?.content || 'dev');
fs.writeFileSync(path.join(OUT, 'manifest.js'),
  `// Written by tools/stills.mjs: the backup still of every slide and step, in show order.\n` +
  `window.STILLS = ${JSON.stringify({ build, size: [W, H], list }, null, 1)};\n`);
// a slide that left the show must not leave its old still behind (the PDF and the stills player read this folder)
const keep = new Set(list.map((l) => path.basename(l.src)));
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.jpg') && !keep.has(f)) { fs.unlinkSync(path.join(OUT, f)); console.log('removed old', f); }
console.log('done', list.length, 'stills');
await browser.close();
