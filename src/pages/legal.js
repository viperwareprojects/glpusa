const H = require('../lib/html');
const D = require('../data/catalog');

const UPDATED = 'November 30, 2026';
const legalPage = ({ title, path, description, sections, intro }) => {
  const body = `
<section class="wrap" style="padding-top:40px;padding-bottom:8px"><p class="eyebrow">Legal · Updated ${UPDATED}</p><h1 class="h1 mt-16" style="max-width:16ch">${title}</h1>${intro ? `<p class="lead mt-16">${intro}</p>` : ''}
<div class="toc">${sections.map(([h], i) => `<a href="#s${i + 1}">${h}</a>`).join('')}</div></section>
<section class="section section--tight"><div class="wrap wrap--prose prose">${sections.map(([h, html], i) => `<h2 id="s${i + 1}">${i + 1}. ${h}</h2>${html}`).join('')}</div></section>`;
  return H.layout({ title, description, path, body });
};

function terms() {
  return legalPage({
    title: 'Terms of service',
    path: '/legal/terms',
    description: 'GLPUSA terms of service.',
    intro: 'These terms govern your use of glpusa.com and the purchase of products through it. Medical services are provided by independent licensed providers through our telehealth partner under their own terms, which you accept separately in the Telehealth consent.',
    sections: [
      ['Who we are', `<p>GLPUSA ("we", "us") operates this website and arranges the fulfillment of prescription medications by licensed US pharmacies once a licensed provider has written a prescription. We are not a pharmacy and we do not practice medicine.</p>`],
      ['Eligibility', `<p>You must be 18 or older, a resident of a state where the service is available, and able to form a binding contract. Identity and age are verified by our telehealth partner before any prescription is written.</p>`],
      ['Prescription required', `<p>All products are prescription only. Completing an intake, adding a product to a cart or selecting a plan does not create an order. An order exists only when a licensed provider has determined treatment is appropriate and written a prescription, and you have confirmed payment.</p>`],
      ['Medications', `<p>Products sold through GLPUSA are FDA-approved, manufacturer-sealed medications dispensed by licensed US pharmacies. ${D.COMPLIANCE}</p>`],
      ['Pricing and billing', `<p>Prices are stated per month for the strength prescribed and billed monthly in advance. Payment is collected only after approval. Plans renew automatically each month unless you pause or cancel from your account before the next fulfillment date. Prices follow the manufacturers' cash-pay programs and may change for future months with notice by email.</p>`],
      ['Cancellation, pauses and refunds', `<p>You may pause or cancel at any time from your account. Cancellation takes effect at the end of the current month; medication already shipped for that month is yours to keep and cannot be returned. If a provider does not approve treatment, no payment is taken. See the <a href="/legal/shipping-returns">Shipping and returns</a> policy.</p>`],
      ['Your responsibilities', `<p>Provide accurate, complete and current health information. Follow your provider's instructions and the dosing card. Store medication as directed. Report side effects to your care team promptly. Do not share medication with anyone else.</p>`],
      ['No medical advice on this site', `<p>Content on this site is general information and is not medical advice. Only your provider can give you medical advice. In an emergency, call 911.</p>`],
      ['Intellectual property', `<p>The site, its text, product renders and design are owned by GLPUSA. Brand names of third-party products appear for comparison only and are trademarks of their respective owners.</p>`],
      ['Limitation of liability', `<p>To the fullest extent permitted by law, GLPUSA is not liable for indirect, incidental or consequential damages arising from use of the site or products. Nothing in these terms limits liability that cannot be limited by law.</p>`],
      ['Disputes', `<p>These terms are governed by the laws of the State of Delaware. Disputes will be resolved by binding individual arbitration, except that either party may bring claims in small-claims court. You may opt out of arbitration by emailing ${D.SITE.email} within 30 days of first accepting these terms.</p>`],
      ['Changes and contact', `<p>We may update these terms; the date at the top changes when we do. Questions: ${D.SITE.email}.</p>`],
    ],
  });
}

