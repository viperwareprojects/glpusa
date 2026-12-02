// Renders src/static/og.jpg (1200x630, the link-preview card) and src/static/apple-touch-icon.png. Run locally: node src/art/og.js [out.jpg]
// Built for how previews are actually seen: a thumbnail in a chat. One wordmark, one headline, three renders, nothing small.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const D = require('../data/catalog');

const STATIC = path.join(__dirname, '..', 'static');
const OUT = process.argv[2] || path.join(STATIC, 'og.jpg');
const fontsCss = fs.readFileSync(path.join(__dirname, '..', 'fonts', 'fonts.css'), 'utf8').replace(/url\('\/fonts\//g, `url('file://${path.join(__dirname, '..', 'fonts')}/`);
const img = (f) => `file://${path.join(STATIC, 'products', 'v2', f)}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;font-family:Inter,system-ui;color:#121417;background:#fff}
.bg{position:absolute;inset:0;background:radial-gradient(52% 70% at 79% 58%,rgba(196,178,240,.62) 0%,rgba(196,178,240,0) 72%),radial-gradient(36% 48% at 96% 12%,rgba(156,195,238,.5) 0%,rgba(156,195,238,0) 70%),radial-gradient(30% 40% at 60% 100%,rgba(243,195,164,.35) 0%,rgba(243,195,164,0) 70%),linear-gradient(180deg,#ffffff 0%,#f4f4f7 100%)}
.copy{position:absolute;left:72px;top:72px;width:560px}
.logo{display:flex;align-items:center;font-weight:700;font-size:46px;letter-spacing:-.045em;line-height:1}
.logo img{width:52px;height:52px;border-radius:13px;margin-right:16px;box-shadow:0 8px 20px -8px rgba(14,42,71,.5)}
h1{font-family:'Inter Tight';font-weight:700;font-size:64px;letter-spacing:-.032em;line-height:1.0;margin:40px 0 0}
h1 em{font-family:'Instrument Serif';font-style:italic;font-weight:400;color:#0e2a47;letter-spacing:-.01em}
p{font-size:25px;line-height:1.35;color:#4f545c;margin:24px 0 0;max-width:470px}
.chips{position:absolute;left:72px;bottom:66px;display:flex;gap:12px}
.chip{height:48px;padding:0 22px;border-radius:999px;display:flex;align-items:center;font-size:22px;font-weight:600;letter-spacing:-.01em;background:#fff;color:#121417;box-shadow:inset 0 0 0 1.5px #e3e3e8}
.chip.dark{background:#121417;color:#fff;box-shadow:none}
.stage{position:absolute;left:570px;top:0;width:630px;height:630px}
.stage img{position:absolute;filter:drop-shadow(0 34px 40px rgba(18,20,23,.2)) drop-shadow(0 6px 10px rgba(18,20,23,.06))}
.bottle{width:380px;left:330px;top:20px;z-index:1}
.vial{width:400px;left:10px;bottom:50px;z-index:2}
.tab{width:300px;left:300px;bottom:20px;z-index:3}
</style></head><body>
<div class="bg"></div>
<div class="copy">
  <div class="logo"><img src="file://${path.join(STATIC, 'favicon.svg')}">glpusa</div>
  <h1>Weight loss, in the form you'll actually <em>stick with.</em></h1>
  <p>Daily tablet or weekly vial. Prescribed online by licensed US providers, shipped free.</p>
</div>
<div class="chips"><span class="chip dark">Rx only</span><span class="chip">From ${'$'}${D.fromPrice(D.PRODUCTS)}/mo</span><span class="chip">No membership fee</span></div>
<div class="stage">
  <img class="bottle" src="${img('glpusa-semaglutide-tablets.webp')}">
  <img class="vial" src="${img('glpusa-semaglutide-vial.webp')}">
  <img class="tab" src="${img('glpusa-tirzepatide-tablets.webp')}">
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
  await page.screenshot({ path: OUT, type: 'jpeg', quality: 88 });
  if (!process.argv[2]) {
    await page.setViewportSize({ width: 180, height: 180 });
    fs.writeFileSync(tmp, icon);
    await page.goto('file://' + tmp);
    await page.screenshot({ path: path.join(STATIC, 'apple-touch-icon.png') });
  }
  fs.unlinkSync(tmp);
  await browser.close();
  console.log('wrote', OUT);
})();
