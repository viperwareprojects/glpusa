// Single source of truth for everything priced or named on the site.
// Brand-name GLP-1s from Novo Nordisk and Eli Lilly, dispensed through licensed US pharmacies on a provider's prescription.
// Prices are per month at the stated strength and mirror the manufacturers' cash-pay programs as of Dec 2026. Verify before launch.

const MAKERS = {
  novo: { key: 'novo', name: 'Novo Nordisk', short: 'Novo' },
  lilly: { key: 'lilly', name: 'Eli Lilly', short: 'Lilly' },
  glpusa: { key: 'glpusa', name: 'GLPUSA compounded', short: 'GLPUSA' },
};

const COMPOUNDS = {
  semaglutide: { key: 'semaglutide', name: 'Semaglutide', ink: '#2f6fc4', soft: '#e6f0fb', tint: '#9cc3ee', mechanism: 'GLP-1 receptor agonist', blurb: 'The molecule in Wegovy® and Ozempic®. Reduces appetite, slows digestion and helps most people eat less without thinking about it.' },
  tirzepatide: { key: 'tirzepatide', name: 'Tirzepatide', ink: '#c2643c', soft: '#fbece4', tint: '#f3c3a4', mechanism: 'Dual GIP / GLP-1 receptor agonist', blurb: 'The molecule in Zepbound® and Mounjaro®. Acts on two receptors; in head-to-head trials it produced more weight loss on average than semaglutide.' },
  orforglipron: { key: 'orforglipron', name: 'Orforglipron', ink: '#b8651b', soft: '#fbeedd', tint: '#f3c3a4', mechanism: 'Oral small-molecule GLP-1 receptor agonist', blurb: 'The molecule in Foundayo™. A small-molecule GLP-1 taken once a day with no food or water timing rules.' },
};

const FORMS = {
  tablet: {
    key: 'tablet', name: 'Tablets', singular: 'Tablet', path: '/tablets',
    routine: 'One tablet, once a day', needle: 'No needle', storage: 'Room temperature',
    tagline: 'Daily. No needle, no fridge.',
    oneLiner: 'The daily pill. Nothing to inject, nothing to refrigerate.',
    bestIf: 'you would never inject and you can keep a daily routine.',
    considerIf: 'you want the most predictable absorption, which the injectables give.',
  },
  vial: {
    key: 'vial', name: 'Injectable vials', singular: 'Vial', path: '/injectable-vials',
    routine: 'One injection, once a week', needle: 'Single-dose vial, you draw it up', storage: 'Refrigerate',
    tagline: 'Weekly. Our lowest prices.',
    oneLiner: 'GLPUSA compounded semaglutide and tirzepatide vials. The lowest-cost way to take a GLP-1.',
    bestIf: 'you want the lowest price and a 40-second weekly injection does not bother you.',
    considerIf: 'drawing up a dose sounds like a hassle. The tablets skip the needle entirely.',
  },
};

// Monthly only. Cancel from your account before the next fulfillment date.
const PLANS = [{ key: 'monthly', name: 'Monthly', months: 1, note: 'Billed monthly, cancel any time' }];

