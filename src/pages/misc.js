const H = require('../lib/html');
const D = require('../data/catalog');
const { I, money } = H;

const pageHead = (eyebrow, h1, lead) => `<section class="wrap" style="padding-top:40px;padding-bottom:8px"><p class="eyebrow">${eyebrow}</p><h1 class="h1 mt-16" style="max-width:16ch">${h1}</h1>${lead ? `<p class="lead mt-16">${lead}</p>` : ''}</section>`;

function compare() {
  const body = `
${pageHead('Compare', 'Tablet, vial or pen. <span class="accent">All of it, side by side.</span>', 'Ten products in three forms, brand and compounded. The table says what each one asks of you and what it costs. Your provider sets the dose either way.')}
<section class="section section--tight" data-form-switch="vial">
  <div class="wrap">
    <div class="row mb-24"><span class="muted small">Highlight:</span><div class="seg" style="margin-top:0" role="group" aria-label="Highlight a form"><button class="seg__btn" data-form="tablet" aria-pressed="false">Tablet</button><button class="seg__btn" data-form="vial" aria-pressed="true">Vial</button><button class="seg__btn" data-form="pen" aria-pressed="false">Pen</button></div></div>
    ${H.compareTable({ highlight: 'vial', full: true })}
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="mb-32"><p class="eyebrow">All ten products</p><h2 class="h2 mt-8">Every price, every strength.</h2></div>
    <div class="tablewrap"><table class="compare compare--wide">
      <thead><tr><th scope="col"><span class="sr-only">Feature</span></th>${D.PRODUCTS.map((p) => `<th scope="col"><a href="/products/${p.sku}">${p.name}</a><span class="sub">${D.MAKERS[p.maker].name}</span></th>`).join('')}</tr></thead>
      <tbody>
        <tr><th scope="row">Molecule</th>${D.PRODUCTS.map((p) => `<td>${H.compoundChip(p)}</td>`).join('')}</tr>
        <tr><th scope="row">FDA approval</th>${D.PRODUCTS.map((p) => `<td class="${p.compounded || p.indication === 't2d' ? 'no' : 'yes'}">${p.compounded ? 'Compounded, not FDA-approved' : p.indication === 't2d' ? 'Type 2 diabetes' : 'Weight management'}</td>`).join('')}</tr>
        <tr><th scope="row">Routine</th>${D.PRODUCTS.map((p) => `<td>${D.FORMS[p.form].routine}</td>`).join('')}</tr>
        <tr><th scope="row">Strengths</th>${D.PRODUCTS.map((p) => `<td>${p.strengths.map((s) => s.label).join(', ')}</td>`).join('')}</tr>
        <tr><th scope="row">Per month</th>${D.PRODUCTS.map((p) => `<td>${p.unit}</td>`).join('')}</tr>
        <tr><th scope="row">Starting price</th>${D.PRODUCTS.map((p) => `<td class="price"><span class="num">${money(D.minPrice(p))}/mo</span></td>`).join('')}</tr>
        <tr><th scope="row">Highest strength</th>${D.PRODUCTS.map((p) => `<td class="price"><span class="num">${money(D.maxPrice(p))}/mo</span></td>`).join('')}</tr>
        <tr><th scope="row"></th>${D.PRODUCTS.map((p) => `<td><a class="btn btn--secondary btn--sm" href="/products/${p.sku}">Choose strength</a></td>`).join('')}</tr>
      </tbody>
    </table></div>
    <p class="tiny mt-16">Prices are per month and follow the strength prescribed; every step is shown in the configurator before intake. Ozempic® and Mounjaro® are prescribed for weight management only where a provider determines it is clinically appropriate.</p>
  </div>
</section>
<section class="section section--alt">
  <div class="wrap">
    <div class="mb-32"><p class="eyebrow">GLPUSA vs the alternatives</p><h2 class="h2 mt-8">What you get for the money.</h2></div>
    <div class="tablewrap"><table class="compare compare--wide">
      <thead><tr><th scope="col"><span class="sr-only">Feature</span></th><th scope="col" class="is-hi">GLPUSA</th><th scope="col">Brand-name pens<span class="sub">Manufacturer direct</span></th><th scope="col">Generic telehealth<span class="sub">Weight-loss tab on a big menu</span></th><th scope="col">Local clinic</th></tr></thead>
      <tbody>
        <tr><th scope="row">Products</th><td class="is-hi">Wegovy® pill and pen, Zepbound® vial and KwikPen®, Foundayo™, Ozempic®, Mounjaro®</td><td>One manufacturer's products</td><td>Usually compounded vials, brand on request</td><td>Varies</td></tr>
        <tr><th scope="row">From</th><td class="is-hi price"><span class="num">${money(D.fromPrice(D.PRODUCTS))}/mo</span>, no membership</td><td>Same manufacturer cash price, no provider</td><td>Similar medication price plus a monthly membership</td><td>Visit fees plus pharmacy price</td></tr>
        <tr><th scope="row">Provider review</th><td class="is-hi yes">Included, within 24 hours</td><td>Separate prescription needed</td><td>Often a separate membership</td><td>In person, appointment required</td></tr>
        <tr><th scope="row">Supplies and shipping</th><td class="is-hi yes">Included</td><td>Varies</td><td>Varies</td><td>Pharmacy pickup</td></tr>
        <tr><th scope="row">Dose changes</th><td class="is-hi yes">Included, by message</td><td>New prescription each step</td><td>Varies</td><td>Follow-up visit</td></tr>
        <tr><th scope="row">FDA-approved product</th><td class="is-hi yes">Yes for the brand products; compounded vials labeled as such</td><td class="yes">Yes</td><td class="no">Often compounded</td><td>Either</td></tr>
        <tr><th scope="row">Cancel</th><td class="is-hi yes">From your account, any time</td><td>Varies</td><td>Often a retention flow</td><td>Stop going</td></tr>
      </tbody>
    </table></div>
    <p class="tiny mt-16">Third-party pricing changes often; check the current price before deciding. GLPUSA is not affiliated with Novo Nordisk, Eli Lilly or any telehealth company named for comparison.</p>
  </div>
</section>
<section class="section"><div class="wrap">${H.ctaBand()}</div></section>`;
  return H.layout({ title: 'Compare tablet, vial and pen', description: 'Wegovy®, Zepbound®, Foundayo™, Ozempic® and Mounjaro® compared on routine, needle, storage, strengths and price.', path: '/compare', body });
}

