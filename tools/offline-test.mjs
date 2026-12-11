// Plays the built show start to finish from a plain local server with every outside request blocked.
// Usage: serve dist on PORT (e.g. python3 -m http.server 8123 in dist/), then CHROME=... PORT=8123 node tools/offline-test.mjs
import puppeteer from 'puppeteer-core';
const PORT = process.env.PORT || 8123, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true, protocolTimeout: 300000,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle', '--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 });
const outside = [], failed = [];
await p.setRequestInterception(true);
p.on('request', (r) => { const u = new URL(r.url()); if (!['127.0.0.1', 'localhost'].includes(u.hostname) && u.protocol !== 'data:' && u.protocol !== 'blob:') { outside.push(r.url()); r.abort(); } else r.continue(); });
p.on('requestfailed', (r) => failed.push(r.url() + ' ' + (r.failure() && r.failure().errorText)));
p.on('response', (r) => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url()); });
p.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 200)));
await p.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'load' });
await p.waitForFunction('window.READY || window.BOOT_ERROR', { timeout: 300000 });
await p.mouse.click(640, 360); await sleep(3000);
const seen = []; let covers = 0;
for (let k = 0; k < 60; k++) {
  const s = await p.evaluate(() => ({ id: SAFETY.pos && SAFETY.pos.id, step: SAFETY.pos && SAFETY.pos.step, cov: SAFETY.covering, mode: SAFETY.mode }));
  const key = s.id + '/' + s.step; if (seen[seen.length - 1] !== key) seen.push(key);
  if (s.cov) covers++;
  if (s.id === 'anthem' && s.step === 1) break;
  await p.keyboard.press('ArrowRight'); await sleep(3500);
}
console.log('visited', seen.join(' '));
console.log('outside requests', outside.length, outside.slice(0, 5));
console.log('failed requests', failed.length, failed.slice(0, 8));
console.log('checks with a still covering (slow swiftshader frames count here)', covers);
console.log('log', await p.evaluate(() => SAFETY.log.join(' | ')));
await b.close();
