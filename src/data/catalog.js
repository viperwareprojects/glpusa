// Single source of truth for everything priced or named on the site.
// Brand-name GLP-1s from Novo Nordisk and Eli Lilly, dispensed through licensed US pharmacies on a provider's prescription.
// Prices are per month at the stated strength and mirror the manufacturers' cash-pay programs as of Dec 2026. Verify before launch.

const MAKERS = {
  novo: { key: 'novo', name: 'Novo Nordisk', short: 'Novo' },
  lilly: { key: 'lilly', name: 'Eli Lilly', short: 'Lilly' },
  glpusa: { key: 'glpusa', name: 'GLPUSA compounded', short: 'GLPUSA' },
};

const COMPOUNDS = {
  semaglutide: { key: 'semaglutide', name: 'Semaglutide', ink: '#6f5bd0', soft: '#eee9fb', tint: '#c4b2f0', mechanism: 'GLP-1 receptor agonist', blurb: 'The molecule in Wegovy® and Ozempic®. Reduces appetite, slows digestion and helps most people eat less without thinking about it.' },
  tirzepatide: { key: 'tirzepatide', name: 'Tirzepatide', ink: '#2f6fc4', soft: '#e6f0fb', tint: '#9cc3ee', mechanism: 'Dual GIP / GLP-1 receptor agonist', blurb: 'The molecule in Zepbound® and Mounjaro®. Acts on two receptors; in head-to-head trials it produced more weight loss on average than semaglutide.' },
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
    oneLiner: 'Brand Zepbound® or GLPUSA compounded vials. The lowest-cost way to take a GLP-1.',
    bestIf: 'you want the lowest price and a 40-second weekly injection does not bother you.',
    considerIf: 'drawing up a dose sounds like a hassle. The pens do it for you.',
  },
  pen: {
    key: 'pen', name: 'Pens', singular: 'Pen', path: '/weight-loss-pens',
    routine: 'Dial or click, once a week', needle: 'Pre-filled pen, tiny needle', storage: 'Refrigerate',
    tagline: 'Weekly. Pre-filled by the manufacturer.',
    oneLiner: 'The pens you have heard of. Pre-filled, pre-measured, once a week.',
    bestIf: 'you want the easiest weekly routine and the exact product your doctor would name.',
    considerIf: 'price matters most. A vial is the same molecule for less.',
  },
};

// Monthly only. Cancel from your account before the next fulfillment date.
const PLANS = [{ key: 'monthly', name: 'Monthly', months: 1, note: 'Billed monthly, cancel any time' }];

