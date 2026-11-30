const H = require('../lib/html');
const D = require('../data/catalog');
const { I, money } = H;

module.exports = function home() {

  // Hero trio: vial, tablet, pen — three even, centered columns on one floating stage.
  const trio = [
    { form: 'vial', p: D.product('tirzepatide-vial'), art: H.productArt(D.product('tirzepatide-vial'), { tilt: -6 }), label: 'Injectable vial' },
    { form: 'tablet', p: D.product('semaglutide-tablets'), art: H.productArt(D.product('semaglutide-tablets'), { tilt: -5 }), label: 'Tablet' },
    { form: 'pen', p: D.product('tirzepatide-pen'), art: H.productArt(D.product('tirzepatide-pen'), { tilt: 8 }), label: 'Injectable pen' },
  ];
  const body = `
<section class="hero hero--center">
  <div class="wrap">
    <div class="hero__copy hero__copy--center">
      <p class="eyebrow">Semaglutide · Tirzepatide · Prescription only</p>
      <h1 class="h1 mt-16">Weight loss, in the form you'll actually <span class="accent">stick with.</span></h1>
      <p class="lead">Semaglutide and tirzepatide as a weekly vial, a daily tablet, or a disposable pen. Prescribed by a licensed US provider, compounded by a licensed US pharmacy, shipped free.</p>
      <div class="hero__ctas">
        <a class="btn btn--primary btn--lg" href="/intake">Get started ${I.arrow}</a>
        <a class="btn btn--secondary btn--lg" href="/find-my-form">Find my form</a>
      </div>
      <ul class="hero__trust">
        <li>${I.checkCircle} Not charged until approved</li>
        <li>${I.checkCircle} Provider review within 24 hours</li>
        <li>${I.checkCircle} Free, unmarked shipping</li>
      </ul>
    </div>
    <div class="trio" data-tilt>
      <div class="trio__pill"><span class="chip chip--rx">Rx only</span><span class="chip" style="background:#fff">Compounded in the USA</span></div>
      ${trio.map((t, i) => `<div class="trio__col" style="--i:${i};--glow:${D.COMPOUNDS[t.p.compound].tint}">
        <a class="trio__art ${H.artClass(t.p)}" href="${D.FORMS[t.form].path}" aria-label="${t.label}">${t.art}</a>
        <div class="trio__label"><b>${t.label}</b><span>${D.FORMS[t.form].tagline}</span></div>
        <a class="trio__price" href="${D.FORMS[t.form].path}"><small>From</small> ${money(D.fromPrice(D.byForm(t.form)))}<small>/mo</small> ${I.arrow}</a>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="between mb-32">
      <div><p class="eyebrow">Three forms</p><h2 class="h2 mt-8">Three ways to take it. <span class="accent">One molecule choice.</span></h2></div>
      <p class="lead" style="max-width:38ch">Pick the form that fits your life. Your provider picks the dose and moves it at your pace.</p>
    </div>
    <div class="grid grid-3">${['tablet', 'vial', 'pen'].map((f) => H.formCard(f)).join('')}</div>
  </div>
</section>

<section class="section section--alt" id="lineup">
  <div class="wrap">
    <div class="between mb-24">
      <div><p class="eyebrow">The full lineup</p><h2 class="h2 mt-8">Six products. Two molecules. No filler.</h2></div>
      <div class="filters" data-filter-group="#catalog" role="group" aria-label="Filter products">
        <button class="chip" data-filter="all" aria-pressed="true">All</button>
        <button class="chip" data-filter="tablet" aria-pressed="false">Tablets</button>
        <button class="chip" data-filter="vial" aria-pressed="false">Vials</button>
        <button class="chip" data-filter="pen" aria-pressed="false">Pens</button>
        <button class="chip" data-filter="semaglutide" aria-pressed="false">Semaglutide</button>
        <button class="chip" data-filter="tirzepatide" aria-pressed="false">Tirzepatide</button>
      </div>
    </div>
    <div class="grid grid-3" id="catalog">${D.PRODUCTS.map((p) => H.productCard(p)).join('')}</div>
    <p class="tiny mt-24">Prices shown are the 6-month plan per month. Every price includes the provider review, dose changes, supplies, messaging and shipping. You are not charged until a licensed provider approves your prescription.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="between mb-48">
      <div><p class="eyebrow">How it works</p><h2 class="h2 mt-8">From intake to first dose <span class="accent">in under a week.</span></h2></div>
      <a class="btn btn--secondary" href="/how-it-works">Every step in detail ${I.arrow}</a>
    </div>
    ${H.steps()}
  </div>
</section>

<section class="section section--alt" data-form-switch="vial">
  <div class="wrap">
    <div class="between mb-32">
      <div><p class="eyebrow">Honest comparison</p><h2 class="h2 mt-8">Tablet, vial or pen? <span class="accent">The straight answer.</span></h2></div>
      <div class="seg" style="margin-top:0" role="group" aria-label="Highlight a form">
        <button class="seg__btn" data-form="tablet" aria-pressed="false">Tablet</button>
        <button class="seg__btn" data-form="vial" aria-pressed="true">Vial</button>
        <button class="seg__btn" data-form="pen" aria-pressed="false">Pen</button>
      </div>
    </div>
    ${H.compareTable({ highlight: 'vial' })}
    <p class="tiny mt-16">Tablets absorb less predictably than injections, so the morning rule matters. Vials are the lowest price. Pens cost more for the convenience. We say that out loud because you will find out anyway.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="mb-32"><p class="eyebrow">Pricing</p><h2 class="h2 mt-8">One number. <span class="accent">Everything included.</span></h2><p class="lead mt-16">Provider review, dose changes, supplies, messaging and shipping are in the price. No consultation fee, no insurance, FSA/HSA eligible.</p></div>
    ${H.priceStrip({ plan: 'quarterly' })}
    <div class="grid grid-2 mt-48" style="align-items:start">
      <div class="card card--soft"><h3 class="h4">Included in every plan</h3>${H.checkList(['Licensed provider review within 24 hours', 'Dose adjustments and form switches', 'Supplies: syringes or pen needles, swabs, sharps pouch', 'Unlimited messaging with your care team', 'Free shipping in an unmarked box', 'Pause or cancel from your account'], 'included mt-16')}</div>
      <div class="card"><h3 class="h4">Not charged until approved</h3><p class="muted mt-8">You complete the intake first. A licensed provider reviews it. Only if they write the prescription are you charged and does your order ship. If treatment is not right for you, you pay nothing.</p><a class="btn btn--primary mt-24" href="/pricing">See full pricing ${I.arrow}</a></div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <div class="mb-32"><p class="eyebrow">Safety and standards</p><h2 class="h2 mt-8">Compounded in licensed US pharmacies. <span class="accent">Prescribed only when it's right for you.</span></h2></div>
    ${H.trustStrip()}
    <p class="compliance mt-24">${D.COMPLIANCE}</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="two">
      <div><p class="eyebrow">Not sure which one?</p><h2 class="h2 mt-8">Four questions. <span class="accent">Sixty seconds.</span> One recommendation.</h2><p class="lead mt-16">No email, no account. The answer deep-links to a product with the plan preselected, and your provider still sets the dose.</p><a class="link mt-24" style="display:inline-block" href="/find-my-form">Open the full quiz ${I.arrow}</a></div>
      ${H.quiz()}
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap wrap--narrow">
    <div class="mb-32 center"><p class="eyebrow">FAQ</p><h2 class="h2 mt-8">Questions, answered plainly.</h2></div>
    ${H.accordion(D.FAQ.filter((f) => ['Do I need a prescription?', 'Are these FDA-approved medications?', 'What is the difference between the tablet, the vial and the pen?', 'How much does it cost, really?', 'How is it shipped?', 'Can I cancel or pause?'].includes(f.q)), { id: 'faq' })}
    <p class="center mt-24"><a class="btn btn--secondary" href="/faq">All questions ${I.arrow}</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap">${H.ctaBand()}</div>
</section>`;

  return H.layout({
    title: 'Home',
    description: 'GLP-1 weight loss as a daily tablet, a weekly injectable vial, or a disposable pen. Compounded semaglutide and tirzepatide, prescribed by licensed US providers. From $89/mo, provider review and shipping included.',
    path: '/',
    body,
    jsonld: { '@context': 'https://schema.org', '@type': 'Organization', name: 'GLPUSA', url: D.SITE.url, email: D.SITE.email },
  });
};
