// Single source of truth for everything priced or named on the site.
// Every surface (announcement bar, hero, cards, /pricing, product pages, cart, intake) reads from here.

const COMPOUNDS = {
  semaglutide: {
    key: 'semaglutide',
    name: 'Semaglutide',
    tint: '#C4B2F0', // art tint (lavender)
    ink: '#6F5BD0', // text/chip color
    soft: '#EEE9FB', // chip background
    mechanism: 'GLP-1 receptor agonist',
    blurb: 'The original weekly GLP-1 molecule. Reduces appetite, slows digestion and helps most people eat less without thinking about it.',
  },
  tirzepatide: {
    key: 'tirzepatide',
    name: 'Tirzepatide',
    tint: '#9CC3EE', // art tint (sky)
    ink: '#2F6FC4',
    soft: '#E6F0FB',
    mechanism: 'Dual GIP / GLP-1 receptor agonist',
    blurb: 'Acts on two receptors (GIP and GLP-1). In head-to-head trials of the brand products it produced more weight loss on average, at a higher price.',
  },
};

const FORMS = {
  tablet: {
    key: 'tablet',
    name: 'Tablets',
    singular: 'Tablet',
    path: '/tablets',
    routine: 'One tablet, every morning',
    needle: 'No needle',
    storage: 'Room temperature',
    tagline: 'Daily. No needle, no fridge.',
    oneLiner: 'The daily routine. Nothing to inject, nothing to refrigerate.',
    bestIf: 'you would never inject and you are fine with a morning rule.',
    considerIf: 'you want the most predictable absorption, which the injectables give.',
    art: 'bottle',
  },
  vial: {
    key: 'vial',
    name: 'Injectable vials',
    singular: 'Vial',
    path: '/injectable-vials',
    routine: 'One injection, once a week',
    needle: 'Insulin syringe, you draw it up',
    storage: 'Refrigerate',
    tagline: 'Weekly. Our lowest price.',
    oneLiner: 'The weekly shot. The lowest price on the site, syringes included.',
    bestIf: 'you want the lowest price and a 40-second weekly injection does not bother you.',
    considerIf: 'drawing up a dose yourself sounds like a hassle. The pen does it for you.',
    art: 'vial',
  },
  pen: {
    key: 'pen',
    name: 'Weight-loss pens',
    singular: 'Pen',
    path: '/weight-loss-pens',
    routine: 'Dial, press, once a week',
    needle: 'Pre-filled pen, tiny needle',
    storage: 'Refrigerate until first use',
    tagline: 'Weekly. Pre-filled, pre-measured.',
    oneLiner: 'The disposable pen. Dial the dose, press, done. No vial, no drawing up.',
    bestIf: 'you want the easiest possible weekly routine and do not mind paying for it.',
    considerIf: 'price matters most. The vial is the same medication for less.',
    art: 'pen',
  },
};

// Plans: per-month price and total billed per cadence.
const PLANS = [
  { key: 'monthly', name: 'Monthly', months: 1, note: 'Billed every month' },
  { key: 'quarterly', name: '3 months', months: 3, note: 'Billed every 3 months', badge: 'Most popular' },
  { key: 'semiannual', name: '6 months', months: 6, note: 'Billed every 6 months', badge: 'Best value' },
];

