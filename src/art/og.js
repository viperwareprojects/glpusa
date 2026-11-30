// Renders src/static/og.png (1200x630) and src/static/apple-touch-icon.png from the SVG art. Run locally: node src/art/og.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const art = require('./gen');
const D = require('../data/catalog');

const STATIC = path.join(__dirname, '..', 'static');
const fontsCss = fs.readFileSync(path.join(__dirname, '..', 'fonts', 'fonts.css'), 'utf8').replace(/url\('\/fonts\//g, `url('file://${path.join(__dirname, '..', 'fonts')}/`);
const sema = D.COMPOUNDS.semaglutide, tirz = D.COMPOUNDS.tirzepatide;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
body{margin:0;width:1200px;height:630px;background:radial-gradient(90% 90% at 20% 10%,#ffffff 0%,#f6f4ee 45%,#e6e2d8 100%);font-family:Inter,system-ui;overflow:hidden;position:relative}
.copy{position:absolute;left:72px;top:96px;width:520px}
.logo{font-family:'Inter Tight';font-weight:800;font-size:44px;letter-spacing:-.05em;color:#121417}.logo span{color:#0e2a47}
h1{font-family:'Inter Tight';font-weight:700;font-size:58px;letter-spacing:-.03em;line-height:1.02;color:#121417;margin:28px 0 0}
h1 em{font-family:'Instrument Serif';font-style:italic;font-weight:400;color:#0e2a47}
p{font-size:21px;color:#5b5f66;margin:22px 0 0;line-height:1.4}
.chips{position:absolute;left:72px;bottom:64px;display:flex;gap:10px}
.chip{height:36px;padding:0 14px;border-radius:999px;background:#121417;color:#f6f4ee;font-weight:600;font-size:15px;display:flex;align-items:center}
.chip.l{background:#fff;color:#121417;box-shadow:inset 0 0 0 1px #d9d5cc}
.stage{position:absolute;right:40px;top:30px;width:560px;height:600px;display:flex;align-items:flex-end;justify-content:center;gap:0}
.stage svg{filter:drop-shadow(0 30px 40px rgba(18,20,23,.14))}
</style></head><body>
<div class="copy"><div class="logo">GLP<span>USA</span></div><h1>Weight loss, in the form you'll actually <em>stick with.</em></h1><p>Semaglutide and tirzepatide as a daily tablet, a weekly vial, or a disposable pen. Prescribed online, shipped free.</p></div>
<div class="chips"><div class="chip">Rx only</div><div class="chip l">From ${'$'}${D.fromPrice(D.PRODUCTS)}/mo</div><div class="chip l">Not charged until approved</div></div>
<div class="stage">
  <div style="height:300px;margin-right:-30px;z-index:1">${art.bottle({ tint: sema.tint, name: 'semaglutide', sub: '3 mg tablets', id: 'o1', tilt: -6, height: 300 })}</div>
  <div style="height:470px;z-index:2">${art.vial({ tint: tirz.tint, name: 'tirzepatide', sub: '10 mg · 1 mL', id: 'o2', tilt: -6, height: 470 })}</div>
  <div style="height:520px;margin-left:-40px;z-index:1">${art.pen({ tint: sema.tint, name: 'semaglutide', sub: '2.5 mg/mL', dose: '0.25', id: 'o3', tilt: 12, height: 520 })}</div>
</div>
</body></html>`;
const icon = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;width:180px;height:180px;background:#121417;display:grid;place-items:center}svg{width:180px;height:180px}</style></head><body>${fs.readFileSync(path.join(STATIC, 'favicon.svg'), 'utf8')}</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const tmp = path.join(require('os').tmpdir(), 'glpusa-og.html');
  fs.writeFileSync(tmp, html);
  await page.goto('file://' + tmp); // file:// so the self-hosted fonts load
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(STATIC, 'og.jpg'), type: 'jpeg', quality: 72 });
  await page.setViewportSize({ width: 180, height: 180 });
  fs.writeFileSync(tmp, icon);
  await page.goto('file://' + tmp);
  await page.screenshot({ path: path.join(STATIC, 'apple-touch-icon.png') });
  fs.unlinkSync(tmp);
  await browser.close();
  console.log('wrote og.jpg and apple-touch-icon.png');
})();
