const H = require('../lib/html');
const D = require('../data/catalog');
const { I, money } = H;

const COPY = {
  tablet: {
    h1: 'The daily tablet. <span class="accent">No needle, no fridge.</span>',
    lead: 'Compounded semaglutide and tirzepatide as a once-daily oral tablet. One tablet on waking, 30 minutes before food. Ships at room temperature in a sealed bottle.',
    honest: ['Oral GLP-1 absorbs less predictably than an injection, so the dosing is different and the morning rule matters more.', 'Tablets suit people who would never inject and who keep routines. If you forget morning rules, the weekly forms are easier to stick to.', 'Same titration idea: start low, move up every four weeks only if your stomach is fine with it.'],
    routine: [['Wake up', 'One tablet with a sip of water before anything else.'], ['Wait 30 minutes', 'No food, coffee or other medication for half an hour.'], ['Carry on', 'Breakfast when you are ready. Same time every day.']],
    faqs: ['Does the tablet work as well as the injection?', 'What strength will I start on?', 'How is it shipped?'],
  },
  vial: {
    h1: 'The weekly vial. <span class="accent">Our lowest price.</span>',
    lead: 'Compounded semaglutide and tirzepatide in a multi-dose vial. One 40-second injection a week with a thin insulin syringe. Every box has the vial, syringes, swabs, a sharps pouch and a dosing card.',
    honest: ['The vial is the same medication as the pen for $40–$50/mo less. The difference is that you draw up the dose yourself.', 'Most first-timers are fine after the first injection. The needle is the thin insulin type and the dosing card shows the exact line.', 'Vials ship cold-packed and live in the fridge. They are sized to your prescribed dose so nothing is wasted.'],
    routine: [['Draw up', 'Wipe the stopper, draw your units into the syringe. The card shows the line.'], ['Pinch and inject', 'Belly or thigh, a pinch of skin, needle straight in, press slowly.'], ['Hold, then done', 'Count to five, withdraw, swab. Same day next week.']],
    faqs: ['Semaglutide or tirzepatide?', 'What are the side effects?', 'How is it shipped?'],
  },
  pen: {
    h1: 'The disposable pen. <span class="accent">Dial, press, done.</span>',
    lead: 'Compounded semaglutide and tirzepatide in a pre-filled, pre-measured dial pen. Four weekly doses per pen. No vial, no drawing up, no air bubbles.',
    honest: ['The pen is the same medication as the vial. You pay $40–$50/mo more for never handling a syringe.', 'Your provider steps you up by shipping the next-strength pen. The window shows the dose; a click confirms delivery.', 'Refrigerate until first use, then it is stable at room temperature for 28 days. It looks like a highlighter in a bag.'],
    routine: [['Attach a needle', 'Twist on a fresh pen needle, pull off both caps.'], ['Dial your dose', 'Turn until the window shows your prescribed dose.'], ['Press and hold', 'Belly or thigh, press the button, hold ten seconds. Done for the week.']],
    faqs: ['Why is the vial cheaper than the pen?', 'What are the side effects?', 'Can I switch forms, say from the vial to the pen?'],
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
      ${list.map((p, i) => `<div class="${H.artClass(p)} ${i === 0 ? 'back' : ''}" style="height:100%;display:flex;align-items:flex-end">${H.productArt(p, { tilt: formKey === 'pen' ? (i === 0 ? -10 : 8) : i === 0 ? -5 : 4 })}</div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--alt" id="products">
  <div class="wrap">
    <div class="between mb-24"><div><p class="eyebrow">${f.name}</p><h2 class="h2 mt-8">Two molecules, one routine.</h2></div><p class="lead" style="max-width:40ch">${D.COMPOUNDS.tirzepatide.blurb}</p></div>
    <div class="grid grid-2">${list.map((p) => H.productCard(p)).join('')}</div>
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
    ${H.accordion(D.FAQ.filter((x) => c.faqs.includes(x.q)).concat([{ q: 'What does the price include?', a: 'Medication, the provider review, dose changes, supplies, messaging and shipping. One number, billed on your plan, cancel from your account.' }]), { id: 'faq' })}
  </div>
</section>

<section class="section section--tight"><div class="wrap">${H.ctaBand()}</div></section>`;

  return H.layout({
    title: f.name,
    description: `${f.name}: compounded semaglutide and tirzepatide from ${money(D.fromPrice(list))}/mo. ${f.tagline} Prescribed by licensed US providers, shipped free.`,
    path: f.path,
    body,
  });
};
