# GLPUSA

Storefront for GLPUSA.com: compounded semaglutide and tirzepatide as **tablets**, **injectable vials** and **disposable weight-loss pens**. Hand-built static site, zero dependencies, deploys anywhere that serves a folder.

## Run it

```bash
node src/build.js            # builds public/ (22 pages, ~1 MB)
python3 -m http.server 8080 -d public
```

Vercel runs `node src/build.js` on every push (see `vercel.json`) and serves `public/` with clean URLs.

## Where things live

| Path | What |
| --- | --- |
| `src/data/catalog.js` | **The only place prices, products, strengths, FAQ, safety and compliance copy live.** Every page reads from here, so nothing can contradict anything else. |
| `src/art/gen.js` | Parametric SVG product renders (vial, pen, tablet, bottle). Original work; change a tint or a label here and every page updates. `node src/art/render.js <dir>` renders a review sheet with Playwright. |
| `src/lib/html.js` | Layout, header, footer, cart drawer and shared components (product cards, compare table, price strip, quiz, accordion, steps). |
| `src/pages/*.js` | One function per route. `build.js` lists the routes. |
| `src/css/site.css` | Design tokens and all styles. |
| `src/js/site.js` | Form switch, catalog filters, configurator, cart drawer, quiz, accordion, pricing toggle, intake, BMI, sticky bar. No framework, no tracking. |
| `src/fonts/` | Self-hosted Inter Tight, Inter and Instrument Serif. |
| `public/` | Build output. Committed so the repo is deployable without a build step. |

## Routes

`/` · `/tablets` · `/injectable-vials` · `/weight-loss-pens` · `/products/<sku>` (6) · `/compare` · `/find-my-form` · `/how-it-works` · `/pricing` · `/safety` · `/faq` · `/about` · `/contact` · `/account` · `/intake` · `/intake/thanks` · `/legal/{terms,privacy,telehealth-consent,shipping-returns,accessibility}` · `404`

## Editing

- **Prices**: edit `price: { monthly, quarterly, semiannual }` on a product in `catalog.js` and rebuild. Announcement bar, hero captions, cards, compare table, pricing page, product pages, cart and intake all follow.
- **States you cannot serve yet**: add the abbreviation to `STATES_UNAVAILABLE` in `catalog.js`. The intake warns before any personal data is entered.
- **Contact details**: `SITE` in `catalog.js`.
- **Pharmacy / medical group names**: add them on `/about` and `/safety` (`src/pages/misc.js`) once contracted.

## Before launch

1. **Wire the intake.** `src/pages/intake.js` renders a five-step form. Set `data-endpoint="https://…"` on the `<form data-intake>` (in `intake.js`) to POST the answers as JSON to your HIPAA-covered telehealth vendor, and add that host to `connect-src` in `vercel.json`. Until then the form validates and lands on `/intake/thanks` without sending anything; no health data is ever stored in the browser.
2. **Remove `noindex`.** Delete the `X-Robots-Tag` header in `vercel.json` and point `SITE.url` in `catalog.js` at the live domain.
3. **Payment.** Collected after provider approval through the vendor's portal, as the copy says. Nothing on the static site takes a card.
4. **Replace placeholder contact details** (`SITE.phone`) and add the patient portal link on `/account`.

## Compliance notes baked into the copy

Prescription-only, compounded-not-FDA-approved and not-charged-until-approved language appears wherever a price sits next to a buy button; a full safety block is on every product page and at `/safety`; no research-use-only framing, no brand names in product names or slugs, no fake reviews, ratings or patient counts.
