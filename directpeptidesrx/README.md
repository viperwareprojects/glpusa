# Direct Peptides Rx — directpeptidesrx.com

The prescription, telehealth version of directpeptides.com. Same design language
(Direct Peptides blue, Inter, pill CTAs with the round arrow badge, frosted
header, dotted-floor product cards, numbered FAQ register, navy glow scenes),
rebuilt around a compliant telehealth flow: intake → identity → provider review
→ prescription (only if appropriate) → licensed pharmacy → delivery.

Static HTML/CSS/JS. No framework. Every page is generated from one catalog file.

```
data/catalog.json      products, categories, safety information, availability list, site config
tools/build.py         generates every page from the catalog (python3 tools/build.py)
assets/css/tokens.css  Direct Peptides design tokens (colour, type, radii, spacing)
assets/css/site.css    components and page layouts
assets/js/ui.js        menu, FAQ register, catalog chips, plan picker
assets/js/intake.js    the Get Started flow (7 steps, state rules, consents, review)
assets/vials/          product renders — see "Vial renders" below
```

## Run locally

```bash
python3 tools/build.py
python3 -m http.server 8080
```

## Deploy

Create a Vercel project with **Root Directory** set to `directpeptidesrx`. `vercel.json`
in this folder serves the static output with clean URLs, a CSP and `X-Robots-Tag: noindex`.
Remove the `X-Robots-Tag` header and the `<meta name="robots">` tag (in `tools/build.py`)
at launch.

## Vial renders

Product shots load from `assets/vials/<slug>.webp`, using the **same file names as
directpeptides.com** (`wp-content/uploads/renders/<slug>.webp`, e.g. `nad-500mg.webp`,
`sermorelin-5mg.webp`, `dp1-s-5mg.webp`). The live store keeps those files behind the
researcher login, so this build ships the only publicly served Direct Peptides vial
renders — the six pre-blurred ones from the verification screen — in
`assets/vials/blurred/`, and lays a crisp Rx label over them as a stand-in.

To use the exact renders: copy the unblurred files into `assets/vials/` with the names
listed in `tools/build.py` (`image_slug` per product) and run the build. Any product
whose file exists is rendered without the stand-in label automatically. The homepage
hero uses the blurred set exactly as the Direct Peptides gate does.

## Wiring the backend

- `window.DPRX.intakeEndpoint` (set in `tools/build.py` → `SITE["intake_endpoint"]`):
  intake.js POSTs the full intake JSON there. Until it is set the flow completes in
  preview mode and stores the intake only in the visitor's browser.
- `#dp-payment-element` on the review step is the mount point for a card element
  (Stripe Elements or the processor of record). The evaluation fee is the only charge
  at intake; medication is charged only after a provider prescribes.
- `/account/` is a placeholder for the patient portal login.

## Compliance notes baked into the flow

- No prescription is promised; a licensed provider in the patient's state decides.
- 18+, US only, state exclusions and video-visit states are configured in
  `data/catalog.json` → `site`.
- No controlled substances (testosterone, HCG) are offered.
- Compounded products carry the "not FDA-approved" disclosure on cards, product pages,
  the intake and the footer; FDA-approved products are labelled as such.
- Only compounding-eligible substances are listed. Peptides FDA has excluded from 503A
  compounding (BPC-157, TB-500, CJC-1295, ipamorelin, GHK-Cu injectable, MOTS-c and others)
  are on `/peptide-status/` as unavailable, with the reason.
- Important Safety Information, including boxed warnings, is on every product page and
  collected at `/safety/`.
- Telehealth consent, HIPAA notice, privacy policy, terms, refund policy, compounded-drug
  disclosure and SMS terms are under `/legal/`. They are drafts for counsel to review.