function findMyForm() {
  const body = `
${pageHead('Find my form', 'Four questions. <span class="accent">One recommendation.</span>', 'Needle comfort, routine, budget and molecule. No email, no account. The answer deep-links to a product with the 6-month plan preselected; your provider still sets the dose.')}
<section class="section section--tight"><div class="wrap wrap--narrow">${H.quiz()}</div></section>
<section class="section section--alt"><div class="wrap"><div class="mb-24"><p class="eyebrow">Or browse</p><h2 class="h2 mt-8">All three forms.</h2></div><div class="grid grid-3">${['tablet', 'vial', 'pen'].map((f) => H.formCard(f)).join('')}</div></div></section>`;
  return H.layout({ title: 'Find my form', description: 'A 60-second quiz that recommends a pill, vial or pen based on needle comfort, routine and budget.', path: '/find-my-form', body });
}

function howItWorks() {
  const body = `
${pageHead('How it works', 'From intake to first dose <span class="accent">in under 24 hours.</span>', 'Five steps. No appointment, no phone tree, no charge until a licensed provider approves you.')}
<section class="section section--tight"><div class="wrap">${H.steps()}</div></section>
<section class="section section--alt">
  <div class="wrap">
    <div class="grid grid-3" style="align-items:start">
      <div class="card"><div class="ico" style="width:44px;height:44px;border-radius:12px;background:var(--paper-2);display:grid;place-items:center;margin-bottom:16px">${I.clock}</div><h3 class="h4">Review within 24 hours</h3><p class="muted mt-8">A provider licensed in your state reads your intake. Most reviews finish the same business day. If they need more information, they message you.</p></div>
      <div class="card"><div class="ico" style="width:44px;height:44px;border-radius:12px;background:var(--paper-2);display:grid;place-items:center;margin-bottom:16px">${I.lock}</div><h3 class="h4">Charged only after approval</h3><p class="muted mt-8">You add payment after the provider writes the prescription. If treatment is not appropriate, you pay nothing and we tell you why.</p></div>
      <div class="card"><div class="ico" style="width:44px;height:44px;border-radius:12px;background:var(--paper-2);display:grid;place-items:center;margin-bottom:16px">${I.box}</div><h3 class="h4">Ships free, unmarked</h3><p class="muted mt-8">Vials and pens go cold-packed in an insulated mailer. Tablets ship at room temperature. Typically 3–5 business days after approval.</p></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="two">
      <div>
        <p class="eyebrow">Eligibility</p>
        <h2 class="h2 mt-8">Who providers typically treat.</h2>
        <p class="lead mt-16">Adults 18+ with a BMI of 30 or more, or 27 or more with a weight-related condition such as high blood pressure, high cholesterol, sleep apnea or prediabetes. The intake screens for conditions that rule GLP-1 treatment out. A provider makes the final call.</p>
        <ul class="icon-list mt-24">
          <li>${I.checkCircle}<span>Personal and family history, current medications and allergies</span></li>
          <li>${I.checkCircle}<span>Pregnancy, breastfeeding and planned pregnancy</span></li>
          <li>${I.checkCircle}<span>Thyroid, pancreas, gallbladder, kidney and eye history</span></li>
          <li>${I.checkCircle}<span>Identity verification, handled by our telehealth partner</span></li>
        </ul>
      </div>
      <div class="card" data-bmi>
        <h3 class="h4">Quick BMI check</h3>
        <p class="muted small mt-8">Informational only. It never blocks your intake.</p>
        <div class="field-row mt-16"><div class="field"><label for="bmi-ft">Height (ft)</label><input class="input" id="bmi-ft" name="ft" type="number" inputmode="numeric" min="3" max="8" placeholder="5"></div><div class="field"><label for="bmi-in">Height (in)</label><input class="input" id="bmi-in" name="in" type="number" inputmode="numeric" min="0" max="11" placeholder="10"></div></div>
        <div class="field"><label for="bmi-lb">Weight (lb)</label><input class="input" id="bmi-lb" name="lb" type="number" inputmode="numeric" min="60" max="800" placeholder="210"></div>
        <div class="bmi-out" data-bmi-out hidden><b>0</b><span></span></div>
      </div>
    </div>
  </div>
</section>
<section class="section section--alt">
  <div class="wrap">
    <div class="mb-32"><p class="eyebrow">After you start</p><h2 class="h2 mt-8">Dose changes, switches and pauses are part of the plan.</h2></div>
    <div class="grid grid-4">
      <div class="trust__item"><div class="ico">${I.message}</div><h3>Message any time</h3><p>Nausea, questions, a trip coming up: your care team replies, typically the same business day.</p></div>
      <div class="trust__item"><div class="ico">${I.calendar}</div><h3>Step up on schedule</h3><p>Roughly every four weeks, only if side effects are manageable. Your provider moves the dose; the next shipment matches.</p></div>
      <div class="trust__item"><div class="ico">${I.needle}</div><h3>Switch forms at any refill</h3><p>Vial to pen, pen to tablet. The prescription updates and the price changes to the new form's plan.</p></div>
      <div class="trust__item"><div class="ico">${I.pause}</div><h3>Pause or cancel</h3><p>From your account, before the next fulfillment date. You keep what already shipped.</p></div>
    </div>
  </div>
</section>
<section class="section"><div class="wrap">${H.ctaBand()}</div></section>`;
  return H.layout({ title: 'How it works', description: 'Intake, provider review within 24 hours, charged only after approval, free shipping, ongoing dose adjustments. How GLPUSA works, step by step.', path: '/how-it-works', body });
}