function privacy() {
  return legalPage({
    title: 'Privacy policy',
    path: '/legal/privacy',
    description: 'GLPUSA privacy policy, including the consumer health data notice.',
    intro: 'This policy explains what we collect, why, and what you can do about it. Health information you provide in the intake is handled by our HIPAA-covered telehealth and pharmacy partners under their notices of privacy practices.',
    sections: [
      ['What we collect', `<p><strong>On this site:</strong> the product, strength and plan you select (kept in your browser only, never sent to us until you submit an intake), your contact details if you submit a form, and basic technical data from your browser.</p><p><strong>In the intake:</strong> the health, identity and contact information you provide. This is transmitted directly to our telehealth partner and is not stored in your browser.</p>`],
      ['How we use it', `<p>To arrange provider review and fulfillment, to respond to you, to run and secure the site, and, only with your consent, to send occasional email updates. We do not sell personal information.</p>`],
      ['Consumer health data notice', `<p id="health-data">For residents of Washington, Nevada, Connecticut and other states with consumer health data laws: health data is collected only when you submit an intake and only for the purpose of providing care and fulfilling prescriptions. It is shared with our licensed telehealth and pharmacy partners. It is not sold and is not used for advertising. You may request access to or deletion of your consumer health data by emailing ${D.SITE.email}; we will respond within 45 days. You may appeal a decision by replying to our response.</p>`],
      ['Cookies and analytics', `<p>The site runs without third-party trackers. If we add analytics in future they will be loaded only after consent and never on intake pages. Your browser's local storage holds your cart and display preferences; clear it from your browser settings.</p>`],
      ['Sharing', `<p>With our telehealth partner (provider review), pharmacy partners (compounding and shipping), payment processor (after approval), and shipping carriers. Each is bound by contract to use the data only to provide the service.</p>`],
      ['Your choices', `<p id="choices">Access, correct or delete your information, or opt out of marketing email, by emailing ${D.SITE.email}. Residents of California and other states with privacy laws have additional rights described in those laws; we honor them regardless of residency where we can.</p>`],
      ['Security', `<p>The site is served over HTTPS with a strict content security policy. Health information is handled only by HIPAA-covered partners.</p>`],
      ['Children', `<p>The service is for adults 18 and older. We do not knowingly collect information from minors.</p>`],
      ['Changes and contact', `<p>We may update this policy; the date at the top changes when we do. Questions: ${D.SITE.email}.</p>`],
    ],
  });
}

function telehealthConsent() {
  return legalPage({
    title: 'Telehealth informed consent',
    path: '/legal/telehealth-consent',
    description: 'Informed consent for asynchronous telehealth services arranged through GLPUSA.',
    intro: 'By submitting an intake you agree to receive care through asynchronous telehealth from a licensed provider in your state. Please read this before you continue.',
    sections: [
      ['What telehealth is', `<p>Your provider reviews the information you submit and communicates with you by secure message, and sometimes by phone or video, instead of an in-person visit. The provider is licensed in the state you list as your residence.</p>`],
      ['Benefits and risks', `<p>Benefits include convenience and faster access to care. Risks include the possibility that information you provide is incomplete, that a physical examination is not performed, that technical problems delay communication, and that treatment is determined to be inappropriate. In-person care remains available to you at any time.</p>`],
      ['Your rights', `<p>You may withhold or withdraw consent at any time without affecting your right to future care. You may ask questions about your treatment. You will be told if treatment is not appropriate and why.</p>`],
      ['Accuracy', `<p>You agree that the information you provide is accurate and complete and that you will update your provider if it changes.</p>`],
      ['Emergencies', `<p>Telehealth is not for emergencies. If you experience a medical emergency, call 911.</p>`],
      ['Privacy', `<p>Your health information is protected under the privacy practices of the telehealth and pharmacy partners and under our <a href="/legal/privacy">Privacy policy</a>.</p>`],
      ['Prescriptions', `<p>Prescriptions are issued only when a licensed provider determines treatment is appropriate. Completing an intake does not guarantee a prescription.</p>`],
    ],
  });
}

function shippingReturns() {
  return legalPage({
    title: 'Shipping, refunds and cancellation',
    path: '/legal/shipping-returns',
    description: 'GLPUSA shipping, refund and cancellation policy.',
    sections: [
      ['Shipping', `<p>Free on every plan, in a plain unmarked box. Vials and pens ship cold-packed in an insulated mailer; refrigerate on arrival. Tablets ship at room temperature. Orders typically arrive 3–5 business days after approval and payment. We ship to residential and business addresses in the states where the service is available; no PO boxes for cold-chain items.</p>`],
      ['Not charged until approved', `<p>No payment is taken until a licensed provider has written your prescription. If treatment is not appropriate, you pay nothing.</p>`],
      ['Returns', `<p>Prescription medication cannot be returned or resold once it leaves the pharmacy. If your order arrives damaged, warm when it should be cold, or incorrect, message your care team within 48 hours of delivery with photos and we will replace it at no cost.</p>`],
      ['Cancellation and pauses', `<p>Pause, skip or cancel from your account before your next fulfillment date. Cancellation takes effect at the end of the current plan period. Medication already shipped for that period is yours to keep.</p>`],
      ['Refunds', `<p>Refunds are issued for orders that cannot be fulfilled by the pharmacy, for confirmed shipping damage where replacement is not possible, and where required by law. Refunds go to the original payment method within 5–10 business days.</p>`],
    ],
  });
}

function accessibility() {
  return legalPage({
    title: 'Accessibility statement',
    path: '/legal/accessibility',
    description: 'GLPUSA accessibility statement.',
    sections: [
      ['Our commitment', `<p>We want everyone to be able to use this site. It is built to WCAG 2.2 AA guidelines: semantic HTML, keyboard-operable controls, visible focus, sufficient contrast, descriptive alt text on product renders, and support for reduced-motion preferences.</p>`],
      ['Known limitations', `<p>Interactive comparison tables scroll horizontally on small screens. If anything is hard to use, tell us.</p>`],
      ['Feedback', `<p>Email ${D.SITE.email} with the page and the problem. We aim to respond within two business days.</p>`],
    ],
  });
}

module.exports = { terms, privacy, telehealthConsent, shippingReturns, accessibility };
