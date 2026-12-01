const H = require('../lib/html');
const D = require('../data/catalog');
const { I, money } = H;

const COPY = {
  tablet: {
    h1: 'The daily pill. <span class="accent">No needle, no fridge.</span>',
    lead: 'The Wegovy® pill (semaglutide), Foundayo™ (orforglipron) and the Ozempic® pill. One tablet a day, manufacturer-sealed, shipped at room temperature.',
    honest: ['The Wegovy® pill must be taken on an empty stomach with a small sip of water, then nothing for 30 minutes. Foundayo™ has no food or water rules at all.', 'Oral GLP-1s absorb less predictably than injections, which is why the dosing is different. Taken correctly they work for many people.', 'The Ozempic® pill is the diabetes product; providers prescribe it for weight management only where clinically appropriate.'],
    routine: [['Once a day', 'One tablet. Wegovy® pill: on waking, empty stomach. Foundayo™: any time.'], ['Same time daily', 'Pick a time you will keep.'], ['Step up on schedule', 'Your provider raises the dose roughly every four weeks if side effects are manageable.']],
    faqs: ['Are these the real brand-name medications?', 'What strength will I start on?', 'How is it shipped?'],
  },
  vial: {
    h1: 'The weekly vial. <span class="accent">Brand or compounded.</span>',
    lead: 'Zepbound® single-dose vials from Lilly, or GLPUSA compounded semaglutide and tirzepatide for the lowest monthly price. One 40-second injection a week with a thin insulin syringe. Syringes, swabs, a sharps pouch and a dosing card in every box.',
    honest: ['Zepbound® vials are the FDA-approved brand product. The GLPUSA vials are compounded by a licensed US pharmacy: same active molecule, lower price, not FDA-approved. Every product page says which it is.', 'Most first-timers are fine after the first injection. The needle is the thin insulin type and the card shows the exact line.', 'Vials ship cold-packed and live in the fridge.'],
    routine: [['Draw up', 'Wipe the stopper, draw the whole vial into the syringe.'], ['Pinch and inject', 'Belly or thigh, a pinch of skin, needle straight in, press slowly.'], ['Hold, then done', 'Count to five, withdraw, swab. Same day next week.']],
    faqs: ['Semaglutide, tirzepatide or orforglipron?', 'What are the side effects?', 'How is it shipped?'],
  },
  pen: {
    h1: 'The pens. <span class="accent">Pre-filled by the maker.</span>',
    lead: 'Wegovy® pen, Zepbound® KwikPen®, Ozempic® and Mounjaro®. The exact pens your doctor would name, manufacturer-sealed, once a week.',
    honest: ['Wegovy® and Mounjaro® pens are single-dose: uncap, press, hold. The Zepbound® KwikPen® and Ozempic® pens hold four weekly doses and you dial each one.', 'Pens are the easiest routine. The Zepbound® vial is the same tirzepatide for less at most strengths if price matters most.', 'Ozempic® and Mounjaro® are FDA-approved for type 2 diabetes; a provider prescribes them for weight management only where clinically appropriate.'],
    routine: [['Prepare', 'Single-dose pens: uncap. Multi-dose pens: attach a needle and dial the dose.'], ['Press and hold', 'Belly, thigh or upper arm. Hold until the clicks stop or the counter reads 0.'], ['Done for the week', 'Same day next week. Sharps pouch for pens and needles.']],
    faqs: ['Why are Ozempic® and Mounjaro® listed if they are diabetes drugs?', 'What are the side effects?', 'Can I switch products, say from the vial to the KwikPen®?'],
  },
};

module.exports = function category(formKey) {
  const f = D.FORMS[formKey];
  const c = COPY[formKey];
  const list = D.byForm(formKey);
  const others = ['tablet', 'vial', 'pen'].filter((k) => k !== formKey);
  const body = `
<section class="wrap">
  <div class="cat-hero">
    <div>
      <p class="crumbs"><a href="/">Home</a> <span>/</span> <span>${f.name}</span></p>
      <h1 class="h1 mt-16">${c.h1}</h1>
      <p class="lead mt-16">${c.lead}</p>
      <div class="row mt-24"><span class="chip chip--rx">Rx only</span><span class="chip">${f.routine}</span><span class="chip">${f.needle}</span><span class="chip">${f.storage}</span></div>
      <div class="hero__ctas"><a class="btn btn--primary btn--lg" href="#products">Choose a plan ${I.arrow}</a><a class="btn btn--secondary btn--lg" href="/find-my-form">Not sure? Find my form</a></div>
    </div>
    <div class="family" data-tilt>
      ${list.slice(0, 3).map((p, i) => `<div class="${H.artClass(p)} ${i === 0 ? 'back' : ''}" style="height:100%;display:flex;align-items:flex-end">${H.productArt(p, { tilt: formKey === 'pen' ? (i === 0 ? -10 : 8) : i === 0 ? -5 : 4 })}</div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--alt" id="products">
  <div class="wrap">
    <div class="between mb-24"><div><p class="eyebrow">${f.name}</p><h2 class="h2 mt-8">${list.length === 1 ? 'One product, one routine.' : `${list.length} products, one routine.`}</h2></div><p class="lead" style="max-width:40ch">Prices are per month at the starting strength. Your provider sets the strength and the pace.</p></div>
    <div class="grid ${list.length <= 2 ? 'grid-2' : list.length === 4 ? 'grid-2' : 'grid-3'}">${list.map((p) => H.productCard(p)).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="two">
      <div>
        <p class="eyebrow">The honest version</p>
        <h2 class="h2 mt-8">What you should know before you pick ${f.name.toLowerCase()}.</h2>
        <ul class="icon-list mt-24">${c.honest.map((t) => `<li>${I.info}<span>${t}</span></li>`).join('')}</ul>
        <p class="mt-24"><a class="link" href="/compare">Compare all three forms ${I.arrow}</a></p>
      </div>
      <div>
        <p class="eyebrow mb-16">The routine</p>
        <div class="howto" style="grid-template-columns:1fr">${c.routine.map(([h, p], i) => `<div class="howto__step"><div class="n">0${i + 1}</div><h4>${h}</h4><p>${p}</p></div>`).join('')}</div>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <div class="mb-32"><p class="eyebrow">Also available</p><h2 class="h2 mt-8">Same molecules, other forms.</h2></div>
    <div class="grid grid-2">${others.map((k) => H.formCard(k)).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap wrap--narrow">
    <div class="mb-32"><p class="eyebrow">FAQ</p><h2 class="h2 mt-8">${f.name}, answered.</h2></div>
    ${H.accordion(D.FAQ.filter((x) => c.faqs.includes(x.q)).concat([{ q: 'What does the price include?', a: 'Medication, the provider review, dose changes, supplies, messaging and shipping. One number per strength, billed monthly, cancel from your account.' }]), { id: 'faq' })}
  </div>
</section>

<section class="section section--tight"><div class="wrap">${H.ctaBand()}</div></section>`;

  return H.layout({
    title: f.name,
    description: `${f.name}: ${list.map((p) => p.name).join(', ')} from ${money(D.fromPrice(list))}/mo. ${f.tagline} FDA-approved, prescribed by licensed US providers, shipped free.`,
    path: f.path,
    body,
  });
};