function pricing() {
  const body = `
${pageHead('Pricing', 'One number per strength. <span class="accent">Provider review, supplies and shipping included.</span>', 'No consultation fee. No membership. No hidden fees. FSA/HSA eligible. Prices follow the manufacturers’ cash-pay programs. You are not charged until a licensed provider approves your prescription.')}
<section class="section section--tight"><div class="wrap">${H.priceStrip()}</div></section>
<section class="section section--alt">
  <div class="wrap">
    <div class="grid grid-3" style="align-items:start">
      <div class="card"><p class="eyebrow">Included in every plan</p>${H.checkList(['Licensed provider review within 24 hours', 'Dose adjustments and product switches', 'Supplies: syringes or pen needles, swabs, sharps pouch', 'Unlimited messaging with your care team', 'Free cold-chain shipping in an unmarked box', 'Pause or cancel from your account'], 'included mt-16')}</div>
      <div class="card"><p class="eyebrow">How billing works</p><ul class="icon-list mt-16"><li>${I.checkCircle}<span>Billed monthly for the strength you are prescribed. Step-ups are shown before they happen.</span></li><li>${I.checkCircle}<span>Payment is taken only after a provider writes your prescription.</span></li><li>${I.checkCircle}<span>Prices track the manufacturers’ cash-pay programs; if they drop, yours drops.</span></li><li>${I.checkCircle}<span>Shipped medication cannot be returned. Cancel before the next fulfillment date.</span></li></ul></div>
      <div class="card card--navy"><p class="eyebrow">Not charged until approved</p><h3 class="h3 mt-8">If it isn't right for you, you don't pay for it.</h3><p class="mt-12" style="color:rgba(246,244,238,.75)">A licensed provider reads every intake. If treatment is not appropriate, they tell you why and no payment is taken.</p><a class="btn btn--white mt-24" href="/intake">Start intake ${I.arrow}</a></div>
    </div>
  </div>
</section>
<section class="section"><div class="wrap wrap--narrow"><div class="mb-32"><p class="eyebrow">Pricing questions</p><h2 class="h2 mt-8">Asked often.</h2></div>${H.accordion(D.FAQ.filter((f) => f.cat === 'Pricing' || f.q === 'Can I cancel or pause?'), { id: 'faq' })}</div></section>`;
  return H.layout({ title: 'Pricing', description: 'GLPUSA pricing: Wegovy®, Zepbound®, Foundayo™, Ozempic® and Mounjaro® per month by strength. Provider review, supplies and shipping included. No membership fee.', path: '/pricing', body });
}

