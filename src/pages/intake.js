const H = require('../lib/html');
const D = require('../data/catalog');
const { I } = H;

// One-tap option. `auto` advances the step when picked; `none` is the "none of these" clearer; `reveal` shows a follow-up field.
const opt = (name, value, label, { radio = false, id, auto = false, none = false, reveal = '', big = false } = {}) => {
  const i = id || `${name}-${value}`.replace(/[^a-z0-9_-]/gi, '');
  return `<div class="opt ${radio ? 'opt--radio' : ''} ${big ? 'opt--big' : ''}"><input type="${radio ? 'radio' : 'checkbox'}" name="${name}" id="${i}" value="${value}" ${auto ? 'data-auto' : ''} ${none ? 'data-none' : ''} ${reveal ? `data-reveal="${reveal}"` : ''}><label for="${i}"><span class="box">${I.check}</span><span>${label}</span></label></div>`;
};

function intake() {
  const steps = [
    {
      h: 'Where do you live?',
      help: 'Providers are licensed by state. You must be 18 or older.',
      body: `<div class="summary" data-intake-summary></div>
      <div class="field" data-required><label for="state">State</label><select class="select" id="state" name="state" required autocomplete="address-level1"><option value="">Choose a state</option>${D.STATES.map((s) => `<option value="${s}">${s}</option>`).join('')}</select><p class="err">Choose your state to continue.</p></div>
      <div class="notice notice--ok mt-16" data-state-note hidden>${I.checkCircle}<span></span></div>
      <div class="field" data-required><label for="dob">Date of birth</label><input class="input" id="dob" name="dob" type="date" required autocomplete="bday" data-dob><p class="err" data-dob-err>Enter your date of birth. You must be 18 or older.</p></div>`,
    },
    {
      h: 'Three numbers.',
      help: 'Height and weight tell your provider whether treatment is indicated. Nothing here blocks you.',
      body: `<div data-bmi><div class="field-row"><div class="field" data-required><label for="ft">Height (ft)</label><input class="input" id="ft" name="ft" type="number" inputmode="numeric" min="3" max="8" required><p class="err">Required.</p></div><div class="field" data-required><label for="in">Height (in)</label><input class="input" id="in" name="in" type="number" inputmode="numeric" min="0" max="11" required><p class="err">Required.</p></div></div>
      <div class="field" data-required><label for="lb">Current weight (lb)</label><input class="input" id="lb" name="lb" type="number" inputmode="numeric" min="60" max="800" required><p class="err">Required.</p></div>
      <div class="bmi-out" data-bmi-out hidden><b>0</b><span></span></div></div>
      <div class="field" data-required><label>Sex assigned at birth</label><div class="opts opts--row">${opt('sex', 'Female', 'Female', { radio: true })}${opt('sex', 'Male', 'Male', { radio: true })}</div><p class="err">Pick one.</p></div>`,
    },
    {
      h: 'Do any of these apply to you?',
      help: 'Tap everything that does. If nothing does, tap the first one and you are through.',
      body: `<div class="field" data-required><div class="opts">${opt('conditions', 'none', 'None of these', { none: true, auto: true, big: true })}${[
        ['mtc', 'Personal or family history of medullary thyroid carcinoma or MEN 2'],
        ['pancreatitis', 'History of pancreatitis'],
        ['pregnant', 'Pregnant, breastfeeding, or planning pregnancy'],
        ['t1d', 'Type 1 diabetes'],
        ['t2d', 'Type 2 diabetes, or taking insulin or a sulfonylurea'],
        ['organ', 'Gallbladder, kidney or eye disease'],
        ['gi', 'Severe stomach problems, including gastroparesis'],
        ['mental', 'Eating disorder, depression or suicidal thoughts'],
        ['allergy', 'Serious allergic reaction to a GLP-1 medication'],
      ].map(([v, l]) => opt('conditions', v, l)).join('')}</div><p class="err">Pick at least one, including “None of these”.</p></div>`,
    },
    {
      h: 'Medications and experience.',
      help: 'Two taps for most people.',
      body: `<div class="field" data-required><label>Any medications, supplements or allergies?</label><div class="opts opts--row">${opt('meds_any', 'no', 'None', { radio: true })}${opt('meds_any', 'yes', 'Yes, I’ll list them', { radio: true, reveal: 'meds-detail' })}</div><p class="err">Pick one.</p></div>
      <div class="field" id="meds-detail" hidden><label for="meds">List them</label><textarea class="textarea" id="meds" name="meds" placeholder="Name and dose, one per line. Include allergies."></textarea></div>
      <div class="field" data-required><label>Have you taken a GLP-1 (Wegovy®, Ozempic®, Zepbound®, Mounjaro®, compounded) before?</label><div class="opts">${opt('glp1', 'no', 'No, this is my first', { radio: true })}${opt('glp1', 'current', 'Yes, I’m taking one now', { radio: true, reveal: 'glp1-detail' })}${opt('glp1', 'past', 'Yes, in the past', { radio: true })}</div><p class="err">Pick one.</p></div>
      <div class="field" id="glp1-detail" hidden><label for="glp1_dose">Which one and what dose?</label><input class="input" id="glp1_dose" name="glp1_dose" placeholder="e.g. Zepbound 5 mg weekly"></div>`,
    },
    {
      h: 'How to reach you.',
      help: 'Your provider messages you here. Payment and shipping come after approval.',
      body: `<div class="field-row"><div class="field" data-required><label for="first">First name</label><input class="input" id="first" name="first" autocomplete="given-name" required><p class="err">Required.</p></div><div class="field" data-required><label for="last">Last name</label><input class="input" id="last" name="last" autocomplete="family-name" required><p class="err">Required.</p></div></div>
      <div class="field" data-required><label for="email">Email</label><input class="input" id="email" name="email" type="email" autocomplete="email" inputmode="email" required><p class="err">Enter a valid email.</p></div>
      <div class="field" data-required><label for="phone">Mobile phone</label><input class="input" id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required><p class="err">Required.</p></div>
      <div class="field" data-required><div class="opts">${opt('consent', 'yes', 'I agree to the <a class="link" href="/legal/telehealth-consent" target="_blank">Telehealth consent</a>, <a class="link" href="/legal/terms" target="_blank">Terms</a> and <a class="link" href="/legal/privacy" target="_blank">Privacy policy</a>, and confirm my answers are accurate. I understand a provider decides whether to prescribe.')}</div><p class="err">Required to submit.</p></div>`,
    },
  ];
  const body = `
<section class="section section--tight">
  <div class="wrap">
    <form class="intake" data-intake novalidate>
      <p class="eyebrow center">Intake · about a minute</p>
      <div class="intake__prog mt-16">${steps.map((_, i) => `<i class="${i === 0 ? 'is-on' : ''}"></i>`).join('')}</div>
      ${steps.map((s, i) => `<div class="intake__step ${i === 0 ? 'is-on' : ''}" data-step="${i}">
        <p class="eyebrow">Step ${i + 1} of ${steps.length}</p>
        <h2 class="mt-8">${s.h}</h2>
        <p class="help">${s.help}</p>
        ${s.body}
        <div class="intake__nav">${i > 0 ? `<button class="btn btn--ghost" type="button" data-prev>Back</button>` : '<span></span>'}${i < steps.length - 1 ? `<button class="btn btn--primary" type="button" data-next>Continue ${I.arrow}</button>` : `<button class="btn btn--primary btn--lg" type="submit">Submit for review ${I.arrow}</button>`}</div>
        <p class="intake__note">${D.INTAKE_NOTE}</p>
      </div>`).join('')}
    </form>
  </div>
</section>`;
  return H.layout({ title: 'Start your intake', description: 'A one-minute intake reviewed by a licensed provider within 24 hours. No charge until approved.', path: '/intake', body, noindex: true });
}

