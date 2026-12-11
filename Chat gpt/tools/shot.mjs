// Screenshot any section/step at any time, headless (SwiftShader WebGL, so slow but faithful).
// Needs the dev server: `npm run dev` (port 5173) in another shell.
// Usage: node tools/shot.mjs <section> [step=0] [seconds=3] [out=shots/<section>-<step>-<t>.png] [WxH=1920x1080]
// Seconds are simulated in fixed 1/30 s steps, so motion is deterministic. Videos play in real time.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs'; import path from 'node:path';
const CHROME = process.env.CHROME || '/tmp/rt/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell';
const [sec, step = '0', secs = '3', outArg, sizeArg = '1920x1080'] = process.argv.slice(2);
const [W, H] = sizeArg.split('x').map(Number);
const out = outArg || `shots/${sec}-${step}-${secs}.png`;
fs.mkdirSync(path.dirname(out), { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle', '--no-sandbox',
    '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage();
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log('[page]', m.type(), m.text().slice(0, 300)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.setViewport({ width: W, height: H });
await page.goto(`http://127.0.0.1:${process.env.PORT || 5173}/?shot&s=${sec}&step=${step}`, { waitUntil: 'load', timeout: 180000 });
await page.waitForFunction('window.READY || window.BOOT_ERROR', { timeout: 300000 });
const err = await page.evaluate('window.BOOT_ERROR');
if (err) { console.error('BOOT_ERROR', err); process.exit(1); }
const t0 = Date.now();
await page.evaluate((s) => window.SHOW.advance(s), +secs);
const videoTime = process.env.VIDEO_TIME;
if (videoTime !== undefined) await page.evaluate((time) => new Promise((resolve) => {
  const video = document.querySelector('.pr-supernova');
  if (!video) { resolve(); return; }
  const finish = () => {
    video.style.opacity = '0.74';
    const chroma = document.querySelector('.pr-chroma'); if (chroma) chroma.style.opacity = '0.52';
    resolve();
  };
  video.pause();
  if (Math.abs(video.currentTime - time) < 0.02) { finish(); return; }
  video.addEventListener('seeked', finish, { once: true });
  video.currentTime = time;
  setTimeout(finish, 1800);
}), +videoTime);
const selectRole = process.env.SELECT_ROLE;
if (selectRole) {
  const choice = await page.evaluate((role) => {
    const button = document.querySelector(`.band-choices button[data-role="${role}"]`);
    if (!button) return null;
    button.click();
    return { role: window.SHOW.cur.selectedRole, pressed: button.getAttribute('aria-pressed') };
  }, selectRole);
  console.log('ROLE_CHECK', JSON.stringify(choice));
  if (!choice || choice.role !== selectRole || choice.pressed !== 'true') process.exitCode = 1;
}
const settleMs = +(process.env.WAIT_MS || 0);
if (settleMs > 0) await new Promise((resolve) => setTimeout(resolve, settleMs));
await page.screenshot({ path: out });
console.log(out, `(${Date.now() - t0} ms)`);
await browser.close();
