// Fast smoke: jump to every section (and every step), advance a little, screenshot, collect errors.
import puppeteer from 'puppeteer-core'; import fs from 'node:fs';
const CHROME = '/tmp/rt/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true }); const ADV = +(process.argv[3] || 1.5);
const b = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 900000, args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-gl=angle','--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage(); const errs = [];
p.on('pageerror', e => errs.push('pageerror ' + e.message));
p.on('console', m => { if (['error','warning'].includes(m.type())) errs.push(m.type() + ' ' + m.text().slice(0, 240)); });
await p.setViewport({ width: 1280, height: 720 });
await p.goto(`http://127.0.0.1:${process.env.PORT}/?shot&s=title&step=0`, { waitUntil: 'load', timeout: 180000 });
await p.waitForFunction('window.READY || window.BOOT_ERROR', { timeout: 300000 });
const list = await p.evaluate(() => window.SHOW.sections.map((s) => ({ id: s.constructor.id, steps: s.steps, failed: !!s.failed })));
console.log(JSON.stringify(list));
for (let i = 0; i < list.length; i++) {
  if (list[i].failed) continue;
  for (let st = 0; st < list[i].steps; st++) {
    const t0 = Date.now();
    await p.evaluate((i, st, a) => { const S = window.SHOW; S.jump(i); for (let k = 1; k <= st; k++) S.cur.setStep(k, k < st); for (let t = 0; t < a; t += 1/10) S.advance(1/10); }, i, st, ADV);
    const info = await p.evaluate(() => ({ id: window.SHOW.cur.constructor.id, step: window.SHOW.cur.step, broken: !!window.SHOW.cur.broken }));
    const name = `${String(i).padStart(2,'0')}-${info.id}-${st}`;
    await p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 70 });
    console.log(name, JSON.stringify(info), (Date.now() - t0) + 'ms');
  }
}
console.log('errors', errs.length); errs.slice(0, 20).forEach(e => console.log(e));
await b.close();
