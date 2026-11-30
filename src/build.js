#!/usr/bin/env node
// Builds the static site into public/. Zero dependencies: node src/build.js
const fs = require('fs');
const path = require('path');
const { ensureFonts } = require('./fonts');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public');
const SRC = __dirname;

async function main() {
  if (await ensureFonts()) console.log('fetched fonts into src/fonts');

  // pages are required after fonts exist so nothing reads a missing fonts.css
  const D = require('./data/catalog');
  const home = require('./pages/home');
  const category = require('./pages/category');
  const product = require('./pages/product');
  const misc = require('./pages/misc');
  const intake = require('./pages/intake');
  const legal = require('./pages/legal');

  const pages = [
    ['/', home()],
    ['/tablets', category('tablet')],
    ['/injectable-vials', category('vial')],
    ['/weight-loss-pens', category('pen')],
    ...D.PRODUCTS.map((p) => [`/products/${p.sku}`, product(p)]),
    ['/compare', misc.compare()],
    ['/find-my-form', misc.findMyForm()],
    ['/how-it-works', misc.howItWorks()],
    ['/pricing', misc.pricing()],
    ['/safety', misc.safety()],
    ['/faq', misc.faq()],
    ['/about', misc.about()],
    ['/contact', misc.contact()],
    ['/account', misc.account()],
    ['/intake', intake.intake()],
    ['/intake/thanks', intake.thanks()],
    ['/legal/terms', legal.terms()],
    ['/legal/privacy', legal.privacy()],
    ['/legal/telehealth-consent', legal.telehealthConsent()],
    ['/legal/shipping-returns', legal.shippingReturns()],
    ['/legal/accessibility', legal.accessibility()],
    ['/404', misc.notFound()],
  ];

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  for (const [route, html] of pages) {
    const file = route === '/' ? path.join(OUT, 'index.html') : route === '/404' ? path.join(OUT, '404.html') : path.join(OUT, route.slice(1), 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  }

  // static assets
  fs.copyFileSync(path.join(SRC, 'css', 'site.css'), path.join(OUT, 'site.css'));
  fs.copyFileSync(path.join(SRC, 'js', 'site.js'), path.join(OUT, 'site.js'));
  fs.cpSync(path.join(SRC, 'fonts'), path.join(OUT, 'fonts'), { recursive: true });
  if (fs.existsSync(path.join(SRC, 'static'))) fs.cpSync(path.join(SRC, 'static'), OUT, { recursive: true });

  // sitemap + robots
  const indexable = pages.map(([r]) => r).filter((r) => !['/404', '/intake', '/intake/thanks', '/account'].includes(r));
  fs.writeFileSync(
    path.join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((r) => `  <url><loc>${D.SITE.url}${r === '/' ? '' : r}</loc></url>`).join('\n')}\n</urlset>\n`
  );
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /intake\nDisallow: /account\nSitemap: ${D.SITE.url}/sitemap.xml\n`);

  const size = (dir) => fs.readdirSync(dir, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? size(path.join(dir, e.name)) : fs.statSync(path.join(dir, e.name)).size), 0);
  console.log(`built ${pages.length} pages → public/ (${(size(OUT) / 1024).toFixed(0)} KB)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