function safety() {
  const body = `
${pageHead('Safety information', 'Read this before you start. <span class="accent">All of it.</span>', 'GLP-1 medications are effective and, for many people, well tolerated. They are also serious prescription medications with real contraindications. This page is written to be read, not scrolled past.')}
<section class="section section--tight">
  <div class="wrap wrap--prose">
    <div class="safety">
      <h3>${I.warn} Warning: risk of thyroid C-cell tumors</h3>
      <p class="warning">${D.SAFETY.warning}</p>
    </div>
    <div class="prose mt-48">
      <h2>Do not use GLP-1 medications if you have</h2>
      <ul>${D.SAFETY.doNotUse.map((t) => `<li>${t}</li>`).join('')}</ul>
      <h2>Tell your provider before starting if you have</h2>
      <ul>${D.SAFETY.tellProvider.map((t) => `<li>${t}</li>`).join('')}</ul>
      <h2>Common side effects</h2>
      <p>Most side effects are gastrointestinal and are most noticeable in the first weeks after each dose increase. They usually ease.</p>
      <ul>${D.SAFETY.common.map((t) => `<li>${t}</li>`).join('')}</ul>
      <h2>Stop and message your care team immediately if you notice</h2>
      <ul>${D.SAFETY.stop.map((t) => `<li>${t}</li>`).join('')}</ul>
      <h2>Serious risks</h2>
      <p><strong>Pancreatitis.</strong> Severe, persistent abdominal pain, sometimes radiating to the back, with or without vomiting. Stop and seek care.</p>
      <p><strong>Gallbladder problems.</strong> Pain in the upper right abdomen, fever, yellowing skin or eyes, clay-colored stools.</p>
      <p><strong>Low blood sugar.</strong> Higher risk if you also take insulin or a sulfonylurea. Dizziness, shakiness, sweating, confusion, fast heartbeat.</p>
      <p><strong>Kidney problems.</strong> Vomiting and diarrhea can cause dehydration, which can worsen kidney function.</p>
      <p><strong>Serious allergic reactions.</strong> Swelling of the face, lips, tongue or throat, trouble breathing, severe rash. Call 911.</p>
      <p><strong>Diabetic retinopathy changes.</strong> Tell your provider about any vision changes if you have diabetes.</p>
      <p><strong>Depression or suicidal thoughts.</strong> Report any new or worsening mood changes to your provider immediately.</p>
      <p><strong>Aspiration during anesthesia.</strong> Tell any provider planning a procedure that you take a GLP-1 medication; they may ask you to pause it.</p>
      <h2>Pregnancy and breastfeeding</h2>
      <p>Do not use if pregnant, planning pregnancy within two months, or breastfeeding. GLP-1 medications may reduce the effectiveness of oral contraceptives, especially tirzepatide; use a non-oral method for four weeks after starting and after each dose increase.</p>
      <h2>About these medications</h2>
      <p>Wegovy®, Zepbound®, Foundayo™, Ozempic® and Mounjaro® are FDA-approved, manufacturer-sealed medications dispensed by a licensed US pharmacy; the manufacturer's Medication Guide ships with every order and takes precedence over anything on this page. GLPUSA-branded semaglutide and tirzepatide vials are compounded by licensed US pharmacies, are not FDA-approved, and carry the same class warnings below.</p>
      <p>${D.COMPLIANCE}</p>
      <p>Pharmacy partner names are listed here as they are contracted.</p>
      <h2>Reporting</h2>
      <p>Report side effects to your care team through your account. You may also report to the FDA MedWatch program at 1-800-FDA-1088.</p>
    </div>
  </div>
</section>`;
  return H.layout({ title: 'Safety information', description: 'Full safety information for Wegovy®, Zepbound®, Foundayo™, Ozempic® and Mounjaro®: contraindications, side effects, warnings and when to stop.', path: '/safety', body });
}

