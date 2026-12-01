// Renders src/static/og.jpg (1200x630) and src/static/apple-touch-icon.png from the product photos + logo. Run locally: node src/art/og.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const D = require('../data/catalog');

const STATIC = path.join(__dirname, '..', 'static');
const fontsCss = fs.readFileSync(path.join(__dirname, '..', 'fonts', 'fonts.css'), 'utf8').replace(/url\('\/fonts\//g, `url('file://${path.join(__dirname, '..', 'fonts')}/`);
const img = (f) => `file://${path.join(STATIC, 'products', f)}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
body{margin:0;width:1200px;height:630px;background:radial-gradient(90% 90% at 20% 10%,#ffffff 0%,#f6f4ee 45%,#e6e2d8 100%);font-family:Inter,system-ui;overflow:hidden;position:relative}
.copy{position:absolute;left:72px;top:88px;width:470px}
.logo{font-family:Inter;font-weight:700;font-size:40px;letter-spacing:-.04em;color:#121417;display:flex;align-items:center}
.logo img{width:44px;height:44px;border-radius:10px;margin-right:12px}
h1{font-family:'Inter Tight';font-weight:700;font-size:52px;letter-spacing:-.03em;line-height:1.02;color:#121417;margin:26px 0 0}
h1 em{font-family:'Instrument Serif';font-style:italic;font-weight:400;color:#0e2a47}
p{font-size:20px;color:#5b5f66;margin:20px 0 0;line-height:1.4}
.chips{position:absolute;left:72px;bottom:60px;display:flex;gap:10px}
.chip{height:36px;padding:0 14px;border-radius:999px;background:#121417;color:#f6f4ee;font-weight:600;font-size:15px;display:flex;align-items:center}
.chip.l{background:#fff;color:#121417;box-shadow:inset 0 0 0 1px #d9d5cc}
.stage{position:absolute;right:44px;top:70px;width:600px;height:520px;display:flex;align-items:flex-end;justify-content:flex-end;gap:26px}
.stage img{filter:drop-shadow(0 30px 40px rgba(18,20,23,.16));object-fit:contain}
</style></head><body>
<div class="copy"><div class="logo"><img src="file://${path.join(STATIC, 'favicon.svg')}">glpusa</div><h1>Weight loss, in the form you'll actually <em>stick with.</em></h1><p>Wegovy®, Zepbound®, Foundayo™, Ozempic® and Mounjaro®. Pill, vial or pen. FDA-approved, prescribed online, shipped free.</p></div>
<div class="chips"><div class="chip">Rx only</div><div class="chip l">From ${'$'}${D.fromPrice(D.PRODUCTS)}/mo</div><div class="chip l">No membership fee</div></div>
<div class="stage">
  <img src="${img('zepbound-vial.png')}" style="height:270px">
  <img src="${img('wegovy-pill.png')}" style="height:220px;margin-bottom:24px">
  <img src="${img('wegovy-pen.png')}" style="height:450px">
</div>
</body></html>`;
const icon = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;width:180px;height:180px;background:#112F5B;display:grid;place-items:center}svg{width:180px;height:180px}</style></head><body>${fs.readFileSync(path.join(STATIC, 'favicon.svg'), 'utf8')}</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const tmp = path.join(require('os').tmpdir(), 'glpusa-og.html');
  fs.writeFileSync(tmp, html);
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(STATIC, 'og.jpg'), type: 'jpeg', quality: 80 });
  await page.setViewportSize({ width: 180, height: 180 });
  fs.writeFileSync(tmp, icon);
  await page.goto('file://' + tmp);
  await page.screenshot({ path: path.join(STATIC, 'apple-touch-icon.png') });
  fs.unlinkSync(tmp);
  await browser.close();
  console.log('wrote og.jpg and apple-touch-icon.png');
})();
