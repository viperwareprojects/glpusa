const H = require('../lib/html');
const D = require('../data/catalog');
const { I } = H;

const check = (name, value, label, { radio = false, id } = {}) => {
  const i = id || `${name}-${value}`.replace(/[^a-z0-9-]/gi, '');
  return `<div class="opt ${radio ? 'opt--radio' : ''}"><input type="${radio ? 'radio' : 'checkbox'}" name="${name}" id="${i}" value="${value}"><label for="${i}"><span class="box">${I.check}</span><span>${label}</span></label></div>`;
};

function intake() {
  const steps = [
    {
      h: 'Where do you live?',
      help: 'Providers are licensed by state. We check availability before you enter anything else.',
      body: `<div class="field" data-required><label for="state">State</label><select class="select" id="state" name="state" required><option value="">Choose a state</option>${D.STATES.map((s) => `<option value="${s}">${s}</option>`).join('')}</select><p class="err">Choose your state to continue.</p></div>
      <div class="notice notice--ok mt-16" data-state-note hidden>${I.checkCircle}<span></span></div>
      <div class="field-row"><div class="field" data-required><label for="dob">Date of birth</label><input class="input" id="dob" name="dob" type="date" required><p class="err">Enter your date of birth.</p></div><div class="field" data-required><label for="sex">Sex assigned at birth</label><select class="select" id="sex" name="sex" required><option value="">Choose</option><option>Female</option><option>Male</option></select><p class="err">Please choose one.</p></div></div>
      <p class="tiny mt-16">You must be 18 or older. Age and identity are verified by our telehealth partner before a prescription is written.</p>`,
    },
    {
      h: 'Your goals and your body.',
      help: 'Height and weight give your provider a starting point. Nothing here blocks the intake.',
      body: `<div data-bmi><div class="field-row"><div class="field" data-required><label for="ft">Height (ft)</label><input class="input" id="ft" name="ft" type="number" inputmode="numeric" min="3" max="8" required><p class="err">Required.</p></div><div class="field" data-required><label for="in">Height (in)</label><input class="input" id="in" name="in" type="number" inputmode="numeric" min="0" max="11" required><p class="err">Required.</p></div></div>
      <div class="field" data-required><label for="lb">Current weight (lb)</label><input class="input" id="lb" name="lb" type="number" inputmode="numeric" min="60" max="800" required><p class="err">Required.</p></div>
      <div class="bmi-out" data-bmi-out hidden><b>0</b><span></span></div></div>
      <div class="field" data-required><label>What are you hoping to change?</label><div class="opts">${['Lose a significant amount of weight', 'Lose the last 10–20 lb', 'Stop regaining weight', 'Manage appetite and cravings', 'Something else'].map((o, i) => check('goal', o, o, { radio: true, id: 'goal-' + i })).join('')}</div><p class="err">Pick one.</p></div>
      <div class="field"><label>Have you tried before?</label><div class="opts">${['Diet and exercise', 'A GLP-1 medication', 'Another weight-loss medication', 'Bariatric surgery'].map((o, i) => check('tried', o, o, { id: 'tried-' + i })).join('')}</div></div>`,
    },
    {
      h: 'Medical history.',
      help: 'Some conditions rule GLP-1 treatment out. Your provider reviews everything you mark here.',
      body: `<div class="field" data-required><label>Do any of these apply to you?</label><div class="opts">${[
        ['mtc', 'Personal or family history of medullary thyroid carcinoma or MEN 2'],
        ['pancreatitis', 'History of pancreatitis'],
        ['pregnant', 'Pregnant, planning pregnancy within two months, or breastfeeding'],
        ['t1d', 'Type 1 diabetes'],
        ['eating', 'Current or past eating disorder'],
        ['none', 'None of these'],
      ].map(([v, l]) => check('exclusions', v, l)).join('')}</div><p class="err">Choose at least one, including “None of these”.</p></div>
      <div class="field"><label>Tell your provider about any of these</label><div class="opts">${['Gallbladder disease or gallstones', 'Kidney disease', 'Diabetic retinopathy or other eye disease', 'Severe stomach or digestive problems, including gastroparesis', 'Depression or anxiety', 'High blood pressure, high cholesterol, sleep apnea or prediabetes'].map((o, i) => check('conditions', o, o, { id: 'cond-' + i })).join('')}</div></div>
      <div class="field"><label for="meds">Current medications and supplements</label><textarea class="textarea" id="meds" name="meds" placeholder="Name and dose, one per line. Include insulin, sulfonylureas, blood thinners and oral contraceptives."></textarea></div>
      <div class="field"><label for="allergies">Allergies</label><input class="input" id="allergies" name="allergies" placeholder="Medications, foods, latex"></div>`,
    },
    {
      h: 'Your preference.',
      help: 'Your provider makes the final recommendation, but they want to know what you will actually keep taking.',
      body: `<div class="summary" data-intake-summary></div>
      <div class="field" data-required><label>Which form do you prefer?</label><div class="opts">${[['tablet', 'Pill — daily, no needle'], ['vial', 'Vial — weekly injection, lowest tirzepatide price'], ['pen', 'Pen — weekly, pre-filled by the manufacturer'], ['unsure', 'Let my provider recommend']].map(([v, l]) => check('form', v, l, { radio: true })).join('')}</div><p class="err">Pick one.</p></div>
      <div class="field" data-required><label>Which molecule?</label><div class="opts">${[['semaglutide', 'Semaglutide — Wegovy® or Ozempic®'], ['tirzepatide', 'Tirzepatide — Zepbound® or Mounjaro®'], ['orforglipron', 'Orforglipron — Foundayo™'], ['unsure', 'Let my provider recommend']].map(([v, l]) => check('molecule', v, l, { radio: true })).join('')}</div><p class="err">Pick one.</p></div>
      <div class="field"><label for="notes">Anything else your provider should know?</label><textarea class="textarea" id="notes" name="notes"></textarea></div>`,
    },
    {
      h: 'How to reach you.',
      help: 'Your provider messages you here if they have questions. Payment is collected only after approval.',
      body: `<div class="field-row"><div class="field" data-required><label for="first">First name</label><input class="input" id="first" name="first" autocomplete="given-name" required><p class="err">Required.</p></div><div class="field" data-required><label for="last">Last name</label><input class="input" id="last" name="last" autocomplete="family-name" required><p class="err">Required.</p></div></div>
      <div class="field" data-required><label for="email">Email</label><input class="input" id="email" name="email" type="email" autocomplete="email" required><p class="err">Enter a valid email.</p></div>
      <div class="field" data-required><label for="phone">Mobile phone</label><input class="input" id="phone" name="phone" type="tel" autocomplete="tel" required><p class="err">Required.</p></div>
      <div class="field" data-required><label>Consent</label><div class="opts">${check('consent', 'telehealth', 'I have read and agree to the <a class="link" href="/legal/telehealth-consent" target="_blank">Telehealth consent</a>, <a class="link" href="/legal/terms" target="_blank">Terms of service</a> and <a class="link" href="/legal/privacy" target="_blank">Privacy policy</a>, including the consumer health data notice.')}${check('consent', 'accurate', 'The information I provided is accurate and complete. I understand a provider decides whether treatment is appropriate and that completing this intake does not guarantee a prescription.')}</div><p class="err">Both boxes are required.</p></div>
      <div class="field"><div class="opts">${check('marketing', 'yes', 'Email me occasional updates. No SMS without separate consent. Unsubscribe any time.')}</div></div>`,
    },
  ];
  const body = `
<section class="section section--tight">
  <div class="wrap">
    <form class="intake" data-intake novalidate>
      <p class="eyebrow center">Intake · about 3 minutes</p>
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
  return H.layout({ title: 'Start your intake', description: 'A three-minute intake reviewed by a licensed provider within 24 hours. No charge until approved.', path: '/intake', body, noindex: true });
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
      <div class="card"><div class="row"><span class="step__num" style="width:40px;height:40px;font-size:16px">2</span><div><b>Decision</b><p class="muted small">Approved: you receive a secure link to add payment and confirm your plan. Not approved: they tell you why, and you pay nothing.</p></div></div></div>
      <div class="card"><div class="row"><span class="step__num" style="width:40px;height:40px;font-size:16px">3</span><div><b>Shipping</b><p class="muted small">Your manufacturer-sealed order ships free from a licensed US pharmacy, typically 3–5 business days after payment. Cold-packed where needed.</p></div></div></div>
    </div>
    <div class="notice notice--info mt-32">${I.info}<span>Nothing from this intake is stored in your browser. Questions? ${D.SITE.email}</span></div>
    <div class="row mt-32"><a class="btn btn--primary" href="/how-it-works">What to expect</a><a class="btn btn--ghost" href="/safety">Safety information</a></div>
  </div>
</section>`;
  return H.layout({ title: 'Intake received', description: 'Your intake has been submitted for provider review.', path: '/intake/thanks', body, noindex: true });
}

module.exports = { intake, thanks };
