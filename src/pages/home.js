const H = require('../lib/html');
const D = require('../data/catalog');
const { I, money } = H;

module.exports = function home() {

  // Hero: three floating renders (vial, tablet, pen) straight on the page — no cards, no borders.
  const trio = [
    ['vial', D.product('glpusa-semaglutide-vial'), -4],
    ['tablet', D.product('foundayo'), -6],
    ['pen', D.product('ozempic-pen'), 10],
  ];
  const body = `
<section class="gate" data-gate aria-label="Choose a form">
  <a class="logo gate__logo" href="/" aria-label="GLPUSA home">glpusa</a>
  <div class="gate__grid">
    ${trio.map(([f, p, tilt], i) => `<a class="gcard gcard--${f}" href="${D.FORMS[f].path}" style="--i:${i}">
      <span class="gcard__glow"></span>
      <div class="gcard__art ${H.artClass(p)}">${H.productArt(p, { tilt, eager: true })}</div>
      <span class="gcard__floor"></span>
      <h2>${D.FORMS[f].name}</h2>
      <p>${D.FORMS[f].tagline}</p>
      <span class="from"><small>From</small> ${money(D.fromPrice(D.byForm(f)))}<small>/mo</small></span>
      <span class="btn btn--white btn--sm">See ${D.FORMS[f].singular.toLowerCase()}s ${I.arrow}</span>
    </a>`).join('')}
  </div>
</section>

<section class="section section--tight">
  <div class="wrap">
    <div class="hero__top" style="text-align:center;max-width:780px;margin:0 auto">
      <h1 class="h1" style="max-width:18ch;margin:0 auto">Weight loss, in the form you'll actually <span class="accent">stick with.</span></h1>
      <p class="lead" style="margin:14px auto 0;max-width:58ch">Wegovy®, Zepbound®, Foundayo™ and the rest of the FDA-approved GLP-1s, plus compounded vials for less. A daily pill, a weekly vial, or a pre-filled pen. Prescribed online, shipped free.</p>
      <ul class="hero__trust" style="justify-content:center">
        <li>${I.checkCircle} Not charged until approved</li>
        <li>${I.checkCircle} Provider review within 24 hours</li>
        <li>${I.checkCircle} Free, unmarked shipping</li>
        <li><a class="link" href="/find-my-form">Not sure? Find my form</a></li>
      </ul>
    </div>
  </div>
</section>

<section class="section section--alt" id="lineup">
  <div class="wrap">
    <div class="between mb-24">
      <div><p class="eyebrow">The full lineup</p><h2 class="h2 mt-8">Ten products, <span class="accent">three categories.</span></h2></div>
      <p class="lead" style="max-width:40ch">Open a category to see what is in it. Prices are per month at the starting strength.</p>
    </div>
    ${H.categoryAccordion()}
    <p class="tiny mt-24">Every price includes the provider review, dose changes, supplies, messaging and shipping. You are not charged until a licensed provider approves your prescription.</p>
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
    <p class="tiny mt-16">Pills are the easiest routine; the Wegovy® pill has a morning rule, Foundayo™ does not. The Zepbound® vial is the lowest-cost tirzepatide. Pens are pre-filled by the manufacturer. We say that out loud because you will find out anyway.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="mb-32"><p class="eyebrow">Pricing</p><h2 class="h2 mt-8">One number per strength. <span class="accent">No membership fee.</span></h2><p class="lead mt-16">Provider review, dose changes, supplies, messaging and shipping are in the price. No consultation fee, no membership, FSA/HSA eligible.</p></div>
    ${H.priceStrip({ summary: true })}
    <div class="grid grid-2 mt-48" style="align-items:start">
      <div class="card card--soft"><h3 class="h4">Included in every plan</h3>${H.checkList(['Licensed provider review within 24 hours', 'Dose adjustments and product switches', 'Supplies: syringes or pen needles, swabs, sharps pouch', 'Unlimited messaging with your care team', 'Free cold-chain shipping in an unmarked box', 'Pause or cancel from your account'], 'included mt-16')}</div>
      <div class="card"><h3 class="h4">Not charged until approved</h3><p class="muted mt-8">You complete the intake first. A licensed provider reviews it. Only if they write the prescription are you charged and does your order ship. If treatment is not right for you, you pay nothing.</p><a class="btn btn--primary mt-24" href="/pricing">See full pricing ${I.arrow}</a></div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <div class="mb-32"><p class="eyebrow">Safety and standards</p><h2 class="h2 mt-8">Licensed US pharmacies, brand or compounded. <span class="accent">Prescribed only when it's right for you.</span></h2></div>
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
    ${H.accordion(D.FAQ.filter((f) => ['Do I need a prescription?', 'Are these the real brand-name medications?', 'What is the difference between the pill, the vial and the pens?', 'How much does it cost, really?', 'How is it shipped?', 'Can I cancel or pause?'].includes(f.q)), { id: 'faq' })}
    <p class="center mt-24"><a class="btn btn--secondary" href="/faq">All questions ${I.arrow}</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap">${H.ctaBand()}</div>
</section>`;

  return H.layout({
    title: 'Home',
    description: 'Wegovy®, Zepbound®, Foundayo™, Ozempic® and Mounjaro® as a daily pill, a weekly vial or a pre-filled pen. FDA-approved GLP-1s prescribed by licensed US providers, from $149/mo with provider review and shipping included.',
    path: '/',
    body,
    bodyClass: 'page-home',
    jsonld: { '@context': 'https://schema.org', '@type': 'Organization', name: 'GLPUSA', url: D.SITE.url, email: D.SITE.email },
  });
};
