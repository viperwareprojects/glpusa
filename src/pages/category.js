const H = require('../lib/html');
const D = require('../data/catalog');
const { I, money } = H;

const COPY = {
  tablet: {
    h1: 'The daily tablet. <span class="accent">No needle, no fridge.</span>',
    lead: 'GLPUSA compounded semaglutide and tirzepatide as rapid-dissolve tablets. One tablet under the tongue a day, prepared by a licensed US pharmacy, shipped at room temperature.',
    honest: ['GLPUSA tablets are compounded by a licensed US pharmacy: the same active molecules as the brand injections, in a daily tablet, not FDA-approved. Every product page says so.', 'Oral GLP-1s absorb less predictably than injections. Your provider sets the dose and checks your progress, and you can switch to the vial at any refill.', 'The semaglutide tablets include 10 mg of pyridoxine (vitamin B6), commonly paired with GLP-1s to help with nausea.'],
    routine: [['Once a day', 'One tablet under the tongue, same time each day.'], ['Let it dissolve', 'Do not chew or swallow it whole. Hold it until it has dissolved.'], ['Step up on schedule', 'Your provider raises the dose roughly every four weeks if side effects are manageable.']],
    faqs: ['Are these brand-name medications?', 'What strength will I start on?', 'How is it shipped?'],
  },
  vial: {
    h1: 'The weekly vial. <span class="accent">Compounded in the USA.</span>',
    lead: 'GLPUSA compounded semaglutide and tirzepatide vials, at the lowest monthly price on the site. One 40-second injection a week with a thin insulin syringe. Syringes, swabs, a sharps pouch and a dosing card in every box.',
    honest: ['GLPUSA vials are compounded by a licensed US pharmacy: the same active molecules as the brand injections, at a lower price, not FDA-approved. Every product page says so.', 'Most first-timers are fine after the first injection. The needle is the thin insulin type and the card shows the exact line.', 'Vials ship cold-packed and live in the fridge.'],
    routine: [['Draw up', 'Wipe the stopper, draw the whole vial into the syringe.'], ['Pinch and inject', 'Belly or thigh, a pinch of skin, needle straight in, press slowly.'], ['Hold, then done', 'Count to five, withdraw, swab. Same day next week.']],
    faqs: ['Semaglutide or tirzepatide?', 'What are the side effects?', 'How is it shipped?'],
  },
};

module.exports = function category(formKey) {
  const f = D.FORMS[formKey];
  const c = COPY[formKey];
  const list = D.byForm(formKey);
  const others = Object.keys(D.FORMS).filter((k) => k !== formKey);
  const body = `
<section class="section section--alt section--cat" id="products">
  <div class="wrap">
    <p class="crumbs"><a href="/">Home</a> <span>/</span> <span>${f.name}</span></p>
    <div class="between mb-16 mt-8"><div><h1 class="h2">${f.name}</h1><p class="lead mt-8" style="max-width:56ch">${list.length === 1 ? 'One product' : `${list.length} products`}, one routine. Prices are per month at the starting strength; your provider sets the strength and the pace.</p></div></div>
    <div class="row mb-24"><span class="chip chip--rx">Rx only</span><span class="chip">${f.routine}</span><span class="chip">${f.needle}</span><span class="chip">${f.storage}</span></div>
    <div class="grid ${list.length <= 2 ? 'grid-2' : list.length === 4 ? 'grid-2' : 'grid-3'}">${list.map((p) => H.productCard(p)).join('')}</div>
  </div>
</section>


<section class="section">
  <div class="wrap">
    <div class="mb-32"><p class="eyebrow">Also available</p><h2 class="h2 mt-8">Same molecules, ${others.length === 1 ? 'the other form' : 'other forms'}.</h2></div>
    <div class="grid grid-2 ${others.length === 1 ? 'grid--single' : ''}">${others.map((k) => H.formCard(k)).join('')}</div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap wrap--narrow">
    <div class="mb-32"><p class="eyebrow">FAQ</p><h2 class="h2 mt-8">${f.name}, answered.</h2></div>
    ${H.accordion(D.FAQ.filter((x) => c.faqs.includes(x.q)).concat([{ q: 'What does the price include?', a: 'Medication, the provider review, dose changes, supplies, messaging and shipping. One number per strength, billed monthly, cancel from your account.' }]), { id: 'faq' })}
  </div>
</section>

<section class="section section--tight"><div class="wrap">${H.ctaBand()}</div></section>`;

  return H.layout({
    title: f.name,
    description: `${f.name}: ${list.map((p) => p.name).join(', ')} from ${money(D.fromPrice(list))}/mo. ${f.tagline} Compounded by licensed US pharmacies, prescribed by licensed US providers, shipped free.`,
    path: f.path,
    body,
  });
};
