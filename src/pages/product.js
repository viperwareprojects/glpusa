const H = require('../lib/html');
const D = require('../data/catalog');
const { I, money } = H;

module.exports = function product(p) {
  const f = D.FORMS[p.form];
  const c = D.COMPOUNDS[p.compound];
  const sameCompound = D.byCompound(p.compound).filter((x) => x.sku !== p.sku);
  const sameForm = D.byForm(p.form).filter((x) => x.sku !== p.sku);
  const mainArt = H.productArt(p, { tilt: 0 });
  const angleArt = H.productArt(p, { tilt: p.form === 'pen' ? 14 : -9 });
  const pillArt = p.form === 'tablet' ? H.productArt(p, { variant: 'pill', tilt: -16 }) : '';
  const views = [
    ['front', 'Front', mainArt],
    ['angle', 'Angle', angleArt],
  ];
  if (pillArt) views.push(['pill', 'Tablet', pillArt]);

  const strengths = `<div class="strengths" role="group" aria-label="Strength">
    <div class="strength strength--auto"><input type="radio" name="strength" id="st-auto" value="auto" checked><label for="st-auto">Let my provider choose<small>Recommended</small></label></div>
    ${p.strengths.map((s, i) => `<div class="strength"><input type="radio" name="strength" id="st-${i}" value="${s.label}"><label for="st-${i}">${s.label}<small>${s.detail}${s.surcharge ? ` · +${money(s.surcharge)}/mo` : ''}</small></label></div>`).join('')}
  </div>`;
  const plans = `<div class="plans" role="group" aria-label="Plan length">${D.PLANS.map(
    (pl) => `<div class="plan"><input type="radio" name="plan" id="pl-${pl.key}" value="${pl.key}" ${pl.key === 'quarterly' ? 'checked' : ''}><label for="pl-${pl.key}"><span class="radio"></span><span><span class="pname">${pl.name}${pl.badge ? `<span class="badge">${pl.badge}</span>` : ''}</span><span class="pnote">${pl.note}</span></span><span class="pprice" data-plan-price="${pl.key}"><b class="num">${money(p.price[pl.key])}/mo</b><small>${pl.months === 1 ? 'billed monthly' : money(p.price[pl.key] * pl.months) + ' every ' + pl.months + ' mo'}</small></span></label></div>`
  ).join('')}</div>`;

  const ladder = `<div class="ladder" style="--c:${c.tint}">${p.strengths.map((s, i) => `<div class="ladder__step"><div class="ladder__bar" style="height:${28 + i * (72 / Math.max(1, p.strengths.length - 1))}px"></div><b>${s.label}</b><small>${s.detail.split('·')[1] ? s.detail.split('·')[1].trim() : s.detail}</small></div>`).join('')}</div>`;

  const body = `
<section class="wrap" style="padding-top:24px">
  <p class="crumbs"><a href="/">Home</a><span>/</span><a href="${f.path}">${f.name}</a><span>/</span><span>${p.name}</span></p>
  <div class="pdp mt-24">
    <div class="pdp__stage">
      <div class="pstage" data-pstage data-tilt>
        ${views.map(([k, , svg], i) => `<div data-view="${k}" ${i ? 'hidden' : ''} class="${k === 'pill' ? 'is-tablet' : H.artClass(p)}" style="height:100%;display:grid;place-items:center">${svg}</div>`).join('')}
        <div class="pstage__strength" data-stage-strength>${p.strengths[0].label} starter</div>
        <div class="pstage__label">Illustrative render. Compounded product; labeling varies by pharmacy.</div>
      </div>
      <div class="thumbs">${views.map(([k, label], i) => `<button class="thumb" data-thumb="${k}" aria-pressed="${i === 0}" aria-label="${label} view">${k === 'pill' ? H.productArt(p, { variant: 'pill', tilt: -16 }) : H.productArt(p, { tilt: k === 'angle' ? (p.form === 'pen' ? 14 : -9) : 0 })}</button>`).join('')}</div>
    </div>
    <div class="buybox" data-configurator="${p.sku}">
      <div class="row">${H.rxChip()}${H.compoundChip(p)}<span class="chip">${f.singular}</span><span class="chip chip--ok">Free shipping</span></div>
      <h1>${p.name}</h1>
      <p class="subtitle">${p.subtitle}</p>
      <div class="priceline"><span class="amt num" data-out="price">${money(p.price.quarterly)}</span><span class="per" data-out="cadence">per month, ${money(p.price.quarterly * 3)} billed every 3 months</span></div>
      <p class="micro">Provider review, supplies and shipping included. Not charged until a licensed provider approves your prescription.</p>
      <div class="cfg__label">Strength <span class="muted">Your provider confirms the starting strength</span></div>
      ${strengths}
      <p class="tiny mt-8" data-out="surcharge" hidden>Higher strengths use more medication per shipment. The surcharge is shown here and never added later.</p>
      <div class="cfg__label">Plan</div>
      ${plans}
      <div class="buybox__ctas">
        <a class="btn btn--primary btn--lg" data-intake-link href="/intake?sku=${p.sku}&strength=auto&plan=quarterly"><span data-out="cta">Start intake, ${money(p.price.quarterly)}/mo</span> ${I.arrow}</a>
        <button class="btn btn--secondary btn--lg" data-add-cart>Add to cart</button>
      </div>
      <p class="buybox__note">${I.checkCircle}<span>Three-minute intake. A licensed provider in your state reviews within 24 hours. You pay nothing if treatment is not right for you.</span></p>
      <ul class="buybox__bullets">${p.bullets.map((b) => `<li>${I.check}<span>${b}</span></li>`).join('')}</ul>
      <p class="tiny mt-16">Compare with ${sameCompound.map((x) => `<a class="link" href="/products/${x.sku}">the ${D.FORMS[x.form].singular.toLowerCase()}</a>`).join(' or ')}.</p>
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
        <p class="mt-16">${f.oneLiner}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <div class="between mb-32"><div><p class="eyebrow">How to take it</p><h2 class="h2 mt-8">${f.routine}.</h2></div></div>
    <div class="howto">${p.howTo.map(([h, t], i) => `<div class="howto__step"><div class="n">0${i + 1}</div><h4>${h}</h4><p>${t}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="two">
      <div>
        <p class="eyebrow">Dosing ladder</p>
        <h2 class="h2 mt-8">Start low. <span class="accent">Move up at your pace.</span></h2>
        <p class="lead mt-16">Almost everyone starts at ${p.strengths[0].label} and steps up roughly every four weeks, only if side effects are manageable. Your provider sets the pace; dose changes are included.</p>
        ${ladder}
      </div>
      <div class="fit">
        <div class="fit__col fit__col--good"><h4>${I.checkCircle} Good fit if</h4><ul>${p.goodFit.map((t) => `<li>${I.check}<span>${t}</span></li>`).join('')}</ul></div>
        <div class="fit__col fit__col--other"><h4>${I.info} Consider another form if</h4><ul>${p.otherForm.map((t) => `<li>${I.arrow}<span>${t}</span></li>`).join('')}</ul></div>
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

<section class="section">
  <div class="wrap">
    <div class="between mb-24"><div><p class="eyebrow">Same molecule, other forms</p><h2 class="h2 mt-8">${c.name} as a ${['tablet', 'vial', 'pen'].filter((k) => k !== p.form).map((k) => D.FORMS[k].singular.toLowerCase()).join(' or ')}.</h2></div><a class="link" href="/compare">Full comparison ${I.arrow}</a></div>
    <div class="tablewrap"><table class="compare">
      <thead><tr><th scope="col"><span class="sr-only">Feature</span></th>${D.byCompound(p.compound).map((x) => `<th scope="col" class="${x.sku === p.sku ? 'is-hi' : ''}">${D.FORMS[x.form].singular}<span class="sub">${x.sku === p.sku ? 'This product' : `<a class="link" href="/products/${x.sku}">Switch</a>`}</span></th>`).join('')}</tr></thead>
      <tbody>
        <tr><th scope="row">Routine</th>${D.byCompound(p.compound).map((x) => `<td class="${x.sku === p.sku ? 'is-hi' : ''}">${D.FORMS[x.form].routine}</td>`).join('')}</tr>
        <tr><th scope="row">Needle</th>${D.byCompound(p.compound).map((x) => `<td class="${x.sku === p.sku ? 'is-hi' : ''}">${D.FORMS[x.form].needle}</td>`).join('')}</tr>
        <tr><th scope="row">Storage</th>${D.byCompound(p.compound).map((x) => `<td class="${x.sku === p.sku ? 'is-hi' : ''}">${D.FORMS[x.form].storage}</td>`).join('')}</tr>
        <tr><th scope="row">From</th>${D.byCompound(p.compound).map((x) => `<td class="price ${x.sku === p.sku ? 'is-hi' : ''}"><span class="num">${money(x.price.semiannual)}/mo</span></td>`).join('')}</tr>
      </tbody>
    </table></div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <div class="grid grid-2" style="align-items:start">
      <div>
        <p class="eyebrow">Pricing and billing</p>
        <h2 class="h3 mt-8">How the plan works</h2>
        <ul class="icon-list mt-24">
          <li>${I.checkCircle}<span><strong>Monthly, 3-month or 6-month.</strong> Longer plans lower the per-month price. The total is billed at the start of each plan period.</span></li>
          <li>${I.checkCircle}<span><strong>Not charged until approved.</strong> Payment is only taken after a licensed provider writes your prescription.</span></li>
          <li>${I.checkCircle}<span><strong>No consultation fee, no insurance.</strong> Cash-pay keeps the price on the page the price you pay. FSA/HSA eligible.</span></li>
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
    <div class="related">${sameForm.concat(sameCompound).map((x) => `<a href="/products/${x.sku}"><div class="art">${H.productArt(x)}</div><div><b>${x.name}</b><small>${D.FORMS[x.form].tagline} · from ${money(x.price.semiannual)}/mo</small></div></a>`).join('')}</div>
  </div>
</section>

<div class="sticky-bar" data-sticky aria-hidden="true">
  <div class="wrap">
    <div class="sticky-bar__art">${mainArt}</div>
    <div><div class="sticky-bar__name">${p.name}</div><div class="sticky-bar__meta"><span data-out="price">${money(p.price.quarterly)}</span>/mo on <span data-out="plan-name">3 months</span> · <span data-out="strength">Provider-set strength</span></div></div>
    <a class="btn btn--primary" data-intake-link href="/intake?sku=${p.sku}&strength=auto&plan=quarterly">Start intake</a>
  </div>
</div>`;

  return H.layout({
    title: p.name,
    description: `${p.name}: ${f.tagline} Compounded ${c.name.toLowerCase()} from ${money(p.price.semiannual)}/mo with provider review, supplies and free shipping included. Rx only.`,
    path: `/products/${p.sku}`,
    body,
    bodyClass: 'page-product',
    jsonld: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      description: `${f.tagline} Compounded ${c.name.toLowerCase()}, prescription only.`,
      brand: { '@type': 'Brand', name: 'GLPUSA' },
      offers: { '@type': 'AggregateOffer', priceCurrency: 'USD', lowPrice: p.price.semiannual, highPrice: p.price.monthly, offerCount: 3, availability: 'https://schema.org/InStock', url: `${D.SITE.url}/products/${p.sku}` },
    },
  });
};