function thanks() {
  const body = `
<section class="section">
  <div class="wrap wrap--narrow">
    <p class="eyebrow">Submitted</p>
    <h1 class="h1 mt-16">Done. A provider takes it <span class="accent">from here.</span></h1>
    <p class="lead mt-16">A licensed provider in your state reviews your intake within 24 hours. Here is exactly what happens next.</p>
    <div class="grid mt-48" style="gap:12px">
      <div class="card"><div class="row"><span class="step__num" style="width:40px;height:40px;font-size:16px">1</span><div><b>Review</b><p class="muted small">If the provider has questions, they message you by email and in the portal. Most reviews finish the same business day.</p></div></div></div>
      <div class="card"><div class="row"><span class="step__num" style="width:40px;height:40px;font-size:16px">2</span><div><b>Decision</b><p class="muted small">Approved: you receive a secure link to verify your ID, add payment and confirm your plan. Not approved: they tell you why, and you pay nothing.</p></div></div></div>
      <div class="card"><div class="row"><span class="step__num" style="width:40px;height:40px;font-size:16px">3</span><div><b>Shipping</b><p class="muted small">Your order ships free from a licensed US pharmacy, typically 3–5 business days after payment. Cold-packed where needed.</p></div></div></div>
    </div>
    <div class="notice notice--info mt-32">${I.info}<span>Nothing from this intake is stored in your browser. Questions? ${D.SITE.email}</span></div>
    <div class="row mt-32"><a class="btn btn--primary" href="/how-it-works">What to expect</a><a class="btn btn--ghost" href="/safety">Safety information</a></div>
  </div>
</section>`;
  return H.layout({ title: 'Intake received', description: 'Your intake has been submitted for provider review.', path: '/intake/thanks', body, noindex: true });
}

module.exports = { intake, thanks };