function faq() {
  const cats = [...new Set(D.FAQ.map((f) => f.cat))];
  const body = `
${pageHead('FAQ', 'Questions, <span class="accent">answered plainly.</span>', '')}
<section class="section section--tight">
  <div class="wrap wrap--narrow">
    <div class="search mb-32">${I.search}<input class="faq-search" type="search" placeholder="Search questions" aria-label="Search questions" data-faq-search></div>
    <div data-accordion id="faq-all" class="acc" style="border-top:0">
    ${cats.map((c) => `<div data-faq-group><h2 class="h3" style="margin:32px 0 8px">${c}</h2>${D.FAQ.filter((f) => f.cat === c).map((f) => { const slug = 'faq-' + f.q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60); return `<div class="acc__item" id="${slug}" data-q="${H.esc(f.q.toLowerCase())}"><h3><button class="acc__btn" aria-expanded="false" aria-controls="${slug}-p"><span>${f.q}</span><span class="plus">${I.plus}</span></button></h3><div class="acc__panel" id="${slug}-p"><div><p>${f.a}</p></div></div></div>`; }).join('')}</div>`).join('')}
    </div>
    <div class="card card--soft mt-48"><h3 class="h4">Still stuck?</h3><p class="muted mt-8">Email ${D.SITE.email} or use the <a class="link" href="/contact">contact form</a>. Members can message their care team from their account.</p></div>
  </div>
</section>`;
  return H.layout({ title: 'FAQ', description: 'Prescriptions, products, pricing, shipping, safety and account questions about GLPUSA, answered.', path: '/faq', body });
}

function about() {
  const body = `
${pageHead('About', 'The real medications, <span class="accent">without the runaround.</span>', 'GLPUSA exists to do one thing well: get the FDA-approved GLP-1s from Novo Nordisk and Lilly into the form you will actually keep taking, at a price you can see, with a licensed provider in the loop and no membership fee.')}
<section class="section section--tight">
  <div class="wrap">
    <div class="grid grid-3">
      <div class="card"><div class="ico" style="width:44px;height:44px;border-radius:12px;background:var(--paper-2);display:grid;place-items:center;margin-bottom:16px">${I.stethoscope}</div><h3 class="h4">Licensed providers</h3><p class="muted mt-8">Every intake is reviewed by a provider licensed in your state through our telehealth partner. We say provider, not doctor, because the reviewer may be a physician, nurse practitioner or physician assistant.</p></div>
      <div class="card"><div class="ico" style="width:44px;height:44px;border-radius:12px;background:var(--paper-2);display:grid;place-items:center;margin-bottom:16px">${I.flask}</div><h3 class="h4">Licensed pharmacies</h3><p class="muted mt-8">Manufacturer-sealed products dispensed by licensed, accredited US pharmacies, cold chain tracked to your door. Partner names are published here as they are contracted.</p></div>
      <div class="card"><div class="ico" style="width:44px;height:44px;border-radius:12px;background:var(--paper-2);display:grid;place-items:center;margin-bottom:16px">${I.shield}</div><h3 class="h4">No fake numbers</h3><p class="muted mt-8">You will not find review counts, patient totals or before-and-after bodies on this site until they are real and verifiable. The price, the routine and the risks are enough to decide on.</p></div>
    </div>
  </div>
</section>
<section class="section section--alt">
  <div class="wrap wrap--prose prose">
    <h2>What we sell, and what we don't</h2>
    <p>The FDA-approved GLP-1s: Wegovy® pill and pen, Zepbound® vial and KwikPen®, Foundayo™, Ozempic® and Mounjaro®. Plus GLPUSA compounded semaglutide and tirzepatide vials for a lower monthly price, labeled as compounded everywhere they appear. Three forms: a daily pill, a weekly vial, and pre-filled weekly pens. No peptide stacks, no hormone menus.</p>
    <p>All of it is prescription only and dispensed by a licensed US pharmacy after a licensed provider decides treatment is appropriate.</p>
    <h2>How we price</h2>
    <p>One number per strength, per month. It includes the provider review, dose changes, supplies, messaging and shipping. No consultation fee, no membership, no insurance billing. Prices follow the manufacturers’ cash-pay programs, and the same price feeds every page on this site, so what you see on the homepage is what you see at checkout.</p>
    <h2>Contact</h2>
    <p>${D.SITE.email} · ${D.SITE.phone} · ${D.SITE.hours}. Members message their care team from their account.</p>
  </div>
</section>`;
  return H.layout({ title: 'About', description: 'GLPUSA sells FDA-approved Wegovy®, Zepbound®, Foundayo™, Ozempic® and Mounjaro® as pills, vials and pens, prescribed by licensed US providers. Who we are and how we work.', path: '/about', body });
}

