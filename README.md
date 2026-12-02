# GLPUSA

Storefront for GLPUSA.com: the FDA-approved GLP-1s from Novo Nordisk and Eli Lilly — **Wegovy® pill and pen, Zepbound® vial and KwikPen®, Foundayo™, Ozempic® pill and pen, Mounjaro®** — sold as tablets, injectable vials and pens. Hand-built static site, zero dependencies, deploys anywhere that serves a folder.

## Run it

```bash
node src/build.js            # builds public/ (29 pages)
python3 -m http.server 8080 -d public
```

Vercel runs `node src/build.js` on every push (see `vercel.json`) and serves `public/` with clean URLs.

## Where things live

| Path | What |
| --- | --- |
| `src/data/catalog.js` | **The only place products, strengths, prices, FAQ, safety and compliance copy live.** Every page reads from here, so nothing can contradict anything else. |
| `src/static/products/` | Product photos (manufacturer images; see "Image rights" below). A product whose image is missing falls back to the SVG render in `src/art/gen.js`. |
| `src/lib/html.js` | Layout, header, footer, cart drawer and shared components (product cards, compare table, price strip, quiz, accordion, steps). |
| `src/pages/*.js` | One function per route. `build.js` lists the routes. |
| `src/css/site.css` | Design tokens and all styles. |
| `src/js/site.js` | Catalog filters, strength configurator, cart drawer, quiz, accordion, intake, BMI, sticky bar. No framework, no tracking. |
| `src/fonts/` | Self-hosted Inter, Inter Tight and Instrument Serif (fetched from Google Fonts at build time if missing). |
| `src/art/og.js` | Regenerates the OG card and app icon from the product photos (`node src/art/og.js`, needs Playwright). |
| `public/` | Build output. Committed so the repo is deployable without a build step. |

## Routes

`/` · `/tablets` · `/injectable-vials` · `/weight-loss-pens` · `/products/<sku>` (8) · `/compare` · `/find-my-form` · `/how-it-works` · `/pricing` · `/safety` · `/faq` · `/about` · `/contact` · `/account` · `/intake` · `/intake/thanks` · `/legal/{terms,privacy,telehealth-consent,shipping-returns,accessibility}` · `404`

## Pricing model

Monthly, per strength. Each strength in `catalog.js` carries its own `price`; "From $X/mo" is the lowest strength. The configurator, cart, sticky bar, pricing page and compare table all compute from the same numbers. Prices were set from the manufacturers' cash-pay programs and the Hims / Hers / Ro storefronts as of Dec 2026 — **verify against your pharmacy's acquisition cost before launch**, then edit the numbers once.

### Compounded GLP-1 plans (staging mirror only, Dec 2026)

The two compounded vials on `stage/` carry plan tiers on top of the per-strength price. `price` is the month-to-month rate and `plan` holds the 3 / 6 / 12-month rates; `firstMonth` is the discounted first month on any plan. Membership ($14.99/mo or $129/yr, Lifetime VIP $149 once) is included free on every plan, as are a step-up price lock (a plan's price stays at the starting tier's rate while the provider steps the patient up within that tier) and a 90-day results guarantee (5% body weight or medication payments refunded, terms apply). Pay upfront for 10% off.

| Compounded vial, per month | Month-to-month | 3-month | 6-month | 12-month |
| --- | --- | --- | --- | --- |
| Semaglutide 0.25 / 0.5 / 1 mg | $75 | $69 | $65 | $59 |
| Semaglutide 1.7 mg | $85 | $79 | $75 | $69 |
| Semaglutide 2.4 mg | $109 | $99 | $95 | $89 |
| Tirzepatide 2.5 / 5 mg | $85 | $85 | $84 | $83 |
| Tirzepatide 7.5 / 10 mg | $119 | $115 | $109 | $105 |
| Tirzepatide 12.5 / 15 mg | $149 | $145 | $139 | $135 |

First month $37 (semaglutide) / $55 (tirzepatide) on any plan. Every cell clears a 30% margin on supplier vial cost at the most expensive strength in its tier (22% or better after the 10% upfront discount), and the first-month prices sit just above cost, so no offer goes negative. Provider, supplies and shipping are not in that check. Set against a 23-provider price survey (2 Dec 2026): lowest published price in every compounded column except tirzepatide first month. The intake receives `plan` alongside `sku` and `strength`. These tiers are not yet in `src/data/catalog.js` / `node src/build.js`.

## Editing

- **Prices / strengths**: edit the product's `strengths` array in `catalog.js` and rebuild.
- **Add or remove a product**: add an object to `PRODUCTS` (copy a sibling), drop its photo in `src/static/products/<sku>.png`, rebuild. Category pages, nav, footer, compare and pricing update themselves.
- **States you cannot serve yet**: add the abbreviation to `STATES_UNAVAILABLE`. The intake warns before any personal data is entered.
- **Contact details**: `SITE` in `catalog.js`.
- **Pharmacy / medical group names**: add them on `/about` and `/safety` (`src/pages/misc.js`) once contracted.

## Image rights

Product photos were taken from the manufacturers' own public product pages (Novo Nordisk's Scene7 CDN for Wegovy®/Ozempic®; Lilly's product directory for Zepbound®/Mounjaro®/Foundayo™). They are the manufacturers' copyrighted marketing images, used here to identify the genuine products being dispensed. Confirm usage terms with your Novo and Lilly account reps (or your dispensing pharmacy's co-marketing program) before launch, or replace them with your own pack shots — the layout does not care which.

## Before launch

1. **Wire the intake.** Set `data-endpoint="https://…"` on the `<form data-intake>` in `src/pages/intake.js` to POST answers as JSON to your HIPAA-covered telehealth vendor, and add that host to `connect-src` in `vercel.json`. Until then the form validates and lands on `/intake/thanks` without sending anything; no health data is stored in the browser.
2. **Remove `noindex`.** Delete the `X-Robots-Tag` header in `vercel.json` and point `SITE.url` in `catalog.js` at the live domain.
3. **Payment** is collected after provider approval through the vendor's portal, as the copy says. Nothing on the static site takes a card.
4. Replace the placeholder phone number (`SITE.phone`) and add the patient portal link on `/account`.

## Compliance notes baked into the copy

Prescription-only, FDA-approved and not-charged-until-approved language wherever a price sits next to a buy button; Ozempic® and Mounjaro® flagged as type-2-diabetes products on every surface; trademark attribution for Novo Nordisk and Lilly in the footer and legal pages; a full safety block on every product page and at `/safety`; no compounded or research-use framing, no fake reviews, ratings or patient counts.

## Staging mirror (`stage/`)

A copy of https://damient48.sg-host.com (Damien's build of the site) taken on 2026-12-02, with edits made since: hero paragraph removed, colored blocks replaced by one white palette, footer wordmark animation, header Log in and the `/account` log-in page, new share image, and the compounded GLP-1 plan tiers + membership described under "Pricing model". Served as its own Vercel project, `glpusa-staging`, whose root directory is `stage/` (no build; `stage/vercel.json` carries the headers and clean URLs). Deploy it by creating a deployment of this repo and branch for that project. It is not produced by `node src/build.js`; re-mirror the source site to update it.
