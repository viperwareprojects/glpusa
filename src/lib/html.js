// Layout + component library. Every page is a function returning a full HTML document via layout().
const fs = require('fs');
const path = require('path');
const art = require('../art/gen');
const D = require('../data/catalog');
const STATIC = path.join(__dirname, '..', 'static');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const money = (n) => `$${Number(n).toLocaleString('en-US')}`;

/* ---------- icons (1.5px line, currentColor) ---------- */
const I = {
  chevron: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  circleArrow: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.25"/><path d="M9.5 14.5l5-5M10.5 9.5h4v4"/></svg>',
  pill: '<svg class="ico" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M160,160l-50.75,50.75a45.26,45.26,0,0,1-64,0h0a45.26,45.26,0,0,1,0-64L96,96Z" opacity="0.2"/><path d="M216.43,39.6a53.27,53.27,0,0,0-75.33,0L39.6,141.09a53.26,53.26,0,0,0,75.32,75.31L216.43,114.91A53.32,53.32,0,0,0,216.43,39.6ZM103.61,205.09h0a37.26,37.26,0,0,1-52.7-52.69L96,107.31,148.7,160ZM205.11,103.6,160,148.69,107.32,96l45.1-45.09a37.26,37.26,0,0,1,52.69,52.69ZM189.68,82.34a8,8,0,0,1,0,11.32l-24,24a8,8,0,1,1-11.31-11.32l24-24A8,8,0,0,1,189.68,82.34Z"/></svg>',
  drop: '<svg class="ico" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M208,144a80,80,0,0,1-160,0c0-72,80-128,80-128S208,72,208,144Z" opacity="0.2"/><path d="M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
  checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>',
  arrow: '<svg class="arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  cart: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L21 8H6.2"/><circle cx="9.5" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  stethoscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3v6a5 5 0 0 0 10 0V3"/><path d="M10 14v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5.5 9A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7.5 15h9"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
  message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  needle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l6-6M8 16l8-8M14 4l6 6M16 6l2 2M12 10l2 2"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/></svg>',
  snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18M6 6l12 12M18 6L6 18"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8l9-4 9 4-9 4z"/><path d="M3 8v8l9 4 9-4V8"/><path d="M12 12v8"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
};