function contact() {
  const body = `
${pageHead('Contact', 'Talk to a <span class="accent">person.</span>', 'Members: message your care team from your account for anything clinical. Everyone else: the fastest route is below.')}
<section class="section section--tight">
  <div class="wrap">
    <div class="two" style="align-items:start">
      <div class="grid" style="gap:12px">
        <div class="contact-card"><span class="eyebrow">Email</span><b>${D.SITE.email}</b><span class="muted small">Replies within one business day.</span></div>
        <div class="contact-card"><span class="eyebrow">Phone</span><b>${D.SITE.phone}</b><span class="muted small">${D.SITE.hours}</span></div>
        <div class="contact-card"><span class="eyebrow">Care team</span><b>From your account</b><span class="muted small">Clinical questions, dose changes, side effects. Do not email health information.</span></div>
      </div>
      <form class="card" action="mailto:${D.SITE.email}" method="post" enctype="text/plain">
        <h3 class="h4">Send a note</h3>
        <p class="muted small mt-8">For general questions only. Please do not include health information here.</p>
        <div class="field"><label for="c-name">Name</label><input class="input" id="c-name" name="name" required></div>
        <div class="field"><label for="c-email">Email</label><input class="input" id="c-email" name="email" type="email" required></div>
        <div class="field"><label for="c-msg">Message</label><textarea class="textarea" id="c-msg" name="message" required></textarea></div>
        <button class="btn btn--primary mt-24" type="submit">Send ${I.arrow}</button>
      </form>
    </div>
  </div>
</section>`;
  return H.layout({ title: 'Contact', description: 'Contact GLPUSA by email or phone. Members message their care team from their account.', path: '/contact', body });
}

function account() {
  const body = `
${pageHead('Account', 'Your account lives with <span class="accent">your care team.</span>', 'Messages, orders, dose changes, pauses and cancellations are handled in the secure patient portal run by our telehealth partner. It opens in a new tab.')}
<section class="section section--tight"><div class="wrap wrap--narrow"><div class="card"><h3 class="h4">Patient portal</h3><p class="muted mt-8">The portal link is published here when the telehealth partner goes live. Until then, email ${D.SITE.email} with your order number.</p><a class="btn btn--primary mt-24" href="/contact">Contact support ${I.arrow}</a></div></div></section>`;
  return H.layout({ title: 'Account', description: 'Sign in to the GLPUSA patient portal.', path: '/account', body, noindex: true });
}

function notFound() {
  const body = `
${pageHead('404', 'That page is <span class="accent">not here.</span>', 'Three forms, two molecules, six products. One of these is probably what you wanted.')}
<section class="section section--tight"><div class="wrap"><div class="grid grid-3">${['tablet', 'vial', 'pen'].map((f) => H.formCard(f)).join('')}</div></div></section>`;
  return H.layout({ title: 'Page not found', description: 'Page not found.', path: '/404', body, noindex: true });
}

module.exports = { compare, findMyForm, howItWorks, pricing, safety, faq, about, contact, account, notFound };