const PRODUCTS = [
  // ------------------------------------------------------------------ TABLETS
  // ------------------------------------------------------------------ VIALS
  {
    sku: 'glpusa-semaglutide-tablets', brand: 'GLPUSA', name: 'Compounded Semaglutide Tablets', maker: 'glpusa', compound: 'semaglutide', form: 'tablet', compounded: true,
    subtitle: 'The daily dissolving tablet.', indication: 'weight', badge: 'New',
    image: { src: '/products/v2/glpusa-semaglutide-tablets.webp', alt: 'GLPUSA compounded semaglutide rapid-dissolve tablet', fit: 'square' },
    strengths: [
      { label: '4 mg', detail: 'daily · starter', price: 109 },
      { label: '6 mg', detail: 'daily', price: 129 },
      { label: '12 mg', detail: 'daily', price: 159 },
      { label: '24 mg', detail: 'daily · full dose', price: 239 },
    ],
    unit: '28 rapid-dissolve tablets per month',
    bullets: ['Semaglutide with 10 mg pyridoxine (vitamin B6) in a rapid-dissolve tablet', 'Dissolves in the mouth once a day; no injection, no refrigeration', 'Compounded by a licensed US pharmacy on your prescription', 'Your provider steps the dose up only when your stomach is ready'],
    inBox: ['28 rapid-dissolve tablets, pharmacy-labeled', 'Printed dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free shipping, unmarked box'],
    howTo: [['Place', 'One tablet under the tongue, once a day, at the same time each day.'], ['Let it dissolve', 'Do not chew or swallow it whole. Hold it until it has dissolved.'], ['Step up on schedule', 'Your provider raises the dose roughly every four weeks if side effects are manageable.']],
    goodFit: ['You would rather not inject anything', 'You want the lowest monthly price for a daily tablet', 'You travel and do not want a cooler'],
    otherForm: ['You would rather dose once a week (the vial)', 'You want the most predictable absorption (the vial)'],
    faq: [
      ['Is this the Wegovy® pill?', 'No. It is semaglutide compounded by a licensed US pharmacy into a rapid-dissolve tablet with 10 mg of pyridoxine (vitamin B6). It is not FDA-approved and is not Wegovy®.'],
      ['Why is pyridoxine in it?', 'Vitamin B6 is commonly paired with GLP-1s in compounded tablets to help with nausea. Your provider can discuss whether it is right for you.'],
      ['What if I miss a dose?', 'Take it the next day as usual. Do not double up. If you miss several days, message your care team before restarting.'],
      ['Can I switch to the vial later?', 'Yes, at any refill. Your provider updates the prescription.'],
    ],
  },
  {
    sku: 'glpusa-tirzepatide-tablets', brand: 'GLPUSA', name: 'Compounded Tirzepatide Tablets', maker: 'glpusa', compound: 'tirzepatide', form: 'tablet', compounded: true,
    subtitle: 'Dual-action, daily, dissolving.', indication: 'weight', badge: 'New',
    image: { src: '/products/v2/glpusa-tirzepatide-tablets.webp', alt: 'GLPUSA compounded tirzepatide rapid-dissolve tablet', fit: 'square' },
    strengths: [
      { label: '3 mg', detail: 'daily · starter', price: 129 },
      { label: '4 mg', detail: 'daily', price: 129 },
      { label: '5 mg', detail: 'daily', price: 129 },
      { label: '6 mg', detail: 'daily', price: 149 },
      { label: '10 mg', detail: 'daily', price: 169 },
      { label: '20 mg', detail: 'daily · full dose', price: 199 },
    ],
    unit: '28 rapid-dissolve tablets per month',
    bullets: ['Tirzepatide in a rapid-dissolve tablet; acts on GIP and GLP-1 receptors', 'Dissolves in the mouth once a day; no injection, no refrigeration', 'Compounded by a licensed US pharmacy on your prescription', 'Your provider steps the dose up only when your stomach is ready'],
    inBox: ['28 rapid-dissolve tablets, pharmacy-labeled', 'Printed dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free shipping, unmarked box'],
    howTo: [['Place', 'One tablet under the tongue, once a day, at the same time each day.'], ['Let it dissolve', 'Do not chew or swallow it whole. Hold it until it has dissolved.'], ['Step up on schedule', 'Your provider raises the dose roughly every four weeks if side effects are manageable.']],
    goodFit: ['You want tirzepatide without the weekly injection', 'You have plateaued on semaglutide', 'You travel and do not want a cooler'],
    otherForm: ['You would rather dose once a week (the vial)', 'You want the most predictable absorption (the vial)'],
    faq: [
      ['Is this Zepbound® or Mounjaro®?', 'No. It is tirzepatide compounded by a licensed US pharmacy into a rapid-dissolve tablet. It is not FDA-approved and is not Zepbound® or Mounjaro®, which are weekly injections.'],
      ['Is a daily tablet as effective as the weekly injection?', 'There are no head-to-head trials of compounded tirzepatide tablets. Your provider will set the dose and check your progress; if the tablet is not working for you, you can switch to the vial at any refill.'],
      ['What if I miss a dose?', 'Take it the next day as usual. Do not double up. If you miss several days, message your care team before restarting.'],
    ],
  },
  {
    sku: 'glpusa-semaglutide-vial', brand: 'GLPUSA', name: 'Compounded Semaglutide Vial', maker: 'glpusa', compound: 'semaglutide', form: 'vial', compounded: true,
    subtitle: 'The weekly shot, at the lowest price.', indication: 'weight', badge: 'Lowest price',
    image: { src: '/products/v2/glpusa-semaglutide-vial.webp', alt: 'GLPUSA compounded semaglutide vial', fit: 'square' },
    strengths: [
      { label: '0.25 mg', detail: 'weekly · starter', price: 129 },
      { label: '0.5 mg', detail: 'weekly', price: 129 },
      { label: '1 mg', detail: 'weekly', price: 129 },
      { label: '1.7 mg', detail: 'weekly', price: 149 },
      { label: '2.4 mg', detail: 'weekly · full dose', price: 149 },
    ],
    unit: 'Multi-dose vial, 4 weekly doses',
    bullets: ['Semaglutide compounded by a licensed US pharmacy on your prescription', 'One 40-second injection a week, same day each week', 'Vial, insulin syringes, swabs, sharps pouch and dosing card in every box', 'Our lowest monthly price for semaglutide'],
    inBox: ['Multi-dose vial, pharmacy-labeled', 'Insulin syringes and alcohol swabs', 'Sharps pouch', 'Printed dosing card and injection guide', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [['Draw up', 'Wipe the stopper, draw your prescribed units into the insulin syringe. The dosing card shows the exact line.'], ['Pinch and inject', 'Belly or thigh, a pinch of skin, needle straight in. Press the plunger slowly.'], ['Hold, then done', 'Count to five, withdraw, swab. Syringe into the sharps pouch. Same day next week.']],
    goodFit: ['You want the lowest monthly price', 'A weekly task suits you better than a daily rule', 'You are fine handling a small syringe'],
    otherForm: ['You never want a needle (the tablets)', 'You travel and do not want a cooler'],
    faq: [
      ['Is this the same as Wegovy®?', 'Same active molecule, different product. It is compounded by a licensed US pharmacy, not made by Novo Nordisk, and compounded medications are not FDA-approved. That is why it costs what it does. Wegovy® is the FDA-approved brand product; we do not sell it.'],
      ['I have never injected anything. Is that a problem?', 'Most people are fine after the first one. The needle is the thin insulin type, the kit has a printed guide, and your care team walks you through it over message.'],
      ['Does it need to stay cold?', 'Yes. It ships cold-packed; keep it in the fridge.'],
    ],
  },
  {
    sku: 'glpusa-tirzepatide-vial', brand: 'GLPUSA', name: 'Compounded Tirzepatide Vial', maker: 'glpusa', compound: 'tirzepatide', form: 'vial', compounded: true,
    subtitle: 'Dual-action, weekly, compounded.', indication: 'weight',
    image: { src: '/products/v2/glpusa-tirzepatide-vial.webp', alt: 'GLPUSA compounded tirzepatide vial', fit: 'square' },
    strengths: [
      { label: '2.5 mg', detail: 'weekly · starter', price: 169 },
      { label: '5 mg', detail: 'weekly', price: 169 },
      { label: '7.5 mg', detail: 'weekly', price: 169 },
      { label: '10 mg', detail: 'weekly', price: 209 },
      { label: '12.5 mg', detail: 'weekly', price: 209 },
      { label: '15 mg', detail: 'weekly · full dose', price: 209 },
    ],
    unit: 'Multi-dose vial, 4 weekly doses',
    bullets: ['Tirzepatide compounded by a licensed US pharmacy on your prescription', 'Acts on GIP and GLP-1 receptors', 'Vial sized to your prescribed weekly dose, no wasted medication', 'Full injection kit and printed dosing card included'],
    inBox: ['Multi-dose vial, pharmacy-labeled', 'Insulin syringes and alcohol swabs', 'Sharps pouch', 'Printed dosing card and injection guide', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [['Draw up', 'Wipe the stopper, draw your prescribed units into the insulin syringe. The dosing card shows the exact line.'], ['Pinch and inject', 'Belly or thigh, a pinch of skin, needle straight in. Press the plunger slowly.'], ['Hold, then done', 'Count to five, withdraw, swab. Syringe into the sharps pouch. Same day next week.']],
    goodFit: ['You want tirzepatide at the lowest monthly price', 'A weekly task suits you', 'You are fine handling a small syringe'],
    otherForm: ['You never want a needle (the tablets)', 'You travel and do not want a cooler'],
    faq: [
      ['Is this the same as Zepbound®?', 'Same active molecule, different product. It is compounded by a licensed US pharmacy, not made by Eli Lilly, and compounded medications are not FDA-approved.'],
      ['How many doses are in a vial?', 'Each shipment covers four weekly doses at your prescribed strength.'],
      ['Does it need to stay cold?', 'Yes. It ships cold-packed; keep it in the fridge.'],
    ],
  },
];

const FAQ = [
  { cat: 'Prescriptions', q: 'Do I need a prescription?', a: 'Yes. Every product on GLPUSA is prescription-only. After you complete the intake, a licensed provider in your state reviews it within 24 hours and either writes the prescription or tells you why it is not right for you. You are not charged unless you are approved.' },
  { cat: 'Prescriptions', q: 'Do I ever talk to a real person?', a: 'Yes. The review is done by a licensed provider, and you can message your care team any time. Replies typically come the same business day.' },
  { cat: 'Prescriptions', q: 'Is there a consultation or membership fee?', a: 'No consultation fee and no membership. The price next to each product is the price. The review is asynchronous: the provider reads your intake and messages you if they have questions.' },
  { cat: 'Products', q: 'Are these brand-name medications?', a: 'No. GLPUSA sells compounded semaglutide and tirzepatide, prepared by licensed US pharmacies on your provider\'s prescription: the same active molecules as Wegovy®, Ozempic®, Zepbound® and Mounjaro®, at a lower price. Compounded medications are not FDA-approved and are not the brand products. Every product page says so.' },
  { cat: 'Products', q: 'What is the difference between the pill and the vial?', a: 'Same molecules, different delivery. The tablets dissolve under the tongue once a day and need no needle or fridge. The vials are a weekly injection with a thin insulin syringe you draw up yourself, and are the lowest-cost way to take either molecule. Both are compounded by a licensed US pharmacy.' },
  { cat: 'Products', q: 'Semaglutide or tirzepatide?', a: 'Semaglutide (the molecule in Wegovy® and Ozempic®) is the original GLP-1. Tirzepatide (the molecule in Zepbound® and Mounjaro®) acts on two receptors and produced more weight loss on average in head-to-head trials. Your provider recommends one based on your history, and you can switch later.' },
  { cat: 'Products', q: 'What strength will I start on?', a: 'Almost everyone starts at the lowest strength and moves up roughly every four weeks only if side effects are manageable. You can note a preference in the configurator, but your provider sets the starting strength and the pace.' },
  { cat: 'Products', q: 'Can I switch products, say from the vial to the tablets?', a: 'Yes, at any refill. Tell your care team or change it in your account; your provider updates the prescription and the price changes to the new product.' },
  { cat: 'Pricing', q: 'How much does it cost, really?', a: 'The price on the page is the price for that strength, per month. It includes the provider review, dose changes, messaging, supplies and shipping. There is no consultation fee and no membership. Prices are set per strength and change only with notice by email.' },
  { cat: 'Pricing', q: 'Why does the price go up with the dose?', a: 'Higher strengths use more medication, so the pharmacy prices them higher. We show every strength’s price in the configurator before you start, and your provider tells you when a step-up is coming.' },
  { cat: 'Pricing', q: 'Do you take insurance?', a: 'Not yet. GLPUSA is cash-pay, which keeps the price on the page the price you pay. Plans are FSA and HSA eligible, and we can send your prescription to a pharmacy of your choice if you would rather use insurance.' },
  { cat: 'Pricing', q: 'Are there hidden fees?', a: 'No. Shipping, provider review, dose changes and follow-up messaging are included in the monthly price.' },
  { cat: 'Shipping', q: 'How is it shipped?', a: 'Free, in a plain unmarked box, typically 3–5 business days after approval. Vials ship cold-packed in an insulated mailer; refrigerate on arrival. Tablets ship at room temperature.' },
  { cat: 'Shipping', q: 'Where is GLPUSA available?', a: 'Most US states. The intake checks your state before you enter any personal details and tells you if a product is restricted where you live.' },
  { cat: 'Safety', q: 'What are the side effects?', a: 'Most common: nausea, constipation, diarrhea, reduced appetite, fatigue, and injection-site redness for injectables. These usually ease within a few weeks of each dose step. Stop and message your care team immediately for persistent vomiting, severe abdominal pain, or signs of an allergic reaction. The full Medication Guide ships with every order.' },
  { cat: 'Safety', q: 'Who should not take GLP-1 medications?', a: 'Anyone with a personal or family history of medullary thyroid carcinoma or Multiple Endocrine Neoplasia type 2; anyone with a history of pancreatitis; anyone pregnant, planning pregnancy or breastfeeding; and people with certain gallbladder, kidney or eye conditions. The intake screens for these and the provider reviews them.' },
  { cat: 'Account', q: 'Can I cancel or pause?', a: 'Yes, from your account, any time before your next fulfillment date. You keep what has already shipped for that cycle. Medication cannot be returned once shipped, but if a provider does not approve you, you are never charged.' },
];

const COMPLIANCE = 'GLPUSA arranges prescriptions from licensed US providers and dispensing of medications by licensed US pharmacies. GLPUSA semaglutide and tirzepatide tablets and vials are compounded medications prepared by licensed US pharmacies on the order of a licensed provider for an individual patient; compounded medications are not FDA-approved and have not been evaluated by the FDA for safety, effectiveness or quality, and they are not Wegovy®, Ozempic®, Zepbound® or Mounjaro®. A prescription is required and is issued only when a licensed provider determines treatment is appropriate. Wegovy® and Ozempic® are registered trademarks of Novo Nordisk A/S. Zepbound® and Mounjaro® are registered trademarks of Eli Lilly and Company; the names appear on this site only to identify the active molecules. GLPUSA is not affiliated with or endorsed by Novo Nordisk or Eli Lilly. Prices may change. Individual results vary. This site is not medical advice.';

const INTAKE_NOTE = 'Completing this intake does not guarantee a prescription. A licensed provider determines whether treatment is appropriate for you. Your information is protected under our Privacy Policy and Consumer Health Data notice.';

const SAFETY = {
  warning: 'Semaglutide and tirzepatide caused thyroid C-cell tumors in rodent studies. It is not known whether they cause thyroid C-cell tumors, including medullary thyroid carcinoma (MTC), in people. Do not use if you or a family member has had MTC or Multiple Endocrine Neoplasia syndrome type 2 (MEN 2). Always read the pharmacy label and the dosing card that ship with your order.',
  doNotUse: [
    'Personal or family history of medullary thyroid carcinoma or MEN 2',
    'History of pancreatitis',
    'Pregnant, planning pregnancy within two months, or breastfeeding',
    'Type 1 diabetes or a history of severe hypoglycemia',
    'Known allergy to semaglutide, tirzepatide, orforglipron or any ingredient in the product',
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
const STATES_UNAVAILABLE = [];

const SITE = {
  name: 'GLPUSA',
  domain: 'glpusa.com',
  url: 'https://glpusa.com',
  shareUrl: 'https://glpusa-trevor-8572.vercel.app', // serves the share image until glpusa.com's DNS points at Vercel; drop it then
  tagline: 'Compounded semaglutide and tirzepatide. Tablet or vial.',
  email: 'care@glpusa.com',
  phone: '(555) 555-0100',
  hours: 'Mon–Fri, 9am–6pm ET',
};

function byForm(form) { return PRODUCTS.filter((p) => p.form === form); }
function byCompound(c) { return PRODUCTS.filter((p) => p.compound === c); }
function byMaker(m) { return PRODUCTS.filter((p) => p.maker === m); }
function product(sku) { return PRODUCTS.find((p) => p.sku === sku); }
function minPrice(p) { return Math.min(...p.strengths.map((s) => s.price)); }
function maxPrice(p) { return Math.max(...p.strengths.map((s) => s.price)); }
function fromPrice(list) { return Math.min(...list.map(minPrice)); }
function weightLoss() { return PRODUCTS.filter((p) => p.indication === 'weight'); }

module.exports = { MAKERS, COMPOUNDS, FORMS, PLANS, PRODUCTS, FAQ, COMPLIANCE, INTAKE_NOTE, SAFETY, STATES, STATES_UNAVAILABLE, SITE, byForm, byCompound, byMaker, product, minPrice, maxPrice, fromPrice, weightLoss };