// price = { monthly, quarterly, semiannual } per-month figures.
const PRODUCTS = [
  {
    sku: 'semaglutide-tablets',
    compound: 'semaglutide',
    form: 'tablet',
    name: 'Semaglutide Tablets',
    subtitle: 'Daily. No needle.',
    price: { monthly: 119, quarterly: 99, semiannual: 89 },
    strengths: [
      { label: '3 mg', detail: 'daily · starter (weeks 1–4)' },
      { label: '7 mg', detail: 'daily · weeks 5–8' },
      { label: '14 mg', detail: 'daily · maintenance' },
    ],
    unit: '30 tablets per cycle',
    artSub: '3 mg tablets',
    bullets: [
      'Take on waking with a sip of water, 30 minutes before food',
      'Ships at room temperature in a sealed 30-count bottle',
      'Your provider moves you up the ladder only when your stomach is ready',
      'Dosing card and reminder schedule in the box',
    ],
    inBox: ['Sealed 30-count bottle', 'Printed dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free shipping, unmarked box'],
    howTo: [
      ['Wake up', 'Take one tablet with a small sip of water, before anything else.'],
      ['Wait 30 minutes', 'No food, no coffee, no other medication for half an hour.'],
      ['Carry on', 'Eat breakfast when you are ready. Same time every morning.'],
    ],
    goodFit: ['You would rather not inject anything', 'You travel and do not want a cooler', 'You like a fixed morning routine'],
    otherForm: ['You want the most predictable absorption', 'You forget morning rules', 'You want the lowest price'],
    faq: [
      ['Does the tablet work as well as the injection?', 'Oral semaglutide absorbs less predictably than an injection, so the dosing is different and the timing rules matter more. Taken correctly it works for many people; your provider will set honest expectations at approval.'],
      ['What if I miss a dose?', 'Take it the next morning as usual. Do not double up. If you miss several days in a row, message your care team before restarting.'],
      ['Can I switch to the vial or pen later?', 'Yes, at any refill. Your provider updates the prescription and the price changes to the new form.'],
    ],
  },
  {
    sku: 'tirzepatide-tablets',
    compound: 'tirzepatide',
    form: 'tablet',
    name: 'Tirzepatide Tablets',
    subtitle: 'Dual-action, daily.',
    price: { monthly: 199, quarterly: 169, semiannual: 149 },
    strengths: [
      { label: '5 mg', detail: 'daily · starter' },
      { label: '10 mg', detail: 'daily' },
      { label: '15 mg', detail: 'daily · maintenance' },
    ],
    unit: '30 tablets per cycle',
    artSub: '5 mg tablets',
    bullets: [
      'Works on GIP and GLP-1 receptors',
      'Same daily routine as the semaglutide tablet',
      'Sealed 30-count bottle, no refrigeration',
      'Switch to the pen or vial later without redoing your intake',
    ],
    inBox: ['Sealed 30-count bottle', 'Printed dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free shipping, unmarked box'],
    howTo: [
      ['Wake up', 'Take one tablet with a small sip of water, before anything else.'],
      ['Wait 30 minutes', 'No food, no coffee, no other medication for half an hour.'],
      ['Carry on', 'Eat breakfast when you are ready. Same time every morning.'],
    ],
    goodFit: ['You want the dual-action molecule without a needle', 'You travel often', 'You like a fixed morning routine'],
    otherForm: ['You want the most predictable absorption', 'You forget morning rules', 'You want the lowest tirzepatide price'],
    faq: [
      ['Why does tirzepatide cost more than semaglutide?', 'It is a newer, more complex molecule and the pharmacy cost is higher. In brand-product trials it produced more weight loss on average. Many people do very well on semaglutide, and your provider will recommend one based on your history.'],
      ['What if I miss a dose?', 'Take it the next morning as usual. Do not double up. If you miss several days in a row, message your care team before restarting.'],
      ['Can I switch to the vial or pen later?', 'Yes, at any refill. Your provider updates the prescription and the price changes to the new form.'],
    ],
  },
  {
    sku: 'semaglutide-vial',
    compound: 'semaglutide',
    form: 'vial',
    name: 'Semaglutide Injection',
    subtitle: 'Weekly. Our lowest price.',
    price: { monthly: 139, quarterly: 119, semiannual: 99 },
    strengths: [
      { label: '0.25 mg', detail: 'weekly · starter (weeks 1–4)' },
      { label: '0.5 mg', detail: 'weekly · weeks 5–8' },
      { label: '1 mg', detail: 'weekly' },
      { label: '1.7 mg', detail: 'weekly' },
      { label: '2.4 mg', detail: 'weekly · maintenance' },
    ],
    unit: 'Multi-dose vial, 4 weekly doses',
    artSub: '5 mg · 2 mL',
    bullets: [
      'One 40-second injection a week, same day each week',
      'Vial, insulin syringes, swabs, sharps pouch and dosing card in every box',
      'Cold-shipped in an insulated pack; refrigerate on arrival',
      'Provider titrates up only when nausea is under control',
    ],
    inBox: ['Multi-dose vial', 'Insulin syringes and alcohol swabs', 'Sharps pouch', 'Printed dosing card and injection guide', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [
      ['Draw up', 'Wipe the stopper, draw your prescribed units into the insulin syringe. The dosing card shows the exact line.'],
      ['Pinch and inject', 'Belly or thigh, a pinch of skin, needle straight in. Press the plunger slowly.'],
      ['Hold, then done', 'Count to five, withdraw, swab. Syringe into the sharps pouch. Same day next week.'],
    ],
    goodFit: ['You want the lowest price', 'A weekly task suits you better than a daily rule', 'You are fine handling a small syringe'],
    otherForm: ['Drawing up a dose sounds stressful (the pen does it for you)', 'You never want a needle (the tablet)'],
    faq: [
      ['I have never injected anything. Is that a problem?', 'Most people are fine after the first one. The needle is the thin insulin type, the kit has a printed guide, and your care team will walk you through it over message.'],
      ['How many doses are in a vial?', 'Each shipment covers four weekly doses at your prescribed strength. Vials are sized to your dose so nothing is wasted.'],
      ['Does it need to stay cold?', 'Yes. It ships cold-packed; keep it in the fridge. It can sit at room temperature for the few minutes it takes to inject.'],
    ],
  },
  {
    sku: 'tirzepatide-vial',
    compound: 'tirzepatide',
    form: 'vial',
    name: 'Tirzepatide Injection',
    subtitle: 'Dual-action, weekly.',
    price: { monthly: 229, quarterly: 199, semiannual: 169 },
    strengths: [
      { label: '2.5 mg', detail: 'weekly · starter (weeks 1–4)' },
      { label: '5 mg', detail: 'weekly · weeks 5–8' },
      { label: '7.5 mg', detail: 'weekly' },
      { label: '10 mg', detail: 'weekly', surcharge: 40 },
      { label: '12.5 mg', detail: 'weekly', surcharge: 40 },
      { label: '15 mg', detail: 'weekly · maintenance', surcharge: 40 },
    ],
    unit: 'Multi-dose vial, 4 weekly doses',
    artSub: '10 mg · 1 mL',
    bullets: [
      'Acts on GIP and GLP-1 receptors',
      'Vial sized to your prescribed weekly dose, no wasted medication',
      'Full injection kit and printed dosing card included',
      'Move between vial and pen at any refill',
    ],
    inBox: ['Multi-dose vial', 'Insulin syringes and alcohol swabs', 'Sharps pouch', 'Printed dosing card and injection guide', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [
      ['Draw up', 'Wipe the stopper, draw your prescribed units into the insulin syringe. The dosing card shows the exact line.'],
      ['Pinch and inject', 'Belly or thigh, a pinch of skin, needle straight in. Press the plunger slowly.'],
      ['Hold, then done', 'Count to five, withdraw, swab. Syringe into the sharps pouch. Same day next week.'],
    ],
    goodFit: ['You want the strongest option at the lowest tirzepatide price', 'A weekly task suits you', 'You are fine handling a small syringe'],
    otherForm: ['Drawing up a dose sounds stressful (the pen does it for you)', 'You never want a needle (the tablet)'],
    faq: [
      ['Why do the 10 mg and higher strengths cost more?', 'Higher strengths use more medication per vial. The surcharge is shown in the configurator before you start the intake, never added later.'],
      ['How many doses are in a vial?', 'Each shipment covers four weekly doses at your prescribed strength.'],
      ['Does it need to stay cold?', 'Yes. It ships cold-packed; keep it in the fridge.'],
    ],
  },
  {
    sku: 'semaglutide-pen',
    compound: 'semaglutide',
    form: 'pen',
    name: 'Semaglutide Pen',
    subtitle: 'Dial, press, done.',
    price: { monthly: 179, quarterly: 159, semiannual: 139 },
    strengths: [
      { label: '0.25 mg', detail: 'weekly pen · starter' },
      { label: '0.5 mg', detail: 'weekly pen' },
      { label: '1 mg', detail: 'weekly pen' },
      { label: '1.7 mg', detail: 'weekly pen' },
      { label: '2.4 mg', detail: 'weekly pen · maintenance' },
    ],
    unit: 'One disposable 4-dose pen per month',
    artSub: '2.5 mg/mL',
    bullets: [
      'Pre-filled and pre-measured: no syringes, no math',
      'Dial shows the exact dose; a click confirms delivery',
      'Fits in a jacket pocket; stable 28 days at room temperature after first use',
      'Your provider steps you up by shipping the next-strength pen',
    ],
    inBox: ['Disposable 4-dose pen', 'Pen needles and alcohol swabs', 'Sharps pouch', 'Printed dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [
      ['Attach a needle', 'Twist on a fresh pen needle, pull off both caps.'],
      ['Dial your dose', 'Turn the dial until the window shows your prescribed dose.'],
      ['Press and hold', 'Belly or thigh, press the button, hold for ten seconds. Done for the week.'],
    ],
    goodFit: ['You want the simplest weekly routine', 'Handling syringes is a no', 'You travel with it'],
    otherForm: ['Price matters most (the vial is the same medication for less)', 'You never want a needle (the tablet)'],
    faq: [
      ['Why is the pen more expensive than the vial?', 'The medication is the same. The pen is a disposable device that is pre-filled and pre-measured; you pay about $40/mo more for not handling a syringe.'],
      ['How many doses are in a pen?', 'Four weekly doses at a single strength. When your provider steps you up, the next shipment is the next-strength pen.'],
      ['Does it need to stay cold?', 'Refrigerate until first use. After that it is stable at room temperature for 28 days.'],
    ],
  },
  {
    sku: 'tirzepatide-pen',
    compound: 'tirzepatide',
    form: 'pen',
    name: 'Tirzepatide Pen',
    subtitle: 'The strongest molecule, the easiest way.',
    price: { monthly: 279, quarterly: 249, semiannual: 219 },
    strengths: [
      { label: '2.5 mg', detail: 'weekly pen · starter' },
      { label: '5 mg', detail: 'weekly pen' },
      { label: '7.5 mg', detail: 'weekly pen' },
      { label: '10 mg', detail: 'weekly pen' },
      { label: '12.5 mg', detail: 'weekly pen', surcharge: 40 },
      { label: '15 mg', detail: 'weekly pen · maintenance', surcharge: 40 },
    ],
    unit: 'One disposable 4-dose pen per month',
    artSub: '10 mg/mL',
    bullets: [
      'Six strengths cover the full titration ladder',
      'No drawing up, no air bubbles, no sharps anxiety',
      'Discreet: looks like a highlighter in a bag',
      'Supplies and dosing card in every box',
    ],
    inBox: ['Disposable 4-dose pen', 'Pen needles and alcohol swabs', 'Sharps pouch', 'Printed dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [
      ['Attach a needle', 'Twist on a fresh pen needle, pull off both caps.'],
      ['Dial your dose', 'Turn the dial until the window shows your prescribed dose.'],
      ['Press and hold', 'Belly or thigh, press the button, hold for ten seconds. Done for the week.'],
    ],
    goodFit: ['You want the dual-action molecule with the simplest routine', 'Handling syringes is a no', 'You travel with it'],
    otherForm: ['Price matters most (the vial is the same medication for less)', 'You never want a needle (the tablet)'],
    faq: [
      ['Why is the pen more expensive than the vial?', 'The medication is the same. The pen is a disposable device that is pre-filled and pre-measured; you pay about $50/mo more for not handling a syringe.'],
      ['How many doses are in a pen?', 'Four weekly doses at a single strength. When your provider steps you up, the next shipment is the next-strength pen.'],
      ['Does it need to stay cold?', 'Refrigerate until first use. After that it is stable at room temperature for 28 days.'],
    ],
  },
];

const FAQ = [
  { cat: 'Prescriptions', q: 'Do I need a prescription?', a: 'Yes. Every product on GLPUSA is prescription-only. After you complete the intake, a licensed provider in your state reviews it within 24 hours and either writes the prescription or tells you why it is not right for you. You are not charged unless you are approved.' },
  { cat: 'Prescriptions', q: 'Do I ever talk to a real person?', a: 'Yes. The review is done by a licensed provider, and you can message your care team any time. Replies typically come the same business day.' },
  { cat: 'Prescriptions', q: 'Is there a consultation fee or appointment?', a: 'No consultation fee and no appointment. The review is asynchronous: the provider reads your intake and messages you directly if they have questions.' },
  { cat: 'Products', q: 'Are these FDA-approved medications?', a: 'No. The semaglutide and tirzepatide sold here are compounded by licensed US pharmacies on an individual prescription. Compounded medications are not reviewed or approved by the FDA for safety, effectiveness or quality, and they are not the same products as Wegovy, Ozempic, Zepbound or Mounjaro. Your provider will discuss what that means for you before prescribing.' },
  { cat: 'Products', q: 'What is the difference between the tablet, the vial and the pen?', a: 'Same molecule, different delivery. Tablets are taken daily, need no needle or fridge, and absorb less predictably, so dosing rules matter more. Vials are injected weekly with a syringe you draw up yourself and are our lowest price. Pens are also weekly but pre-filled: you dial the dose and press. Pens cost more for the convenience.' },
  { cat: 'Products', q: 'Semaglutide or tirzepatide?', a: 'Tirzepatide acts on two receptors (GIP and GLP-1) and in head-to-head studies of the brand products produced more weight loss on average, at a higher price and with similar GI side effects. Many people do well on semaglutide. Your provider will recommend one based on your history, and you can switch later.' },
  { cat: 'Products', q: 'Is this the same as Ozempic or Wegovy?', a: 'Same active ingredient, different product. Ours is compounded by a licensed US pharmacy, not manufactured by the brand companies, and is not FDA-approved. That is why it costs what it does. Your provider will explain the tradeoffs.' },
  { cat: 'Products', q: 'What strength will I start on?', a: 'Almost everyone starts at the lowest strength and moves up every four weeks only if side effects are manageable. You can note a preference in the configurator, but your provider sets the starting strength and the pace.' },
  { cat: 'Products', q: 'Can I switch forms, say from the vial to the pen?', a: 'Yes, at any refill. Tell your care team or change it in your account; your provider updates the prescription and the price changes to the new form’s plan.' },
  { cat: 'Pricing', q: 'How much does it cost, really?', a: 'The price on the page is the price. Semaglutide starts at $89/mo (tablets, 6-month plan) and tirzepatide at $149/mo. That includes the provider review, dose adjustments, messaging, supplies and shipping. There is no consultation fee, and we do not bill insurance. Plans are FSA/HSA eligible.' },
  { cat: 'Pricing', q: 'Why is the vial cheaper than the pen?', a: 'The medication is the same; the pen is a disposable device that is pre-filled and pre-measured. You pay $40–$50/mo more for not handling a syringe.' },
  { cat: 'Pricing', q: 'Do you take insurance?', a: 'No. GLPUSA is cash-pay, which is what keeps the price on the page the price you pay. Plans are FSA and HSA eligible.' },
  { cat: 'Pricing', q: 'Are there hidden fees?', a: 'No. Shipping, provider review, dose changes and follow-up messaging are included in the plan price.' },
  { cat: 'Shipping', q: 'How is it shipped?', a: 'Free, in a plain unmarked box, typically 3–5 business days after approval. Vials and pens ship cold-packed in an insulated mailer; refrigerate on arrival. Tablets ship at room temperature.' },
  { cat: 'Shipping', q: 'Where is GLPUSA available?', a: 'Most US states. The intake checks your state before you enter any personal details and tells you if a product is restricted where you live.' },
  { cat: 'Safety', q: 'What are the side effects?', a: 'Most common: nausea, constipation, diarrhea, reduced appetite, fatigue, and injection-site redness for injectables. These usually ease within a few weeks of each dose step. Stop and message your care team immediately for persistent vomiting, severe abdominal pain, or signs of an allergic reaction. Full safety information is on every product page.' },
  { cat: 'Safety', q: 'Who should not take GLP-1 medications?', a: 'Anyone with a personal or family history of medullary thyroid carcinoma or Multiple Endocrine Neoplasia type 2; anyone with a history of pancreatitis; anyone pregnant, planning pregnancy or breastfeeding; and people with certain gallbladder, kidney or eye conditions. The intake screens for these and the provider reviews them.' },
  { cat: 'Account', q: 'Can I cancel or pause?', a: 'Yes, from your account, any time before your next fulfillment date. You keep what has already shipped for that cycle. Medication cannot be returned once shipped, but if a provider does not approve you, you are never charged.' },
];

const COMPLIANCE = 'GLPUSA products containing semaglutide or tirzepatide are compounded medications prepared by licensed US pharmacies on the order of a licensed provider for an individual patient. Compounded medications are not FDA-approved and have not been evaluated by the FDA for safety, effectiveness or quality. They are not Wegovy®, Ozempic®, Zepbound® or Mounjaro®, which are trademarks of their respective owners, not affiliated with GLPUSA. A prescription is required and is issued only when a licensed provider determines treatment is appropriate. Individual results vary. This site is not medical advice.';

const INTAKE_NOTE = 'Completing this intake does not guarantee a prescription. A licensed provider determines whether treatment is appropriate for you. Your information is protected under our Privacy Policy and Consumer Health Data notice.';

const SAFETY = {
  warning: 'Semaglutide and tirzepatide caused thyroid C-cell tumors in rodent studies. It is not known whether they cause thyroid C-cell tumors, including medullary thyroid carcinoma (MTC), in people. Do not use if you or a family member has had MTC or Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).',
  doNotUse: [
    'Personal or family history of medullary thyroid carcinoma or MEN 2',
    'History of pancreatitis',
    'Pregnant, planning pregnancy within two months, or breastfeeding',
    'Type 1 diabetes or a history of severe hypoglycemia',
    'Known allergy to semaglutide, tirzepatide or any ingredient in the compounded product',
  ],
  tellProvider: [
    'Gallbladder disease or gallstones',
    'Kidney problems or dehydration',
    'Diabetic retinopathy or other eye disease',
    'Severe stomach or digestive problems, including gastroparesis',
    'Insulin, sulfonylureas or any diabetes medication',
    'Depression, suicidal thoughts or a history of eating disorders',
  ],
  common: ['Nausea', 'Constipation or diarrhea', 'Reduced appetite', 'Fatigue', 'Headache', 'Injection-site redness (injectables)', 'Heartburn or burping'],
  stop: [
    'Severe or persistent stomach pain, with or without vomiting',
    'Persistent vomiting or signs of dehydration',
    'Yellowing of the skin or eyes, or pale stools',
    'A lump or swelling in the neck, hoarseness or trouble swallowing',
    'Vision changes',
    'Rash, swelling of the face or throat, trouble breathing: call 911',
  ],
};

const STATES = ['AL','AK','AZ','AR','CA','CO','CT','DE','DC','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];
// States where the service is not yet available (edit as the provider network expands).
const STATES_UNAVAILABLE = [];

const SITE = {
  name: 'GLPUSA',
  domain: 'glpusa.com',
  url: 'https://glpusa.com',
  tagline: 'GLP-1 weight loss. Tablet, vial or pen.',
  email: 'care@glpusa.com',
  phone: '(555) 555-0100',
  hours: 'Mon–Fri, 9am–6pm ET',
};

function byForm(form) { return PRODUCTS.filter((p) => p.form === form); }
function byCompound(c) { return PRODUCTS.filter((p) => p.compound === c); }
function fromPrice(list) { return Math.min(...list.map((p) => p.price.semiannual)); }
function product(sku) { return PRODUCTS.find((p) => p.sku === sku); }

module.exports = { COMPOUNDS, FORMS, PLANS, PRODUCTS, FAQ, COMPLIANCE, INTAKE_NOTE, SAFETY, STATES, STATES_UNAVAILABLE, SITE, byForm, byCompound, fromPrice, product };