const PRODUCTS = [
  // ------------------------------------------------------------------ TABLETS
  {
    sku: 'wegovy-pill', brand: 'Wegovy®', name: 'Wegovy® Pill', maker: 'novo', compound: 'semaglutide', form: 'tablet',
    subtitle: 'The semaglutide pill.', indication: 'weight', badge: 'Most popular',
    image: { src: '/products/v2/wegovy-pill.webp', alt: 'Wegovy semaglutide tablets', fit: 'square' },
    strengths: [
      { label: '1.5 mg', detail: 'daily · starter', price: 149 },
      { label: '4 mg', detail: 'daily', price: 149 },
      { label: '9 mg', detail: 'daily', price: 299 },
      { label: '25 mg', detail: 'daily · full dose', price: 299 },
    ],
    unit: '30 tablets per month',
    bullets: ['FDA-approved semaglutide in a once-daily tablet', 'Take on waking with a sip of water, 30 minutes before food', 'No refrigeration; ships in the manufacturer-sealed bottle', 'Your provider steps you up only when your stomach is ready'],
    inBox: ['Manufacturer-sealed 30-tablet bottle', 'Medication guide and dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free shipping, unmarked box'],
    howTo: [['Wake up', 'Take one tablet with a small sip of water (no more than 4 oz), before anything else.'], ['Wait 30 minutes', 'No food, no other drinks, no other medication for half an hour.'], ['Carry on', 'Eat breakfast when you are ready. Same time every morning.']],
    goodFit: ['You would rather not inject anything', 'You travel and do not want a cooler', 'You can keep a fixed morning routine'],
    otherForm: ['You forget morning rules (the pen is weekly)', 'You want the most predictable absorption'],
    faq: [
      ['Is this the same semaglutide as the Wegovy® pen?', 'Yes. Same molecule, made by Novo Nordisk, in a tablet with the SNAC absorption enhancer. The pill is taken daily; the pen is weekly.'],
      ['What if I miss a dose?', 'Take it the next morning as usual. Do not double up. If you miss several days, message your care team before restarting.'],
      ['Can I switch to the pen later?', 'Yes, at any refill. Your provider updates the prescription.'],
    ],
  },
  {
    sku: 'foundayo', brand: 'Foundayo™', name: 'Foundayo™ Tablets', maker: 'lilly', compound: 'orforglipron', form: 'tablet',
    subtitle: 'No food or water rules.', indication: 'weight', badge: 'New',
    image: { src: '/products/v2/foundayo.webp', alt: 'Foundayo orforglipron tablet', fit: 'square' },
    strengths: [
      { label: '0.8 mg', detail: 'daily · starter', price: 149 },
      { label: '2.5 mg', detail: 'daily', price: 149 },
      { label: '5.5 mg', detail: 'daily', price: 299 },
      { label: '9 mg', detail: 'daily', price: 299 },
      { label: '14.5 mg', detail: 'daily', price: 349 },
      { label: '17.2 mg', detail: 'daily · full dose', price: 349 },
    ],
    unit: '30 tablets per month',
    bullets: ['Lilly’s FDA-approved small-molecule GLP-1 pill', 'The only GLP-1 pill with no rules around food, water or timing', 'No refrigeration; ships in the manufacturer-sealed pack', 'Provider-paced titration, dose changes included'],
    inBox: ['Manufacturer-sealed 30-tablet pack', 'Medication guide and dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free shipping, unmarked box'],
    howTo: [['Any time of day', 'One tablet, with or without food. No waiting rules.'], ['Same time daily', 'Pick a time you will remember.'], ['Step up on schedule', 'Your provider raises the dose roughly every four weeks if side effects are manageable.']],
    goodFit: ['You want a pill without the morning fasting rule', 'You travel often', 'You want Lilly’s newest molecule'],
    otherForm: ['You want the most weight loss on average (Zepbound®)', 'You want the lowest price (Wegovy® pill starter doses)'],
    faq: [
      ['How is Foundayo™ different from the Wegovy® pill?', 'Foundayo™ (orforglipron) is a small-molecule GLP-1 that absorbs without food or water timing rules. The Wegovy® pill is peptide semaglutide and must be taken on an empty stomach with a small sip of water.'],
      ['Is it tirzepatide?', 'No. Foundayo™ is orforglipron, a GLP-1 receptor agonist only. Zepbound® and Mounjaro® are tirzepatide.'],
      ['Can I switch to a pen later?', 'Yes, at any refill. Your provider updates the prescription.'],
    ],
  },
  {
    sku: 'ozempic-pill', brand: 'Ozempic®', name: 'Ozempic® Pill', maker: 'novo', compound: 'semaglutide', form: 'tablet',
    subtitle: 'Semaglutide for type 2 diabetes.', indication: 't2d',
    image: { src: '/products/v2/ozempic-pill.webp', alt: 'Ozempic semaglutide pill bottle', fit: 'square' },
    strengths: [
      { label: '1.5 mg', detail: 'daily · starter', price: 349 },
      { label: '4 mg', detail: 'daily', price: 349 },
      { label: '9 mg', detail: 'daily', price: 349 },
    ],
    unit: '30 tablets per month',
    bullets: ['FDA-approved for type 2 diabetes', 'Once-daily semaglutide tablet from Novo Nordisk', 'Prescribed for weight management only when a provider decides it is clinically appropriate', 'No refrigeration'],
    inBox: ['Manufacturer-sealed 30-tablet bottle', 'Medication guide', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free shipping, unmarked box'],
    howTo: [['Wake up', 'One tablet with a small sip of water, before anything else.'], ['Wait 30 minutes', 'No food, drinks or other medication for half an hour.'], ['Carry on', 'Same time every morning.']],
    goodFit: ['You have type 2 diabetes and want a daily semaglutide pill', 'Your provider recommends Ozempic® specifically'],
    otherForm: ['You do not have type 2 diabetes (the Wegovy® pill is the weight-management product)'],
    faq: [
      ['Is Ozempic® approved for weight loss?', 'No. Ozempic® is FDA-approved for type 2 diabetes. A licensed provider may prescribe it for weight management only where clinically appropriate.'],
      ['Wegovy® pill or Ozempic® pill?', 'Same molecule. Wegovy® is the weight-management product with higher dose options; Ozempic® is the diabetes product. Your provider decides which fits your history.'],
    ],
  },
  // ------------------------------------------------------------------ VIALS
  {
    sku: 'glpusa-semaglutide-tablets', brand: 'GLPUSA', name: 'Compounded Semaglutide Tablets', maker: 'glpusa', compound: 'semaglutide', form: 'tablet', compounded: true,
    subtitle: 'The daily dissolving tablet.', indication: 'weight', badge: 'New',
    image: { src: '/products/v2/glpusa-semaglutide-tablets.webp', alt: 'GLPUSA compounded semaglutide rapid-dissolve tablet', fit: 'square' },
    strengths: [
      { label: '4 mg', detail: 'daily · starter', price: 99 },
      { label: '6 mg', detail: 'daily', price: 99 },
      { label: '12 mg', detail: 'daily', price: 119 },
      { label: '24 mg', detail: 'daily · full dose', price: 149 },
    ],
    unit: '28 rapid-dissolve tablets per month',
    bullets: ['Semaglutide with 10 mg pyridoxine (vitamin B6) in a rapid-dissolve tablet', 'Dissolves in the mouth once a day; no injection, no refrigeration', 'Compounded by a licensed US pharmacy on your prescription', 'Your provider steps the dose up only when your stomach is ready'],
    inBox: ['28 rapid-dissolve tablets, pharmacy-labeled', 'Printed dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free shipping, unmarked box'],
    howTo: [['Place', 'One tablet under the tongue, once a day, at the same time each day.'], ['Let it dissolve', 'Do not chew or swallow it whole. Hold it until it has dissolved.'], ['Step up on schedule', 'Your provider raises the dose roughly every four weeks if side effects are manageable.']],
    goodFit: ['You would rather not inject anything', 'You want the lowest monthly price for a daily tablet', 'You travel and do not want a cooler'],
    otherForm: ['You want the FDA-approved brand product (the Wegovy® pill)', 'You would rather dose once a week (the vial)'],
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
    otherForm: ['You want the FDA-approved brand product (Zepbound®)', 'You would rather dose once a week (the vial)'],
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
    otherForm: ['You want the FDA-approved brand product (the Wegovy® pen)', 'You never want a needle (the pills)'],
    faq: [
      ['Is this the same as Wegovy®?', 'Same active molecule, different product. It is compounded by a licensed US pharmacy, not made by Novo Nordisk, and compounded medications are not FDA-approved. That is why it costs what it does. The Wegovy® pen and pill are the FDA-approved products.'],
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
    otherForm: ['You want the FDA-approved brand product (Zepbound® vial or KwikPen®)', 'You never want a needle (the pills)'],
    faq: [
      ['Is this the same as Zepbound®?', 'Same active molecule, different product. It is compounded by a licensed US pharmacy, not made by Eli Lilly, and compounded medications are not FDA-approved. The Zepbound® vial and KwikPen® are the FDA-approved products.'],
      ['How many doses are in a vial?', 'Each shipment covers four weekly doses at your prescribed strength.'],
      ['Does it need to stay cold?', 'Yes. It ships cold-packed; keep it in the fridge.'],
    ],
  },
  {
    sku: 'zepbound-vial', brand: 'Zepbound®', name: 'Zepbound® Vial', maker: 'lilly', compound: 'tirzepatide', form: 'vial',
    subtitle: 'Tirzepatide at the lowest price.', indication: 'weight', badge: 'Best value',
    image: { src: '/products/v2/zepbound-vial.webp', alt: 'Zepbound tirzepatide single-dose vial', fit: 'square' },
    strengths: [
      { label: '2.5 mg', detail: 'weekly · starter', price: 299 },
      { label: '5 mg', detail: 'weekly', price: 449 },
      { label: '7.5 mg', detail: 'weekly', price: 499 },
      { label: '10 mg', detail: 'weekly', price: 499 },
      { label: '12.5 mg', detail: 'weekly', price: 499 },
      { label: '15 mg', detail: 'weekly · full dose', price: 499 },
    ],
    unit: '4 single-dose vials per month',
    bullets: ['FDA-approved tirzepatide, manufacturer-filled single-dose vials', 'One 40-second injection a week with a thin insulin syringe', 'Syringes, swabs, sharps pouch and dosing card in every box', 'The lowest-cost way to take Zepbound®'],
    inBox: ['4 manufacturer-sealed single-dose vials', 'Insulin syringes and alcohol swabs', 'Sharps pouch', 'Medication guide and injection card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [['Draw up', 'Wipe the stopper, draw the full vial into the syringe. One vial is one dose.'], ['Pinch and inject', 'Belly or thigh, a pinch of skin, needle straight in. Press the plunger slowly.'], ['Hold, then done', 'Count to five, withdraw, swab. Syringe into the sharps pouch. Same day next week.']],
    goodFit: ['You want tirzepatide at the lowest price', 'A weekly task suits you better than a daily rule', 'You are fine handling a small syringe'],
    otherForm: ['Drawing up a dose sounds stressful (the KwikPen does it for you)', 'You never want a needle (the tablets)'],
    faq: [
      ['Is the vial the same medication as the Zepbound® pen?', 'Yes. Same tirzepatide, made by Eli Lilly, in a single-dose vial instead of a pre-filled pen. You draw it up with an insulin syringe.'],
      ['I have never injected anything. Is that a problem?', 'Most people are fine after the first one. The needle is the thin insulin type, the kit has a printed guide, and your care team walks you through it over message.'],
      ['Does it need to stay cold?', 'Yes. Vials ship cold-packed; keep them in the fridge. They can sit at room temperature for the few minutes it takes to inject.'],
    ],
  },
  // ------------------------------------------------------------------ PENS
  {
    sku: 'wegovy-pen', brand: 'Wegovy®', name: 'Wegovy® Pen', maker: 'novo', compound: 'semaglutide', form: 'pen',
    subtitle: 'The weekly semaglutide pen.', indication: 'weight', badge: 'High dose available',
    image: { src: '/products/v2/wegovy-pen.webp', alt: 'Wegovy FlexTouch pen', fit: 'square' },
    strengths: [
      { label: '0.25 mg', detail: 'weekly · starter', price: 199 },
      { label: '0.5 mg', detail: 'weekly', price: 199 },
      { label: '1 mg', detail: 'weekly', price: 349 },
      { label: '1.7 mg', detail: 'weekly', price: 349 },
      { label: '2.4 mg', detail: 'weekly · full dose', price: 349 },
      { label: '7.2 mg', detail: 'weekly · Wegovy® HD', price: 349 },
    ],
    unit: '4 single-dose pens per month',
    bullets: ['FDA-approved semaglutide in a pre-filled, single-dose pen', 'Click, hold, done: no dialing, no drawing up', 'The only weight-loss medicine approved to reduce major heart-event risk', 'Wegovy® HD (7.2 mg) available for those who need it'],
    inBox: ['4 manufacturer-sealed single-dose pens (needles built in)', 'Alcohol swabs and sharps pouch', 'Medication guide and dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [['Uncap', 'Pull off the cap. The needle is built in and hidden.'], ['Press', 'Belly, thigh or upper arm. Press the pen flat against your skin and hold.'], ['Hold until the clicks stop', 'About 10 seconds, then lift. Dispose of the pen in the sharps pouch.']],
    goodFit: ['You want the exact product your doctor would name', 'You want the simplest weekly routine', 'You want the cardiovascular indication'],
    otherForm: ['Price matters most (the Wegovy® pill starter doses cost less)', 'You never want a needle'],
    faq: [
      ['Is this real Wegovy®?', 'Yes. Manufacturer-sealed Wegovy® FlexTouch® pens from Novo Nordisk, dispensed by a licensed US pharmacy on your prescription.'],
      ['What is Wegovy® HD?', 'A 7.2 mg weekly dose for people who may need more than 2.4 mg. Your provider decides if and when.'],
      ['Does it need to stay cold?', 'Refrigerate before first use. A pen can be kept at room temperature for up to 28 days if needed.'],
    ],
  },
  {
    sku: 'zepbound-kwikpen', brand: 'Zepbound®', name: 'Zepbound® KwikPen®', maker: 'lilly', compound: 'tirzepatide', form: 'pen',
    subtitle: 'Four weekly doses in one pen.', indication: 'weight',
    image: { src: '/products/v2/zepbound-kwikpen.webp', alt: 'Zepbound KwikPen', fit: 'square' },
    strengths: [
      { label: '2.5 mg', detail: 'weekly · starter', price: 299 },
      { label: '5 mg', detail: 'weekly', price: 449 },
      { label: '7.5 mg', detail: 'weekly', price: 499 },
      { label: '10 mg', detail: 'weekly', price: 499 },
      { label: '12.5 mg', detail: 'weekly', price: 499 },
      { label: '15 mg', detail: 'weekly · full dose', price: 499 },
    ],
    unit: 'One 4-dose KwikPen® per month',
    bullets: ['FDA-approved tirzepatide in a multi-dose pen', 'Dial the dose, press, hold: four weekly doses per pen', 'Pen needles, swabs and dosing card included', 'Same price as the vial at most strengths, with no drawing up'],
    inBox: ['One manufacturer-sealed 4-dose KwikPen®', 'Pen needles and alcohol swabs', 'Sharps pouch', 'Medication guide and dosing card', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [['Attach a needle', 'Twist on a fresh pen needle, pull off both caps, prime with 2 units.'], ['Dial your dose', 'Turn the dial until the window shows your prescribed dose.'], ['Press and hold', 'Belly or thigh, press the button, hold ten seconds. Done for the week.']],
    goodFit: ['You want tirzepatide without handling syringes', 'You want the most weight loss on average in brand trials', 'You travel: one pen covers the month'],
    otherForm: ['You want the lowest price (the vial)', 'You never want a needle (the tablets)'],
    faq: [
      ['KwikPen® or the single-dose Zepbound® pen?', 'The KwikPen® holds four weekly doses and you dial each one. The single-dose autoinjector pen is one click per pen and is mostly dispensed through insurance. Ask your care team which your plan covers.'],
      ['Does it need to stay cold?', 'Refrigerate. After first use it can stay at room temperature for up to 21 days.'],
    ],
  },
  {
    sku: 'ozempic-pen', brand: 'Ozempic®', name: 'Ozempic® Pen', maker: 'novo', compound: 'semaglutide', form: 'pen',
    subtitle: 'Semaglutide for type 2 diabetes.', indication: 't2d',
    image: { src: '/products/v2/ozempic-pen.webp', alt: 'Ozempic pen', fit: 'square' },
    strengths: [
      { label: '0.25 mg', detail: 'weekly · starter', price: 349 },
      { label: '0.5 mg', detail: 'weekly', price: 349 },
      { label: '1 mg', detail: 'weekly', price: 349 },
      { label: '2 mg', detail: 'weekly · full dose', price: 349 },
    ],
    unit: 'One multi-dose pen per month',
    bullets: ['FDA-approved for type 2 diabetes', 'Once-weekly semaglutide pen from Novo Nordisk', 'Prescribed for weight management only when a provider decides it is clinically appropriate', 'Pen needles and swabs included'],
    inBox: ['One manufacturer-sealed multi-dose pen', 'Pen needles and alcohol swabs', 'Sharps pouch', 'Medication guide', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [['Attach a needle', 'Twist on a fresh pen needle and check the flow.'], ['Dial your dose', 'Turn the dose selector until the counter shows your dose.'], ['Press and hold', 'Belly, thigh or upper arm. Hold until the counter returns to 0, then count to six.']],
    goodFit: ['You have type 2 diabetes and your provider recommends Ozempic®', 'Your insurance covers Ozempic® but not Wegovy®'],
    otherForm: ['You do not have type 2 diabetes (Wegovy® is the weight-management product)'],
    faq: [
      ['Is Ozempic® approved for weight loss?', 'No. Ozempic® is FDA-approved for type 2 diabetes. A licensed provider may prescribe it for weight management only where clinically appropriate.'],
      ['Wegovy® pen or Ozempic® pen?', 'Same molecule, different doses and indications. Wegovy® goes up to 2.4 mg (7.2 mg HD) for weight management; Ozempic® tops out at 2 mg for diabetes.'],
    ],
  },
  {
    sku: 'mounjaro-pen', brand: 'Mounjaro®', name: 'Mounjaro® Pen', maker: 'lilly', compound: 'tirzepatide', form: 'pen',
    subtitle: 'Tirzepatide for type 2 diabetes.', indication: 't2d',
    image: { src: '/products/v2/mounjaro-pen.webp', alt: 'Mounjaro pen', fit: 'square' },
    strengths: [
      { label: '2.5 mg', detail: 'weekly · starter', price: 1049 },
      { label: '5 mg', detail: 'weekly', price: 1049 },
      { label: '7.5 mg', detail: 'weekly', price: 1049 },
      { label: '10 mg', detail: 'weekly', price: 1049 },
      { label: '12.5 mg', detail: 'weekly', price: 1049 },
      { label: '15 mg', detail: 'weekly · full dose', price: 1049 },
    ],
    unit: '4 single-dose pens per month',
    bullets: ['FDA-approved for type 2 diabetes', 'Once-weekly tirzepatide autoinjector from Eli Lilly', 'Prescribed for weight management only when a provider decides it is clinically appropriate', 'Cash price shown; often far lower with insurance'],
    inBox: ['4 manufacturer-sealed single-dose pens', 'Alcohol swabs and sharps pouch', 'Medication guide', 'Provider review and prescription', 'Unlimited messaging with your care team', 'Free cold-packed shipping'],
    howTo: [['Uncap and unlock', 'Pull off the gray base cap, place the pen flat on your skin, turn the lock ring.'], ['Press', 'Press and hold the purple button. You will hear a click.'], ['Hold for two clicks', 'Keep holding until the second click, up to 10 seconds. Dispose of the pen in the sharps pouch.']],
    goodFit: ['You have type 2 diabetes and your provider recommends tirzepatide', 'Your insurance covers Mounjaro® but not Zepbound®'],
    otherForm: ['You do not have type 2 diabetes (Zepbound® is the same molecule for weight management, at a lower cash price)'],
    faq: [
      ['Is Mounjaro® approved for weight loss?', 'No. Mounjaro® is FDA-approved for type 2 diabetes. Zepbound® is the same tirzepatide approved for weight management.'],
      ['Why does Mounjaro® cost more than Zepbound®?', 'Mounjaro® is not in Lilly’s cash-pay vial and KwikPen® program, so the cash price is the list price. With insurance it is often much lower; ask your care team.'],
    ],
  },
];

const FAQ = [
  { cat: 'Prescriptions', q: 'Do I need a prescription?', a: 'Yes. Every product on GLPUSA is prescription-only. After you complete the intake, a licensed provider in your state reviews it within 24 hours and either writes the prescription or tells you why it is not right for you. You are not charged unless you are approved.' },
  { cat: 'Prescriptions', q: 'Do I ever talk to a real person?', a: 'Yes. The review is done by a licensed provider, and you can message your care team any time. Replies typically come the same business day.' },
  { cat: 'Prescriptions', q: 'Is there a consultation or membership fee?', a: 'No consultation fee and no membership. The price next to each product is the price. The review is asynchronous: the provider reads your intake and messages you if they have questions.' },
  { cat: 'Products', q: 'Are these the real brand-name medications?', a: 'Wegovy®, Ozempic®, Zepbound®, Mounjaro® and Foundayo™ are manufacturer-sealed products from Novo Nordisk and Eli Lilly, dispensed by licensed US pharmacies on your prescription. The GLPUSA-branded semaglutide and tirzepatide vials are compounded by licensed US pharmacies: same active molecules at a lower price, but compounded medications are not FDA-approved and are not the brand products. Every product page says which it is.' },
  { cat: 'Products', q: 'What is the difference between the pill, the vial and the pens?', a: 'Same molecules, different delivery. Pills are daily and need no needle or fridge. Vials are weekly with a syringe you draw up yourself and are the lowest-cost option: Zepbound® vials are the FDA-approved brand, the GLPUSA vials are compounded. Pens are weekly and pre-filled by the manufacturer: click or dial, press, done.' },
  { cat: 'Products', q: 'Semaglutide, tirzepatide or orforglipron?', a: 'Semaglutide (Wegovy®, Ozempic®) is the original weekly GLP-1. Tirzepatide (Zepbound®, Mounjaro®) acts on two receptors and produced more weight loss on average in head-to-head trials. Orforglipron (Foundayo™) is a small-molecule GLP-1 pill with no food or water rules. Your provider recommends one based on your history, and you can switch later.' },
  { cat: 'Products', q: 'Why are Ozempic® and Mounjaro® listed if they are diabetes drugs?', a: 'They are FDA-approved for type 2 diabetes. Some patients and insurance plans need them specifically. A licensed provider may prescribe them for weight management only where clinically appropriate; most people without diabetes are prescribed Wegovy®, Zepbound® or Foundayo™ instead.' },
  { cat: 'Products', q: 'What strength will I start on?', a: 'Almost everyone starts at the lowest strength and moves up roughly every four weeks only if side effects are manageable. You can note a preference in the configurator, but your provider sets the starting strength and the pace.' },
  { cat: 'Products', q: 'Can I switch products, say from the vial to the KwikPen®?', a: 'Yes, at any refill. Tell your care team or change it in your account; your provider updates the prescription and the price changes to the new product.' },
  { cat: 'Pricing', q: 'How much does it cost, really?', a: 'The price on the page is the price for that strength, per month. It includes the provider review, dose changes, messaging, supplies and shipping. There is no consultation fee and no membership. Prices track the manufacturers’ cash-pay programs and change when they do.' },
  { cat: 'Pricing', q: 'Why does the price go up with the dose?', a: 'The manufacturers price higher strengths higher. We show every strength’s price in the configurator before you start, and your provider tells you when a step-up is coming.' },
  { cat: 'Pricing', q: 'Do you take insurance?', a: 'Not yet. GLPUSA is cash-pay, which keeps the price on the page the price you pay. Plans are FSA and HSA eligible, and we can send your prescription to a pharmacy of your choice if you would rather use insurance.' },
  { cat: 'Pricing', q: 'Are there hidden fees?', a: 'No. Shipping, provider review, dose changes and follow-up messaging are included in the monthly price.' },
  { cat: 'Shipping', q: 'How is it shipped?', a: 'Free, in a plain unmarked box, typically 3–5 business days after approval. Pens and vials ship cold-packed in an insulated mailer; refrigerate on arrival. Tablets ship at room temperature.' },
  { cat: 'Shipping', q: 'Where is GLPUSA available?', a: 'Most US states. The intake checks your state before you enter any personal details and tells you if a product is restricted where you live.' },
  { cat: 'Safety', q: 'What are the side effects?', a: 'Most common: nausea, constipation, diarrhea, reduced appetite, fatigue, and injection-site redness for injectables. These usually ease within a few weeks of each dose step. Stop and message your care team immediately for persistent vomiting, severe abdominal pain, or signs of an allergic reaction. The full Medication Guide ships with every order.' },
  { cat: 'Safety', q: 'Who should not take GLP-1 medications?', a: 'Anyone with a personal or family history of medullary thyroid carcinoma or Multiple Endocrine Neoplasia type 2; anyone with a history of pancreatitis; anyone pregnant, planning pregnancy or breastfeeding; and people with certain gallbladder, kidney or eye conditions. The intake screens for these and the provider reviews them.' },
  { cat: 'Account', q: 'Can I cancel or pause?', a: 'Yes, from your account, any time before your next fulfillment date. You keep what has already shipped for that cycle. Medication cannot be returned once shipped, but if a provider does not approve you, you are never charged.' },
];

const COMPLIANCE = 'GLPUSA arranges prescriptions from licensed US providers and dispensing of medications by licensed US pharmacies. Wegovy\u00ae, Zepbound\u00ae, Foundayo\u2122, Ozempic\u00ae and Mounjaro\u00ae are FDA-approved, manufacturer-sealed products. GLPUSA-branded semaglutide and tirzepatide vials are compounded medications prepared by licensed US pharmacies on the order of a licensed provider for an individual patient; compounded medications are not FDA-approved and have not been evaluated by the FDA for safety, effectiveness or quality, and they are not Wegovy\u00ae, Ozempic\u00ae, Zepbound\u00ae or Mounjaro\u00ae. A prescription is required and is issued only when a licensed provider determines treatment is appropriate. Wegovy®, Ozempic®, FlexTouch® and NovoCare® are registered trademarks of Novo Nordisk A/S. Zepbound®, Mounjaro® and KwikPen® are registered trademarks, and Foundayo™ is a trademark, of Eli Lilly and Company. GLPUSA is not affiliated with or endorsed by Novo Nordisk or Eli Lilly. Ozempic® and Mounjaro® are FDA-approved for type 2 diabetes and are prescribed for weight management only where a licensed provider determines it is clinically appropriate. Prices reflect manufacturer cash-pay programs and may change. Individual results vary. This site is not medical advice.';

const INTAKE_NOTE = 'Completing this intake does not guarantee a prescription. A licensed provider determines whether treatment is appropriate for you. Your information is protected under our Privacy Policy and Consumer Health Data notice.';

const SAFETY = {
  warning: 'Semaglutide and tirzepatide caused thyroid C-cell tumors in rodent studies. It is not known whether they cause thyroid C-cell tumors, including medullary thyroid carcinoma (MTC), in people. Do not use if you or a family member has had MTC or Multiple Endocrine Neoplasia syndrome type 2 (MEN 2). Always read the manufacturer’s Medication Guide that ships with your order.',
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
  tagline: 'Wegovy®, Zepbound®, Foundayo™ and more. Pill, vial or pen.',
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
