/**
 * Site content for DirectPeptidesRx.
 *
 * NOTE: Prices, clinician cards and member quotes are launch placeholders.
 * Replace with real pharmacy pricing, licensed-provider bios and verified reviews before go-live.
 */

export const u = (id: string, w = 1600, extra = "") =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop${extra}`;

export type Peptide = {
  slug: string;
  name: string;
  tag: string;
  category: string; // treatment slug
  summary: string;
  bullets: string[];
  route: string;
  /** Monthly placeholder price, replace with pharmacy pricing before launch */
  price: number;
  labelColor?: string;
};

export type Treatment = {
  slug: string;
  name: string;
  short: string;
  eyebrow: string;
  headline: [string, string]; // [plain, italic accent]
  intro: string;
  priceFrom: number;
  image: string;
  imageAlt: string;
  tone: "sky" | "sand" | "mist" | "mint";
  goals: string[];
  highlights: { stat: string; label: string; note?: string }[];
  peptides: string[]; // peptide slugs
  faqs: { q: string; a: string }[];
};

export const peptides: Peptide[] = [
  {
    slug: "semaglutide",
    name: "Semaglutide",
    price: 199,
    tag: "GLP-1",
    category: "weight-loss",
    summary: "Once-weekly GLP-1 receptor agonist that reduces appetite and improves metabolic signaling.",
    bullets: ["Weekly subcutaneous injection", "Titrated by your physician", "Compounded with B12 where appropriate"],
    route: "Weekly injection",
    labelColor: "#007EFF",
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    price: 299,
    tag: "GLP-1 + GIP",
    category: "weight-loss",
    summary: "Dual-agonist that targets both GLP-1 and GIP receptors for stronger appetite and glucose control.",
    bullets: ["Weekly subcutaneous injection", "Dual-receptor mechanism", "Physician-managed dose escalation"],
    route: "Weekly injection",
    labelColor: "#0A3D8F",
  },
  {
    slug: "semaglutide-tablets",
    name: "Semaglutide Tablets",
    price: 149,
    tag: "Oral GLP-1",
    category: "weight-loss",
    summary: "Compounded semaglutide in a once-daily tablet for patients who would rather skip the needle.",
    bullets: ["Once-daily oral tablet", "No injections", "Physician-managed titration"],
    route: "Daily tablet",
    labelColor: "#1E6FE0",
  },
  {
    slug: "tirzepatide-tablets",
    name: "Tirzepatide Tablets",
    price: 148,
    tag: "Oral GLP-1 + GIP",
    category: "weight-loss",
    summary: "Compounded tirzepatide in a once-daily tablet, the dual-agonist approach without weekly injections.",
    bullets: ["Once-daily oral tablet", "Dual-receptor mechanism", "Physician-managed dose escalation"],
    route: "Daily tablet",
    labelColor: "#0A3D8F",
  },
  {
    slug: "bpc-157",
    name: "BPC-157",
    price: 149,
    tag: "Recovery",
    category: "recovery",
    summary: "Body-protective compound studied for tissue repair, gut health and tendon and ligament recovery.",
    bullets: ["Daily subcutaneous or oral", "Often paired with TB-500", "Short, targeted cycles"],
    route: "Daily injection or capsule",
    labelColor: "#1C6AE0",
  },
  {
    slug: "tb-500",
    name: "TB-500",
    price: 159,
    tag: "Recovery",
    category: "recovery",
    summary: "Thymosin beta-4 fragment associated with cellular migration, flexibility and injury recovery.",
    bullets: ["2x weekly injection", "Systemic recovery support", "Pairs with BPC-157"],
    route: "Twice-weekly injection",
    labelColor: "#2F7DE1",
  },
  {
    slug: "kpv",
    name: "KPV",
    price: 139,
    tag: "Gut & inflammation",
    category: "recovery",
    summary: "Anti-inflammatory tripeptide studied for gut health, skin and inflammatory recovery.",
    bullets: ["Daily oral or injection", "Gut and skin focus", "Pairs with BPC-157"],
    route: "Daily capsule or injection",
  },
  {
    slug: "sermorelin",
    name: "Sermorelin",
    price: 249,
    tag: "GH secretagogue",
    category: "growth-hormone",
    summary: "Growth hormone releasing hormone analog that supports your body's own natural GH pulses.",
    bullets: ["Nightly subcutaneous injection", "Supports sleep and recovery", "Physician-monitored"],
    route: "Nightly injection",
    labelColor: "#0062CC",
  },
  {
    slug: "cjc-1295-ipamorelin",
    name: "CJC-1295 / Ipamorelin",
    price: 279,
    tag: "GH secretagogue",
    category: "growth-hormone",
    summary: "A synergistic pair that amplifies natural growth hormone release with a clean, selective profile.",
    bullets: ["Nightly subcutaneous injection", "Lean mass and recovery focus", "Minimal cortisol impact"],
    route: "Nightly injection",
    labelColor: "#3B82F6",
  },
  {
    slug: "tesamorelin",
    name: "Tesamorelin",
    price: 329,
    tag: "GH secretagogue",
    category: "growth-hormone",
    summary: "Stabilized GHRH analog studied for visceral fat reduction and body composition.",
    bullets: ["Daily subcutaneous injection", "Visceral fat focus", "Lab-monitored protocol"],
    route: "Daily injection",
    labelColor: "#1E40AF",
  },
  {
    slug: "nad-plus",
    name: "NAD+",
    price: 179,
    tag: "Longevity",
    category: "longevity",
    summary: "The coenzyme at the center of cellular energy, DNA repair and healthy aging.",
    bullets: ["Subcutaneous injection", "Energy and clarity support", "Flexible dosing schedule"],
    route: "Injection, 2 to 3x weekly",
    labelColor: "#0EA5E9",
  },
  {
    slug: "mots-c",
    name: "MOTS-c",
    price: 199,
    tag: "Longevity",
    category: "longevity",
    summary: "Mitochondrial-derived peptide studied for metabolic flexibility and exercise capacity.",
    bullets: ["Weekly injection", "Metabolic and mitochondrial focus", "Pairs with NAD+"],
    route: "Weekly injection",
    labelColor: "#0369A1",
  },
  {
    slug: "ss-31",
    name: "SS-31",
    price: 229,
    tag: "Longevity",
    category: "longevity",
    summary: "Mitochondria-targeted peptide (elamipretide) studied for cellular energy, endurance and healthy aging.",
    bullets: ["Daily subcutaneous injection", "Mitochondrial membrane support", "Pairs with NAD+ and MOTS-c"],
    route: "Daily injection",
  },
  {
    slug: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    price: 249,
    tag: "Longevity",
    category: "longevity",
    summary: "Immune-modulating peptide studied for immune resilience and healthy aging.",
    bullets: ["2x weekly injection", "Immune support focus", "Physician-monitored cycles"],
    route: "Twice-weekly injection",
  },
  {
    slug: "pt-141",
    name: "PT-141",
    price: 99,
    tag: "Sexual health",
    category: "sexual-health",
    summary: "Bremelanotide works on the brain's melanocortin pathways to support desire and arousal.",
    bullets: ["As-needed injection or nasal", "For men and women", "Acts centrally, not vascularly"],
    route: "As needed",
    labelColor: "#2563EB",
  },
  {
    slug: "oxytocin",
    name: "Oxytocin",
    price: 89,
    tag: "Connection",
    category: "sexual-health",
    summary: "The bonding hormone, used in low doses for intimacy, calm and social connection.",
    bullets: ["Nasal spray or troche", "Fast onset", "Pairs with PT-141"],
    route: "Nasal or troche",
    labelColor: "#1D4ED8",
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    price: 129,
    tag: "Skin & hair",
    category: "skin-hair",
    summary: "Copper peptide that supports collagen, wound healing and hair follicle health.",
    bullets: ["Injectable or topical", "Collagen and elasticity", "Hair density support"],
    route: "Injection or topical",
    labelColor: "#0891B2",
  },
  {
    slug: "glow",
    name: "GLOW Blend",
    price: 199,
    tag: "Skin & hair",
    category: "skin-hair",
    summary: "GHK-Cu, BPC-157 and TB-500 combined for skin, recovery and whole-body repair.",
    bullets: ["Daily subcutaneous injection", "Three peptides, one vial", "Aesthetic and recovery goals"],
    route: "Daily injection",
    labelColor: "#06B6D4",
  },
  {
    slug: "selank",
    name: "Selank",
    price: 119,
    tag: "Sleep & stress",
    category: "sleep-stress",
    summary: "Anxiolytic peptide studied for calm focus without sedation or dependence.",
    bullets: ["Nasal spray", "Daytime use", "Non-sedating"],
    route: "Nasal spray",
    labelColor: "#4F46E5",
  },
  {
    slug: "semax",
    name: "Semax",
    price: 129,
    tag: "Focus",
    category: "sleep-stress",
    summary: "Nootropic peptide studied for focus, memory and stress resilience, taken as a nasal spray.",
    bullets: ["Daily nasal spray", "Focus and memory support", "No needles required"],
    route: "Daily nasal spray",
  },
  {
    slug: "dsip",
    name: "DSIP",
    price: 129,
    tag: "Sleep & stress",
    category: "sleep-stress",
    summary: "Delta sleep-inducing peptide researched for deeper, more restorative sleep architecture.",
    bullets: ["Nightly injection", "Deep sleep support", "Short cycles"],
    route: "Nightly injection",
    labelColor: "#312E81",
  },
];

export const treatments: Treatment[] = [
  {
    slug: "weight-loss",
    name: "Weight loss",
    short: "GLP-1 & GIP",
    eyebrow: "Metabolic health",
    headline: ["Lose weight.", "Keep it off."],
    intro:
      "Compounded semaglutide and tirzepatide, prescribed by a licensed physician and personalized to your metabolism, your goals and your lab work.",
    priceFrom: 199,
    image: u("1571019613454-1cb2f99b2d8b"),
    imageAlt: "Woman doing core exercises outdoors",
    tone: "sand",
    goals: ["Lose belly fat", "Drop the last 10 to 20 lbs", "Quiet food noise and cravings", "Reset my metabolism"],
    highlights: [
      { stat: "14.9%", label: "average body-weight loss with semaglutide", note: "STEP 1 trial, 68 weeks" },
      { stat: "20.9%", label: "average body-weight loss with tirzepatide", note: "SURMOUNT-1 trial, 72 weeks" },
      { stat: "Weekly", label: "one small injection, no daily pills" },
    ],
    peptides: ["semaglutide", "tirzepatide", "semaglutide-tablets", "tirzepatide-tablets"],
    faqs: [
      {
        q: "Is compounded semaglutide the same as Ozempic or Wegovy?",
        a: "Compounded semaglutide contains the same active ingredient, prepared by a licensed 503A compounding pharmacy to your physician's prescription. Compounded medications are not FDA-approved, and your physician will discuss whether a compounded or brand-name option is right for you.",
      },
      {
        q: "How fast will I see results?",
        a: "Most members notice reduced appetite within the first one to two weeks. Meaningful weight change typically builds over the first three months as your physician titrates your dose.",
      },
      {
        q: "Do I need to be on it forever?",
        a: "No. Your physician builds a plan with a maintenance phase and a taper strategy, and we pair your protocol with nutrition and movement guidance so results last.",
      },
    ],
  },
  {
    slug: "recovery",
    name: "Recovery & repair",
    short: "BPC-157, TB-500",
    eyebrow: "Injury & tissue repair",
    headline: ["Recover faster.", "Train harder."],
    intro:
      "Physician-prescribed recovery peptides for tendons, ligaments, joints and gut, so you can get back to doing what you love.",
    priceFrom: 149,
    image: u("1483721310020-03333e577078"),
    imageAlt: "Athlete lacing up running shoes on a city street",
    tone: "sky",
    goals: ["Heal a nagging injury", "Reduce joint pain", "Support gut health", "Recover faster between sessions"],
    highlights: [
      { stat: "2", label: "peptides that work together: BPC-157 and TB-500" },
      { stat: "4 to 8 wk", label: "typical targeted recovery cycle" },
      { stat: "100%", label: "online. No clinic visits." },
    ],
    peptides: ["bpc-157", "tb-500", "kpv"],
    faqs: [
      {
        q: "What does a recovery protocol look like?",
        a: "Most members run a focused 4 to 8 week cycle of BPC-157, often combined with TB-500, with check-ins from your physician along the way.",
      },
      {
        q: "Are injections painful?",
        a: "Recovery peptides are given with a tiny insulin-style needle just under the skin. Most members describe it as a quick pinch.",
      },
    ],
  },
  {
    slug: "growth-hormone",
    name: "Growth hormone peptides",
    short: "Sermorelin, CJC / Ipa",
    eyebrow: "Body composition",
    headline: ["Your body's own", "growth signal."],
    intro:
      "Secretagogues like sermorelin and CJC-1295 / ipamorelin encourage your pituitary to release growth hormone naturally, supporting lean mass, sleep and recovery.",
    priceFrom: 249,
    image: u("1461896836934-ffe607ba8211"),
    imageAlt: "Sprinter in the starting blocks on a track",
    tone: "mist",
    goals: ["Build lean muscle", "Sleep deeper", "Recover faster", "Reduce body fat"],
    highlights: [
      { stat: "Nightly", label: "one small injection before bed" },
      { stat: "Pulsatile", label: "works with your natural GH rhythm, not against it" },
      { stat: "Lab-guided", label: "IGF-1 monitored by your physician" },
    ],
    peptides: ["sermorelin", "cjc-1295-ipamorelin", "tesamorelin"],
    faqs: [
      {
        q: "Is this the same as taking HGH?",
        a: "No. Secretagogues stimulate your own pituitary gland to release growth hormone in a natural, pulsatile pattern rather than replacing it with synthetic HGH.",
      },
      {
        q: "When will I notice a difference?",
        a: "Sleep quality often improves within the first few weeks. Body composition changes typically build over three to six months.",
      },
    ],
  },
  {
    slug: "longevity",
    name: "Longevity",
    short: "NAD+, MOTS-c",
    eyebrow: "Cellular health",
    headline: ["Age on", "your terms."],
    intro:
      "NAD+, MOTS-c and SS-31 support cellular energy, mitochondrial function and healthy aging, prescribed and monitored by your physician.",
    priceFrom: 179,
    image: u("1552674605-db6ffd4facb5"),
    imageAlt: "Runners silhouetted against a sunrise",
    tone: "sky",
    goals: ["More daily energy", "Sharper focus", "Better metabolic health", "Healthy aging"],
    highlights: [
      { stat: "NAD+", label: "the coenzyme behind cellular energy and DNA repair" },
      { stat: "3", label: "longevity peptides, one personalized plan" },
      { stat: "Lab-tracked", label: "optional biomarker panels to measure progress" },
    ],
    peptides: ["nad-plus", "mots-c", "ss-31", "thymosin-alpha-1"],
    faqs: [
      {
        q: "Why injectable NAD+ instead of a supplement?",
        a: "Oral NAD+ precursors have limited and variable absorption. Subcutaneous NAD+ delivers the coenzyme directly, with dosing set by your physician.",
      },
    ],
  },
  {
    slug: "sexual-health",
    name: "Sexual health",
    short: "PT-141, Oxytocin",
    eyebrow: "Desire & connection",
    headline: ["Desire,", "reignited."],
    intro:
      "PT-141 and low-dose oxytocin work on the brain's arousal and bonding pathways, for men and women, prescribed discreetly and delivered to your door.",
    priceFrom: 99,
    image: u("1506794778202-cad84cf45f1d"),
    imageAlt: "Portrait of a confident man",
    tone: "sand",
    goals: ["Increase desire", "Improve arousal", "Feel more connected", "Boost confidence"],
    highlights: [
      { stat: "Central", label: "PT-141 acts on the brain, not blood flow" },
      { stat: "As needed", label: "use it when you want it" },
      { stat: "Discreet", label: "plain packaging, private telehealth" },
    ],
    peptides: ["pt-141", "oxytocin"],
    faqs: [
      {
        q: "How is PT-141 different from Viagra or Cialis?",
        a: "PDE5 inhibitors act on blood flow. PT-141 acts on melanocortin receptors in the brain to increase desire and arousal, which makes it an option for both men and women.",
      },
    ],
  },
  {
    slug: "skin-hair",
    name: "Skin & hair",
    short: "GHK-Cu, GLOW",
    eyebrow: "Aesthetics",
    headline: ["Glow from", "the inside."],
    intro:
      "Copper peptides and the GLOW blend support collagen, elasticity and hair follicle health, with protocols designed by physicians, not influencers.",
    priceFrom: 129,
    image: u("1529626455594-4ff0802cfb7e"),
    imageAlt: "Close portrait of a woman with glowing skin",
    tone: "mist",
    goals: ["Firmer, brighter skin", "Thicker hair", "Faster healing", "Fewer fine lines"],
    highlights: [
      { stat: "GHK-Cu", label: "naturally occurring copper peptide that declines with age" },
      { stat: "3-in-1", label: "GLOW combines GHK-Cu, BPC-157 and TB-500" },
      { stat: "Topical or injectable", label: "formats to fit your routine" },
    ],
    peptides: ["ghk-cu", "glow"],
    faqs: [
      {
        q: "Can I use GHK-Cu with my current skincare?",
        a: "Yes. Your physician will review your routine and advise on any ingredients to avoid, such as strong acids applied at the same time as topical copper peptides.",
      },
    ],
  },
  {
    slug: "sleep-stress",
    name: "Sleep & stress",
    short: "Selank, DSIP",
    eyebrow: "Calm & rest",
    headline: ["Sleep deeper.", "Stress less."],
    intro:
      "Selank and DSIP support calm focus by day and deep, restorative sleep by night, without sedatives or dependence.",
    priceFrom: 119,
    image: u("1593811167562-9cef47bfc4d7"),
    imageAlt: "Person meditating with a singing bowl",
    tone: "sky",
    goals: ["Fall asleep faster", "Stay asleep longer", "Feel calmer under pressure", "Wake up restored"],
    highlights: [
      { stat: "Non-sedating", label: "calm without the hangover" },
      { stat: "Nasal", label: "Selank spray, no needles required" },
      { stat: "Deep sleep", label: "DSIP targets slow-wave sleep" },
    ],
    peptides: ["selank", "dsip", "semax"],
    faqs: [
      {
        q: "Will I feel groggy in the morning?",
        a: "DSIP and Selank are non-sedating. They support your natural sleep and stress systems rather than forcing sleep the way sedatives do.",
      },
    ],
  },
];

export const treatmentBySlug = (slug: string) => treatments.find((t) => t.slug === slug);
export const peptideBySlug = (slug: string) => peptides.find((p) => p.slug === slug);

export const trustPoints = [
  { icon: "stethoscope", label: "Licensed U.S. Physicians" },
  { icon: "truck", label: "Free, Discreet Shipping" },
  { icon: "flask", label: "Compounded in the USA" },
  { icon: "ban", label: "No Insurance Needed" },
  { icon: "chat", label: "24/7 Care Team" },
  { icon: "monitor", label: "100% Online" },
];

export const steps = [
  {
    n: "01",
    title: "Tell us your goals",
    body: "A 5-minute online intake covers your goals, history and current health. No appointments to book, no waiting rooms.",
  },
  {
    n: "02",
    title: "Meet your physician",
    body: "A licensed physician in your state reviews your intake, orders labs if needed, and designs a protocol built for you.",
  },
  {
    n: "03",
    title: "Delivered to your door",
    body: "Your prescription is compounded by a licensed U.S. pharmacy and shipped free in discreet, cold-chain packaging.",
  },
  {
    n: "04",
    title: "Adjust as you go",
    body: "Unlimited messaging with your care team, dose adjustments and follow-up labs, all from your phone.",
  },
];

export const clinicians = [
  { role: "Medical Director", creds: "Board-certified, Internal Medicine", image: u("1612349317150-e413f6a5b16d", 800) },
  { role: "Lead Physician", creds: "Board-certified, Family Medicine", image: u("1594824476967-48c8b964273f", 800) },
  { role: "Endocrinology Advisor", creds: "Board-certified, Endocrinology", image: u("1472099645785-5658abf4ff4e", 800) },
  { role: "Sports Medicine Advisor", creds: "Board-certified, Sports Medicine", image: u("1566753323558-f4e0952af115", 800) },
  { role: "Clinical Pharmacist", creds: "PharmD, Compounding specialist", image: u("1573496359142-b8d87734a5a2", 800) },
  { role: "Care Coordinator", creds: "RN, Patient experience", image: u("1580489944761-15a19d654956", 800) },
];

export const stories = [
  {
    name: "Marcus",
    detail: "Weight loss, 6 months",
    quote: "Down 38 lbs and the food noise is just gone. My doctor adjusted my dose twice through the app. Never set foot in a clinic.",
    image: u("1500648767791-00dcc994a43e", 600),
  },
  {
    name: "Jenna",
    detail: "Recovery protocol",
    quote: "I had a shoulder that wouldn't heal for a year. Eight weeks on the recovery protocol and I'm back to climbing.",
    image: u("1542596768-5d1d21f1cf98", 600),
  },
  {
    name: "David",
    detail: "Growth hormone peptides",
    quote: "Sleep was the first thing I noticed, then recovery, then the mirror. Honest, physician-led, no hype.",
    image: u("1568602471122-7832951cc4c5", 600),
  },
  {
    name: "Priya",
    detail: "Longevity, NAD+",
    quote: "The energy difference by week three was real. Everything shipped cold and on time, and the team actually answers.",
    image: u("1489424731084-a5d8b219a5bb", 600),
  },
];

export const faqs = [
  {
    q: "What is DirectPeptidesRx?",
    a: "DirectPeptidesRx is a telehealth clinic for physician-prescribed peptide therapy. Licensed U.S. physicians design personalized protocols for weight loss, recovery, growth hormone optimization, longevity, sexual health, skin and sleep, and licensed compounding pharmacies prepare and ship your prescription to your door.",
  },
  {
    q: "How does it work?",
    a: "Complete a short online intake, get reviewed by a licensed physician in your state, and, if you're a good candidate, receive your prescription compounded by a licensed U.S. 503A pharmacy. Ongoing care, dose adjustments and messaging happen 100% online.",
  },
  {
    q: "Are your physicians real and licensed?",
    a: "Yes. Every prescription is written by a physician licensed in the state where you live. Our medical team is board-certified across internal medicine, family medicine, endocrinology and sports medicine.",
  },
  {
    q: "How do you select pharmacy partners?",
    a: "We work only with U.S. licensed 503A compounding pharmacies that provide third-party testing for potency and sterility on every batch. Compounded medications are prepared to your physician's prescription and are not FDA-approved.",
  },
  {
    q: "Can I use DirectPeptidesRx without insurance?",
    a: "Yes. We don't bill insurance. Pricing is transparent and includes your physician consultation, medication, supplies, shipping and ongoing care.",
  },
  {
    q: "Is there a membership fee?",
    a: "No. You pay for your treatment plan. Physician reviews, messaging and shipping are included.",
  },
  {
    q: "Which states do you serve?",
    a: "We serve most U.S. states and are expanding. Enter your state during intake and we'll confirm availability instantly.",
  },
];

export const footerLinks = {
  Treatments: treatments.map((t) => ({ label: t.name, href: `/treatments/${t.slug}` })),
  Peptides: [
    { label: "All peptides", href: "/peptides" },
    { label: "Semaglutide", href: "/peptides#semaglutide" },
    { label: "Tirzepatide", href: "/peptides#tirzepatide" },
    { label: "BPC-157", href: "/peptides#bpc-157" },
    { label: "Sermorelin", href: "/peptides#sermorelin" },
    { label: "NAD+", href: "/peptides#nad-plus" },
  ],
  Resources: [
    { label: "How it works", href: "/how-it-works" },
    { label: "Our science", href: "/about#science" },
    { label: "FAQ", href: "/faq" },
    { label: "Lab testing", href: "/how-it-works#labs" },
    { label: "Peptides 101 guide", href: "/faq" },
  ],
  Company: [
    { label: "About us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/contact" },
    { label: "Privacy policy", href: "/legal/privacy" },
    { label: "Terms & conditions", href: "/legal/terms" },
    { label: "Telehealth consent", href: "/legal/telehealth-consent" },
  ],
};