/* ---------- product art: real product photo, SVG render as fallback ---------- */
let artSeq = 0;
const hasImage = (p) => !!(p.image && fs.existsSync(path.join(STATIC, p.image.src.replace(/^\//, ''))));
const plain = (p) => p.brand.toLowerCase().replace(/[\u00ae\u2122]/g, '');
function productArt(p, opts = {}) {
  if (hasImage(p)) return `<img class="prodimg prodimg--${p.image.fit || 'tall'}" src="${p.image.src}" alt="${esc(p.image.alt)}" width="1200" height="1200" ${opts.eager ? '' : 'loading="lazy"'} decoding="async">`;
  const c = D.COMPOUNDS[p.compound];
  const id = `a${++artSeq}`;
  const tilt = opts.tilt ?? 0;
  const label = p.compounded ? p.compound : plain(p);
  if (p.form === 'vial') return art.vial({ tint: c.tint, name: label, sub: p.compounded ? '' : p.strengths[0].label, brand: 'glpusa', id, tilt });
  if (p.form === 'pen') return art.pen({ tint: c.tint, name: label, sub: p.strengths[0].label, dose: p.strengths[0].label.replace(' mg', ''), brand: 'glpusa', id, tilt });
  return art.bottle({ tint: c.tint, name: label, sub: p.strengths[0].label + ' tablets', brand: 'glpusa', id, tilt });
}
function artClass(p) { return p.form === 'tablet' ? 'art-tablet is-tablet' : p.form === 'pen' ? 'is-pen' : 'is-vial'; }

/* ---------- small components ---------- */
const makerChip = (p) => `<span class="chip chip--${p.maker}">${D.MAKERS[p.maker].name}</span>`;
const compoundChip = (p) => `<span class="chip chip--${p.compound === 'semaglutide' ? 'sema' : p.compound === 'tirzepatide' ? 'tirz' : 'orfo'}"><i class="dot"></i>${D.COMPOUNDS[p.compound].name}</span>`;
const fdaChip = (p) => (p.compounded ? '<span class="chip chip--warn">Compounded · not FDA-approved</span>' : p.indication === 't2d' ? '<span class="chip chip--warn">FDA-approved for type 2 diabetes</span>' : '<span class="chip chip--ok">FDA-approved for weight loss</span>');
const rxChip = () => '<span class="chip chip--rx">Rx only</span>';
const fromPrice = (p, cls = 'from') => `<span class="${cls}"><small>From</small> ${money(D.minPrice(p))}<small>/mo</small></span>`;
const btn = (label, href, cls = 'btn--primary', extra = '') => `<a class="btn ${cls}" href="${href}" ${extra}>${label}</a>`;
const checkList = (items, cls = 'included') => `<ul class="${cls}">${items.map((t) => `<li>${I.checkCircle}<span>${t}</span></li>`).join('')}</ul>`;

function productCard(p) {
  const f = D.FORMS[p.form];
  return `<article class="pcard" data-form="${p.form}" data-compound="${p.compound}" data-maker="${p.maker}">
  <a class="pcard__art" href="/products/${p.sku}" aria-label="${esc(p.name)}">
    <div class="pcard__badges">${rxChip()}${p.badge ? `<span class="chip" style="background:#fff">${p.badge}</span>` : ''}</div>
    <div class="${artClass(p)}" style="display:contents">${productArt(p, { tilt: p.form === 'tablet' ? -5 : p.form === 'pen' ? 8 : 0 })}</div>
  </a>
  <div class="pcard__body">
    <div class="row" style="gap:6px">${makerChip(p)}${compoundChip(p)}</div>
    <h3><a href="/products/${p.sku}">${p.name}</a></h3>
    <p class="pcard__sub">${p.subtitle} ${f.routine}.</p>
    <div class="pcard__foot">${fromPrice(p)}<a class="btn btn--secondary btn--sm" href="/products/${p.sku}">Choose strength</a></div>
  </div>
</article>`;
}

function formCard(formKey, { hero = false, index = 0, sku } = {}) {
  const f = D.FORMS[formKey];
  const list = D.byForm(formKey);
  const lead = sku ? D.product(sku) : list.find((p) => p.indication === 'weight') || list[0];
  const facts = [
    [I.calendar, f.routine],
    [I.needle, f.needle],
    [I.snow, f.storage],
  ];
  const tilt = formKey === 'tablet' ? -6 : formKey === 'pen' ? 10 : -4;
  return `<a class="formcard ${hero ? 'formcard--hero' : ''}" href="${f.path}" data-form="${formKey}" style="--i:${index}">
  <div class="formcard__art">${hero ? '<span class="chip chip--rx formcard__chip">Rx only</span>' : ''}<div class="formcard__float ${artClass(lead)}">${productArt(lead, { tilt })}</div></div>
  <div class="formcard__body">
    <h3>${f.name}</h3>
    <p class="muted">${list.map((p) => p.brand).filter((v, i, a) => a.indexOf(v) === i).join(' · ')}</p>
    <ul class="formcard__facts">${facts.map(([ic, t]) => `<li>${ic}${t}</li>`).join('')}</ul>
    <div class="formcard__foot"><span class="from"><small>From</small> ${money(D.fromPrice(list))}<small>/mo</small></span><span class="${hero ? 'btn btn--secondary btn--sm' : 'link'}">See ${hero ? f.singular.toLowerCase() + 's' : f.name.toLowerCase()} ${I.arrow}</span></div>
  </div>
</a>`;
}

function accordion(items, { id = 'faq', open = -1 } = {}) {
  return `<div class="acc" data-accordion id="${id}">${items
    .map((it, i) => {
      const q = Array.isArray(it) ? it[0] : it.q;
      const a = Array.isArray(it) ? it[1] : it.a;
      const slug = `${id}-${q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60)}`;
      const isOpen = i === open;
      return `<div class="acc__item" id="${slug}" data-q="${esc(q.toLowerCase())}">
  <h3><button class="acc__btn" aria-expanded="${isOpen}" aria-controls="${slug}-p"><span>${q}</span><span class="plus">${I.plus}</span></button></h3>
  <div class="acc__panel ${isOpen ? 'is-open' : ''}" id="${slug}-p"><div><p>${a}</p></div></div>
</div>`;
    })
    .join('')}</div>`;
}

function categoryAccordion() {
  const forms = Object.keys(D.FORMS);
  return `<div class="acc acc--cat" data-accordion id="lineup-cats">${forms.map((key) => {
    const f = D.FORMS[key];
    const list = D.byForm(key);
    return `<div class="acc__item" id="cat-${key}" data-q="${esc(f.name.toLowerCase())}">
  <h3><button class="acc__btn" aria-expanded="false" aria-controls="cat-${key}-p"><span class="acc__title"><b>${f.name}</b><small>${list.length} products · ${f.tagline}</small></span><span class="acc__from"><small>From</small> ${money(D.fromPrice(list))}<small>/mo</small></span><span class="plus">${I.plus}</span></button></h3>
  <div class="acc__panel" id="cat-${key}-p"><div>
    <ul class="plist">${list.map((p) => `<li><a href="/products/${p.sku}"><div class="plist__art">${productArt(p)}</div><div class="plist__body"><div class="row" style="gap:6px">${makerChip(p)}${compoundChip(p)}${p.badge ? `<span class="chip">${p.badge}</span>` : ''}</div><b>${p.name}</b><small>${p.subtitle} ${D.FORMS[p.form].routine}.</small></div><div class="plist__price"><small>From</small> ${money(D.minPrice(p))}<small>/mo</small></div><span class="btn btn--secondary btn--sm">Choose strength</span></a></li>`).join('')}</ul>
    <p class="plist__more"><a class="link" href="${f.path}">Everything about ${f.name.toLowerCase()} ${I.arrow}</a></p>
  </div></div>
</div>`;
  }).join('')}</div>`;
}

function steps() {
  const S = [
    ['Answer the intake', 'Sixty seconds on where you live, your numbers and your history. No appointment.', '60 sec'],
    ['A licensed provider reviews it', 'A provider licensed in your state reads your intake and messages you if they have questions.', 'Within 24 hours'],
    ['Approved? Then you are charged', 'Not before. If treatment is not right for you, you pay nothing.', 'No charge until approved'],
    ['It ships free', 'Prepared by a licensed US pharmacy, in a plain box. Vials cold-packed.', '3–5 business days'],
    ['Adjust as you go', 'Dose changes, product switches and messaging are included. Pause or cancel from your account.', 'Included'],
  ];
  return `<div class="steps" data-stepper><div class="steps__line"><i></i></div>${S.map(
    ([h, p, m], i) => `<div class="step"><div class="step__num">${i + 1}</div><h3>${h}</h3><p>${p}</p><div class="meta">${m}</div></div>`
  ).join('')}</div>`;
}

function compareTable({ highlight = '', full = false } = {}) {
  // Aligned column cards: a label column plus one card per form. Rows are display:contents so every row lines up across the cards.
  const forms = Object.keys(D.FORMS);
  const hi = (f) => (highlight === f ? ' is-hi' : '');
  const ROW_ICON = { Products: I.box, Routine: I.calendar, Needle: I.needle, Storage: I.snow, Absorption: I.flask, Travel: I.truck, Supplies: I.bag, 'Best if…': I.checkCircle, 'Consider another form if…': I.info };
  const HEAD_ICON = { tablet: I.pill, vial: I.drop };
  const row = (label, fn, kind = 'plain') => `<div class="cmp__row cmp__row--${kind}" role="row"><div class="cmp__lab" role="rowheader">${ROW_ICON[label] || ''}<span>${label}</span></div>${forms.map((f) => `<div class="cmp__cell cmp__cell--${kind}${hi(f)}" data-col="${f}" role="cell"><span class="cmp__mlab" aria-hidden="true">${label}</span>${fn(f)}</div>`).join('')}</div>`;
  const rows = [
    row('Products', (f) => `<div class="cmp-prods">${D.byForm(f).map((p) => `<a class="cmp-prod" href="/products/${p.sku}"><span class="cmp-prod__img"><img src="${p.image.src}" alt="" width="40" height="40" loading="lazy" decoding="async"></span><span class="cmp-prod__name">${p.name}</span></a>`).join('')}</div>`, 'prod'),
    row('Routine', (f) => D.FORMS[f].routine),
    row('Needle', (f) => D.FORMS[f].needle),
    row('Storage', (f) => D.FORMS[f].storage),
    row('Absorption', (f) => (f === 'tablet' ? 'Less predictable than an injection; dissolves under the tongue' : 'Predictable, weekly')),
    row('Travel', (f) => (f === 'tablet' ? 'Easiest. No cooler.' : 'Cooler bag and syringes')),
    row('Supplies', (f) => (f === 'tablet' ? 'None' : 'Syringes, swabs, sharps pouch (included)')),
    row('Best if…', (f) => `<p class="cmp-note cmp-note--best"><b>Best if</b> ${D.FORMS[f].bestIf}</p>`, 'best'),
  ];
  if (full) rows.push(row('Consider another form if…', (f) => `<p class="cmp-note cmp-note--alt"><b>Consider another form if</b> ${D.FORMS[f].considerIf}</p>`, 'alt'));
  const head = `<div class="cmp__row cmp__row--head" role="row"><div class="cmp__lab cmp__corner" role="columnheader"><span class="sr-only">Feature</span></div>${forms.map((f) => `<div class="cmp__cell cmp__head cmp__head--${f}${hi(f)}" data-col="${f}" role="columnheader"><span class="cmp__ico">${HEAD_ICON[f] || ''}</span><span class="cmp__name">${D.FORMS[f].singular}</span><span class="cmp__sub">${D.FORMS[f].tagline}</span><span class="cmp__price"><small>From</small> ${money(D.fromPrice(D.byForm(f)))}<small>/mo</small></span></div>`).join('')}</div>`;
  const cta = `<div class="cmp__row cmp__row--cta" role="row"><div class="cmp__lab" role="rowheader"><span class="sr-only">Browse</span></div>${forms.map((f) => `<div class="cmp__cell cmp__cta${hi(f)}" data-col="${f}" role="cell"><a class="btn btn--block cmp__btn cmp__btn--${f}" href="${D.FORMS[f].path}">See ${D.FORMS[f].name.toLowerCase()} ${I.arrow}</a></div>`).join('')}</div>`;
  return `<div class="cmp" data-compare role="table" aria-label="${forms.map((f) => D.FORMS[f].singular).join(' and ')} compared">
${head}
${rows.join('\n')}
${cta}
</div>`;
}

function priceStrip({ summary = false } = {}) {
  if (summary) {
    return `<div class="pricegrid">${Object.keys(D.FORMS).map((key) => {
      const f = D.FORMS[key];
      const list = D.byForm(key);
      const lead = list.find((p) => p.indication === 'weight') || list[0];
      return `<a class="pricecard" href="${f.path}">
  <div class="pricecard__art">${productArt(lead)}</div>
  <div><div class="pricecard__name">${f.name}</div><div class="pricecard__meta">${list.map((p) => p.brand).filter((v, i, a) => a.indexOf(v) === i).join(' · ')}</div></div>
  <div class="pricecard__price"><div class="amt num"><small>from</small> ${D.fromPrice(list)}<small>/mo</small></div><div class="tot">${list.length} products</div></div>
</a>`;
    }).join('')}</div>`;
  }
  return `<div class="pricegrid">${D.PRODUCTS.map(
    (p) => `<a class="pricecard" href="/products/${p.sku}">
  <div class="pricecard__art">${productArt(p)}</div>
  <div><div class="pricecard__name">${p.name}</div><div class="pricecard__meta">${D.MAKERS[p.maker].name} \u00b7 ${D.FORMS[p.form].routine}</div></div>
  <div class="pricecard__price"><div class="amt num"><small>from</small> ${D.minPrice(p)}<small>/mo</small></div><div class="tot">${D.minPrice(p) === D.maxPrice(p) ? 'all strengths' : `up to ${money(D.maxPrice(p))}/mo by strength`}</div></div>
</a>`
  ).join('')}</div>`;
}

function trustStrip() {
  const T = [
    [I.shield, 'Compounded, and labeled as such', 'Compounded semaglutide and tirzepatide, prepared by licensed US pharmacies on your prescription, labeled as compounded on every page.'],
    [I.stethoscope, 'Licensed US providers', 'Every intake is reviewed by a provider licensed in your state. Asynchronous, within 24 hours.'],
    [I.flask, 'Licensed US pharmacies', 'Dispensed by licensed, accredited US pharmacies. Cold chain tracked to your door.'],
    [I.pause, 'Pause or cancel any time', 'From your account, before the next fulfillment date. You keep what already shipped.'],
  ];
  return `<div class="trust">${T.map(([ic, h, p]) => `<div class="trust__item"><div class="ico">${ic}</div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`;
}

function ctaBand({ headline = 'Start today. Pay only if a provider approves you.', sub = 'Sixty seconds of questions. A licensed provider reviews within 24 hours. No charge until you are approved.' } = {}) {
  return `<div class="cta-band">
  <div><h2 class="h2">${headline}</h2><p class="lead mt-16" style="color:rgba(246,244,238,.75)">${sub}</p></div>
  <div class="cta-band__right">
    <a class="btn btn--white btn--lg" href="/intake">Start intake ${I.arrow}</a>
    <div class="chips"><span class="chip">Rx only</span><span class="chip">Free shipping</span><span class="chip">FSA / HSA eligible</span><span class="chip">No membership fee</span></div>
  </div>
</div>`;
}

function quiz({ compact = false } = {}) {
  const Q = [
    ['How do you feel about a small weekly injection?', [['fine', 'Fine', 'A thin needle, once a week'], ['rather-not', 'I would rather not', 'I would avoid it if I can'], ['no', 'Absolutely not', 'No needles']]],
    ['Which routine would you actually keep?', [['daily', 'A daily pill', 'One tablet a day'], ['weekly', 'A weekly task', 'Same day each week, then forget it']]],
    ['What matters more?', [['price', 'The lowest price', 'I do not mind a little setup'], ['ease', 'The easiest routine', 'I will pay a bit more for it']]],
    ['Which molecule are you leaning toward?', [['semaglutide', 'Semaglutide', 'The original GLP-1, lower starting price'], ['tirzepatide', 'Tirzepatide', 'Dual-action; more weight loss on average in trials'], ['unsure', 'Let my provider decide', 'Recommended']]],
  ];
  return `<div class="quiz" data-quiz>
  <div class="quiz__prog">${Q.map((_, i) => `<i class="${i === 0 ? 'is-on' : ''}"></i>`).join('')}</div>
  ${Q.map(([q, opts], i) => `<div class="quiz__q ${i === 0 ? 'is-on' : ''}" data-q="${i}"><p class="eyebrow">Question ${i + 1} of ${Q.length}</p><h3 class="mt-8">${q}</h3><div class="quiz__opts">${opts.map(([v, l, s]) => `<button class="quiz__opt" data-answer="${v}"><span>${l}<small>${s}</small></span>${I.arrow}</button>`).join('')}</div>${i > 0 ? '<button class="quiz__back" data-quiz-back>Back</button>' : ''}</div>`).join('')}
  <div class="quiz__result" data-quiz-result>
    <div class="art" data-result-art></div>
    <div>
      <p class="eyebrow">Our recommendation</p>
      <h3 class="h3 mt-8" data-result-name></h3>
      <p class="muted mt-8" data-result-why></p>
      <div class="row mt-16"><a class="btn btn--primary" data-result-link href="/">Choose strength ${I.arrow}</a><button class="btn btn--ghost" data-quiz-restart>Start over</button></div>
      <p class="tiny mt-16">Your provider sets the starting strength. Prices are per month at the starting strength.</p>
    </div>
  </div>
</div>`;
}

/* ---------- header / footer / layout ---------- */
function header(path) {
  // Willow-style bar: uppercase navy nav with two menus, filled Get started, Log in with a circled arrow.
  const cur = (href) => (path === href || (href !== '/' && path.startsWith(href + '/')) ? 'aria-current="page"' : '');
  const within = (hrefs) => (hrefs.some((h) => path === h || path.startsWith(h + '/')) ? ' is-current' : '');
  const menu = (label, items, extra = []) => `<div class="nav__item" data-menu><button class="nav__btn${within(items.map((i) => i[0]).concat(extra))}" type="button" aria-haspopup="true" aria-expanded="false">${label} ${I.chevron}</button><div class="menu" role="menu">${items.map(([h, l, d]) => `<a role="menuitem" href="${h}" ${cur(h)}><b>${l}</b><small>${d}</small></a>`).join('')}</div></div>`;
  const treatments = [['/tablets', 'Tablets', 'Daily. No needle, no fridge.'], ['/injectable-vials', 'Injectable vials', 'Weekly. Our lowest prices.'], ['/compare', 'Compare forms', 'Tablet or vial, side by side.'], ['/find-my-form', 'Find my form', 'Four questions, one recommendation.']];
  const learn = [['/how-it-works', 'How it works', 'Intake to first dose in under 24 hours.'], ['/faq', 'FAQ', 'Questions, answered plainly.'], ['/safety', 'Safety', 'Standards, side effects, who should wait.']];
  return `<header class="header" data-header>
  <div class="wrap">
    <a class="logo" href="/" aria-label="GLPUSA home">glpusa</a>
    <nav class="nav" aria-label="Primary">${menu('Treatments', treatments, ['/products'])}${menu('Learn', learn)}<a class="nav__link" href="/pricing" ${cur('/pricing')}>Pricing</a><a class="nav__link" href="/about" ${cur('/about')}>About</a></nav>
    <div class="header__actions">
      <a class="btn btn--bar" href="/intake">Get started</a>
      <a class="header__login" href="/account">Log in ${I.circleArrow}</a>
      <button class="iconbtn" data-cart-open aria-label="Open cart">${I.cart}<span class="count" data-cart-count hidden>0</span></button>
      <button class="iconbtn burger" data-nav-toggle aria-label="Open menu" aria-expanded="false">${I.menu}</button>
    </div>
  </div>
</header>
<div class="mobile-nav" data-mobile-nav aria-hidden="true">
  <div class="mobile-nav__top"><a class="logo" href="/">glpusa</a><button class="iconbtn" data-nav-toggle aria-label="Close menu">${I.x}</button></div>
  <div class="mt-24"><a class="big" href="/tablets">Tablets</a><a class="big" href="/injectable-vials">Vials</a><a class="big" href="/compare">Compare</a></div>
  <div class="sub"><a href="/how-it-works">How it works</a><a href="/pricing">Pricing</a><a href="/find-my-form">Find my form</a><a href="/safety">Safety</a><a href="/faq">FAQ</a><a href="/about">About</a><a href="/contact">Contact</a><a href="/account">Log in</a></div>
  <div class="mobile-nav__cta"><a class="btn btn--primary btn--lg" href="/intake">Get started</a></div>
</div>`;
}

function footer() {
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer__grid">
      <div><a class="logo" href="/">glpusa</a><p class="tagline">Compounded semaglutide and tirzepatide. Tablet or vial. Prescribed by licensed US providers, prepared by licensed US pharmacies.</p></div>
      <div><h4>Products</h4><ul>${D.PRODUCTS.map((p) => `<li><a href="/products/${p.sku}">${p.name}</a></li>`).join('')}</ul></div>
      <div><h4>Learn</h4><ul><li><a href="/how-it-works">How it works</a></li><li><a href="/compare">Compare</a></li><li><a href="/pricing">Pricing</a></li><li><a href="/safety">Safety information</a></li><li><a href="/faq">FAQ</a></li><li><a href="/find-my-form">Find my form</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="/about">About</a></li><li><a href="/contact">Contact</a></li><li><a href="/account">Account</a></li></ul></div>
      <div><h4>Legal</h4><ul><li><a href="/legal/terms">Terms of service</a></li><li><a href="/legal/privacy">Privacy policy</a></li><li><a href="/legal/telehealth-consent">Telehealth consent</a></li><li><a href="/legal/shipping-returns">Shipping and returns</a></li><li><a href="/legal/accessibility">Accessibility</a></li></ul></div>
    </div>
    <div class="footer__bottom">
      <p class="compliance">${D.COMPLIANCE}</p>
      <p class="compliance">Availability varies by state; the intake confirms availability before any personal information is entered. Pharmacy and medical-group partners are named on the Safety and About pages as they are contracted.</p>
      <div class="footer__legal"><span>© ${new Date().getFullYear()} GLPUSA</span><a href="/legal/privacy#health-data">Consumer health data</a><a href="/legal/privacy#choices">Your privacy choices</a></div>
    </div>
  </div>
</footer>`;
}

function cartDrawer() {
  return `<div class="backdrop" data-backdrop></div>
<aside class="drawer" data-cart-drawer aria-label="Cart" aria-hidden="true">
  <div class="drawer__head"><h2>Your plan</h2><button class="iconbtn" data-cart-close aria-label="Close cart">${I.x}</button></div>
  <div class="drawer__body" data-cart-body></div>
  <div class="drawer__foot" data-cart-foot></div>
</aside>`;
}

function layout({ title, description, path, body, bodyClass = '', jsonld = null, noindex = false }) {
  const fullTitle = path === '/' ? `${D.SITE.name} — ${D.SITE.tagline}` : `${title} — ${D.SITE.name}`;
  const catalogJson = JSON.stringify({
    products: D.PRODUCTS.map((p) => ({ sku: p.sku, name: p.name, brand: p.brand, form: p.form, compound: p.compound, maker: p.maker, indication: p.indication, strengths: p.strengths, unit: p.unit, inBox: p.inBox, minPrice: D.minPrice(p) })),
    forms: Object.values(D.FORMS).map((f) => ({ key: f.key, name: f.name, singular: f.singular, path: f.path, tagline: f.tagline })),
    statesUnavailable: D.STATES_UNAVAILABLE,
  }).replace(/</g, '\\u003c');
  const artJson = JSON.stringify(Object.fromEntries(D.PRODUCTS.map((p) => [p.sku, productArt(p, { tilt: 0 })]))).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${D.SITE.url}${path === '/' ? '' : path}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${D.SITE.name}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${D.SITE.url}${path === '/' ? '' : path}">
<meta property="og:image" content="${D.SITE.shareUrl || D.SITE.url}/og.jpg?v=8">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="GLPUSA compounded semaglutide and tirzepatide: a daily tablet or a weekly vial">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/InterTight-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/Inter-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/site.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body class="${bodyClass}" data-path="${path}">
<a class="skip" href="#main">Skip to content</a>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
${cartDrawer()}
<script type="application/json" id="glpusa-catalog">${catalogJson}</script>
<script type="application/json" id="glpusa-art">${artJson}</script>
<script src="/site.js" defer></script>
</body>
</html>`;
}

module.exports = { esc, money, I, hasImage, productArt, artClass, makerChip, compoundChip, rxChip, fdaChip, fromPrice, btn, checkList, productCard, formCard, accordion, categoryAccordion, steps, compareTable, priceStrip, trustStrip, ctaBand, quiz, layout };
