// Renders every generated SVG onto a contact sheet (and individual PNGs) with Playwright for visual review.
// usage: node src/art/render.js <outDir>
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const art = require('./gen');

const out = process.argv[2] || path.join(__dirname, '..', '..', '.artwork');
fs.mkdirSync(out, { recursive: true });
const fontsCss = fs.readFileSync(path.join(__dirname, '..', 'fonts', 'fonts.css'), 'utf8').replace(/url\('\/fonts\//g, `url('file://${path.join(__dirname, '..', 'fonts')}/`);

const COLORS = { semaglutide: '#C4B2F0', tirzepatide: '#9CC3EE', retatrutide: '#9EDAC3', cagrilintide: '#F5C7AE' };
const items = [
  ['vial-sema', art.vial({ tint: COLORS.semaglutide, name: 'semaglutide', sub: '5 mg · 2 mL', id: 'a' })],
  ['vial-tirz', art.vial({ tint: COLORS.tirzepatide, name: 'tirzepatide', sub: '10 mg · 2 mL', id: 'b' })],
  ['vial-reta', art.vial({ tint: COLORS.retatrutide, name: 'retatrutide', sub: '10 mg · 2 mL', id: 'c', tilt: -8 })],
  ['vial-cagri', art.vial({ tint: COLORS.cagrilintide, name: 'cagrilintide', sub: '10 mg · 2 mL', id: 'd' })],
  ['pen-sema', art.pen({ tint: COLORS.semaglutide, name: 'semaglutide', sub: '2.5 mg/mL', dose: '0.25', id: 'e' })],
  ['pen-tirz', art.pen({ tint: COLORS.tirzepatide, name: 'tirzepatide', sub: '10 mg/mL', dose: '2.5', id: 'f', tilt: 10 })],
  ['tab-sema', art.tablet({ tint: COLORS.semaglutide, id: 'g' })],
  ['tab-tirz', art.tablet({ tint: COLORS.tirzepatide, id: 'h', tilt: 12 })],
  ['bottle-sema', art.bottle({ tint: COLORS.semaglutide, name: 'semaglutide', sub: '3 mg tablets', id: 'i' })],
  ['bottle-tirz', art.bottle({ tint: COLORS.tirzepatide, name: 'tirzepatide', sub: '5 mg tablets', id: 'j', tilt: -6 })],
];

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
body{margin:0;background:#F3F0EA;font-family:Inter,system-ui}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:24px;padding:24px;width:1600px;box-sizing:border-box}
.cell{background:linear-gradient(180deg,#f8f6f1,#e8e4dc);border-radius:24px;padding:24px;display:flex;align-items:flex-end;justify-content:center;height:560px}
.cell svg{max-height:520px;max-width:100%;}
.wide svg{max-height:300px}
</style></head><body><div class="grid">${items.map(([k, s]) => `<div class="cell ${k.startsWith('tab-') ? 'wide' : ''}" id="${k}">${s}</div>`).join('')}</div></body></html>`;
fs.writeFileSync(path.join(out, 'sheet.html'), html);
for (const [k, s] of items) fs.writeFileSync(path.join(out, k + '.svg'), s);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(out, 'sheet.html'));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(out, 'sheet.png'), fullPage: true });
  for (const k of ['vial-tirz', 'pen-sema', 'tab-sema', 'bottle-sema']) {
    const el = await page.$('#' + k + ' svg');
    await el.screenshot({ path: path.join(out, k + '.png'), scale: 'device' });
  }
  await browser.close();
  console.log('rendered to', out);
})();
