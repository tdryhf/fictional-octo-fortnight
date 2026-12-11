// Renders the film's banner moment from the real show, frame by frame, film time A..B at 30 fps.
// Usage (dev server on 5173): CHROME=/path/to/chrome node tools/banner-frames.mjs <outdir> [A=52.9] [B=57.1]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs'; import path from 'node:path';
const [out, A = '52.9', B = '57.1'] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true, protocolTimeout: 900000,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle', '--no-sandbox',
    '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.setViewport({ width: 1920, height: 1080 });
await page.goto(`http://127.0.0.1:${process.env.PORT || 5173}/?shot&s=film`, { waitUntil: 'load', timeout: 300000 });
await page.waitForFunction('window.READY || window.BOOT_ERROR', { timeout: 600000 });
await page.addStyleTag({ content: '#hud,#start,.build-tag,#safety-still,#safety-stage{display:none!important}' });
const info = await page.evaluate(async (a) => {
  const S = window.SHOW; S.advance(+a); await S.cur.plate.settle(); S.post.render(S.cur, S.time);
  return { t: S.cur.time, id: S.cur.constructor.id, banner: !!S.cur.banner };
}, A);
console.log('start', info);
const n = Math.round((+B - +A) * 30);
for (let k = 0; k <= n; k++) {
  if (k) await page.evaluate(async () => { const S = window.SHOW; S.advance(1 / 30); await S.cur.plate.settle(); S.post.render(S.cur, S.time); });
  await page.screenshot({ path: path.join(out, `f${String(k).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
  if (k % 20 === 0) console.log('frame', k, '/', n);
}
console.log('done', n + 1);
await browser.close();
