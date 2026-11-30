// Self-hosted fonts. The woff2 files are committed in src/fonts; when they are missing
// (a fresh build container deployed from source without them) they are fetched once from Google Fonts.
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'fonts');
const CSS_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800&family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function ensureFonts() {
  if (fs.existsSync(path.join(DIR, 'fonts.css'))) return false;
  fs.mkdirSync(DIR, { recursive: true });
  const css = await (await fetch(CSS_URL, { headers: { 'User-Agent': UA } })).text();
  const blocks = [...css.matchAll(/\/\* (\w+) \*\/\s*@font-face \{([\s\S]*?)\}/g)];
  const out = [];
  for (const [, subset, body] of blocks) {
    if (subset !== 'latin') continue;
    const fam = body.match(/font-family: '([^']+)'/)[1];
    const style = body.match(/font-style: (\w+)/)[1];
    const weight = body.match(/font-weight: (\d+)/)[1];
    const url = body.match(/url\((https:[^)]+)\)/)[1];
    const fn = `${fam.replace(/ /g, '')}-${weight}${style === 'italic' ? '-italic' : ''}.woff2`;
    fs.writeFileSync(path.join(DIR, fn), Buffer.from(await (await fetch(url)).arrayBuffer()));
    out.push(`@font-face{font-family:'${fam}';font-style:${style};font-weight:${weight};font-display:swap;src:url('/fonts/${fn}') format('woff2');}`);
  }
  if (!out.length) throw new Error('No latin @font-face blocks returned by Google Fonts');
  fs.writeFileSync(path.join(DIR, 'fonts.css'), out.join('\n') + '\n');
  return true;
}

module.exports = { ensureFonts };
