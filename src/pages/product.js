const H = require('../lib/html');
const D = require('../data/catalog');
const { I, money } = H;

module.exports = function product(p) {
  const f = D.FORMS[p.form];
  const c = D.COMPOUNDS[p.compound];
  const maker = D.MAKERS[p.maker];
  const sameCompound = D.byCompound(p.compound).filter((x) => x.sku !== p.sku);
  const sameForm = D.byForm(p.form).filter((x) => x.sku !== p.sku);
  const related = [...new Map(sameForm.concat(sameCompound).map((x) => [x.sku, x])).values()].slice(0, 3);
  const starter = p.strengths[0];
  const mainArt = H.productArt(p, { tilt: 0, eager: true });

  const strengths = `<div class="strengths" role="group" aria-label="Strength">
    <div class="strength strength--auto"><input type="radio" name="strength" id="st-auto" value="auto" checked><label for="st-auto">Let my provider choose<small>Recommended · starts at ${starter.label}</small></label></div>
    ${p.strengths.map((s, i) => `<div class="strength"><input type="radio" name="strength" id="st-${i}" value="${s.label}"><label for="st-${i}">${s.label}<small>${s.detail} · ${money(s.price)}/mo</small></label></div>`).join('')}
  </div>`;

  const ladder = `<div class="ladder" style="--c:${c.tint}">${p.strengths.map((s, i) => `<div class="ladder__step"><div class="ladder__bar" style="height:${28 + i * (72 / Math.max(1, p.strengths.length - 1))}px"></div><b>${s.label}</b><small>${money(s.price)}/mo</small></div>`).join('')}</div>`;

  const body = `
<section class="wrap" style="padding-top:24px">
  <p class="crumbs"><a href="/">Home</a><span>/</span><a href="${f.path}">${f.name}</a><span>/</span><span>${p.name}</span></p>
  <div class="pdp mt-24">
    <div class="pdp__stage">
      <div class="pstage" data-pstage data-tilt>
        <div class="${H.artClass(p)}" style="height:100%;display:grid;place-items:center">${mainArt}</div>
        <div class="pstage__strength" data-stage-strength>${starter.label} starter</div>
        <div class="pstage__label">${H.hasImage(p) ? `Manufacturer product image. ${p.brand} is a trademark of ${maker.name}.` : p.compounded ? 'Illustrative render. Compounded product; pharmacy labeling varies.' : 'Illustrative render. Manufacturer-sealed product ships.'}</div>
      </div>
    </div>
    <div class="buybox" data-configurator="${p.sku}">
      <div class="row">${H.rxChip()}${H.makerChip(p)}${H.compoundChip(p)}<span class="chip">${f.singular}</span></div>
      <h1>${p.name}</h1>
      <p class="subtitle">${p.subtitle}</p>
      <div class="priceline"><span class="amt num" data-out="price">${money(starter.price)}</span><span class="per" data-out="cadence">per month at ${starter.label}, billed monthly</span></div>
      <p class="micro">Provider review, supplies and shipping included. No membership fee. Not charged until a licensed provider approves your prescription.</p>
      <div class="row mt-16">${H.fdaChip(p)}</div>
      <div class="cfg__label">Strength <span class="muted">Price follows your prescribed strength</span></div>
      ${strengths}
      <div class="buybox__ctas">
        <a class="btn btn--primary btn--lg" data-intake-link href="/intake?sku=${p.sku}&strength=auto"><span data-out="cta">Start intake, ${money(starter.price)}/mo</span> ${I.arrow}</a>
        <button class="btn btn--secondary btn--lg" data-add-cart>Add to cart</button>
      </div>
      <p class="buybox__note">${I.checkCircle}<span>Three-minute intake. A licensed provider in your state reviews within 24 hours. You pay nothing if treatment is not right for you.</span></p>
      <ul class="buybox__bullets">${p.bullets.map((b) => `<li>${I.check}<span>${b}</span></li>`).join('')}</ul>
      ${sameCompound.length ? `<p class="tiny mt-16">Same molecule, other forms: ${sameCompound.map((x) => `<a class="link" href="/products/${x.sku}">${x.name}</a>`).join(' · ')}.</p>` : ''}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid grid-2" style="align-items:start">
      <div class="card">
        <p class="eyebrow">What's in the box</p>
        ${H.checkList(p.inBox, 'included mt-16')}
      </div>
      <div class="card card--soft">
        <p class="eyebrow">About ${c.name.toLowerCase()}</p>
        <h3 class="h3 mt-8">${c.mechanism}</h3>
        <p class="muted mt-12">${c.blurb}</p>
        <p class="mt-16">${p.compounded ? `Compounded by a licensed US pharmacy on your prescription. Compounded medications are not FDA-approved and are not ${c.key === 'semaglutide' ? 'Wegovy\u00ae or Ozempic\u00ae' : 'Zepbound\u00ae or Mounjaro\u00ae'}; they contain the same active molecule at a lower monthly price.` : `${p.brand} is made by ${maker.name}. ${p.indication === 't2d' ? 'It is FDA-approved for type 2 diabetes; a licensed provider may prescribe it for weight management only where clinically appropriate.' : 'It is FDA-approved for chronic weight management in adults with obesity, or overweight with a weight-related condition, alongside diet and exercise.'}`}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <div class="between mb-32"><div><p class="eyebrow">How to take it</p><h2 class="h2 mt-8">${f.routine}.</h2></div><p class="tiny" style="max-width:40ch">The manufacturer's Instructions for Use ship with every order and override anything here.</p></div>
    <div class="howto">${p.howTo.map(([h, t], i) => `<div class="howto__step"><div class="n">0${i + 1}</div><h4>${h}</h4><p>${t}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="two">
      <div>
        <p class="eyebrow">Dosing ladder and price</p>
        <h2 class="h2 mt-8">Start low. <span class="accent">Move up at your pace.</span></h2>
        <p class="lead mt-16">Almost everyone starts at ${starter.label} and steps up roughly every four weeks, only if side effects are manageable. Your provider sets the pace. The price changes with the strength; every step is shown here before you start.</p>
        ${ladder}
      </div>
      <div class="fit">
        <div class="fit__col fit__col--good"><h4>${I.checkCircle} Good fit if</h4><ul>${p.goodFit.map((t) => `<li>${I.check}<span>${t}</span></li>`).join('')}</ul></div>
        <div class="fit__col fit__col--other"><h4>${I.info} Consider another product if</h4><ul>${p.otherForm.map((t) => `<li>${I.arrow}<span>${t}</span></li>`).join('')}</ul></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt" id="safety">
  <div class="wrap">
    <div class="safety">
      <h3>${I.warn} Important safety information</h3>
      <p class="warning"><strong>Warning: risk of thyroid C-cell tumors.</strong> ${D.SAFETY.warning}</p>
      <div class="cols">
        <div><h4>Do not use if</h4><ul>${D.SAFETY.doNotUse.map((t) => `<li>${t}</li>`).join('')}</ul></div>
        <div><h4>Tell your provider about</h4><ul>${D.SAFETY.tellProvider.map((t) => `<li>${t}</li>`).join('')}</ul></div>
        <div><h4>Common side effects</h4><ul>${D.SAFETY.common.map((t) => `<li>${t}</li>`).join('')}</ul></div>
        <div><h4>Stop and message your care team if</h4><ul>${D.SAFETY.stop.map((t) => `<li>${t}</li>`).join('')}</ul></div>
      </div>
      <p class="tiny mt-16" style="color:#4a3a22">${D.COMPLIANCE} <a class="link" href="/safety">Full safety information</a>.</p>
    </div>
  </div>
</section>

<section class="section section--alt" style="padding-top:0">
  <div class="wrap">
    <div class="grid grid-2" style="align-items:start">
      <div>
        <p class="eyebrow">Pricing and billing</p>
        <h2 class="h3 mt-8">How the plan works</h2>
        <ul class="icon-list mt-24">
          <li>${I.checkCircle}<span><strong>Billed monthly, per strength.</strong> The price follows the strength you are prescribed. Step-ups are shown before they happen.</span></li>
          <li>${I.checkCircle}<span><strong>Not charged until approved.</strong> Payment is only taken after a licensed provider writes your prescription.</span></li>
          <li>${I.checkCircle}<span><strong>No consultation fee, no membership.</strong> Cash-pay keeps the price on the page the price you pay. FSA/HSA eligible.</span></li>
          <li>${I.checkCircle}<span><strong>Pause or cancel</strong> from your account before the next fulfillment date. Shipped medication cannot be returned.</span></li>
        </ul>
      </div>
      <div>
        <p class="eyebrow mb-16">Product questions</p>
        ${H.accordion(p.faq.concat([['What strength will I start on?', D.FAQ.find((x) => x.q === 'What strength will I start on?').a]]), { id: 'faq' })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <p class="eyebrow mb-16">You might also consider</p>
    <div class="related">${related.map((x) => `<a href="/products/${x.sku}"><div class="art">${H.productArt(x)}</div><div><b>${x.name}</b><small>${D.FORMS[x.form].routine} · from ${money(D.minPrice(x))}/mo</small></div></a>`).join('')}</div>
  </div>
</section>

<div class="sticky-bar" data-sticky aria-hidden="true">
  <div class="wrap">
    <div class="sticky-bar__art">${H.productArt(p)}</div>
    <div><div class="sticky-bar__name">${p.name}</div><div class="sticky-bar__meta"><span data-out="price">${money(starter.price)}</span>/mo · <span data-out="strength">Provider-set strength</span></div></div>
    <a class="btn btn--primary" data-intake-link href="/intake?sku=${p.sku}&strength=auto">Start intake</a>
  </div>
</div>`;

  return H.layout({
    title: p.name,
    description: `${p.name}${p.compounded ? '' : ' by ' + maker.name}: ${f.tagline} From ${money(D.minPrice(p))}/mo with provider review and free shipping. Prescription only.`,
    path: `/products/${p.sku}`,
    body,
    bodyClass: 'page-product',
    jsonld: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      description: `${f.tagline} ${p.brand} (${c.name.toLowerCase()}) by ${maker.name}, prescription only.`,
      brand: { '@type': 'Brand', name: p.compounded ? 'GLPUSA' : maker.name },
      offers: { '@type': 'AggregateOffer', priceCurrency: 'USD', lowPrice: D.minPrice(p), highPrice: D.maxPrice(p), offerCount: p.strengths.length, availability: 'https://schema.org/InStock', url: `${D.SITE.url}/products/${p.sku}` },
    },
  });
};
