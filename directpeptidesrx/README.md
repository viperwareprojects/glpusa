# DirectPeptidesRx.com

Telehealth site for DirectPeptidesRx: physician-prescribed peptide therapy, built on the Direct Peptides
brand (molecule mark, navy `#292E4C`, blue `#007EFF`) with a Maximus-style telehealth layout.

Stack: Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript. Fully static output.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

Create a Vercel project from this repo and set **Root Directory** to `directpeptidesrx`. Framework preset:
Next.js. No environment variables are required.

## Structure

- `app/page.tsx` — homepage (hero, category cards, feature blocks, goal quizzes, how it works, formulary rail, clinical team, stories, FAQ, CTA).
- `app/treatments/[slug]` — one page per protocol (weight loss, recovery, growth hormone, longevity, sexual health, skin & hair, sleep & stress).
- `app/peptides` — full formulary by category.
- `app/how-it-works`, `app/about`, `app/faq`, `app/contact`, `app/legal/[slug]`.
- `app/get-started` — multi-step intake UI (client-side only; no backend yet).
- `lib/content.ts` — **all copy, pricing, peptides, FAQs, clinician cards and member stories live here.**
- `components/Logo.tsx` — Direct Peptides wordmark + Rx tag. `components/Vial.tsx` — SVG product vial.

## Before launch

- [ ] Replace placeholder pricing in `lib/content.ts` with real pharmacy pricing.
- [ ] Replace clinician cards (role-only placeholders with stock photos) with real licensed providers and headshots.
- [ ] Replace member stories with verified, consented reviews (current quotes are sample copy).
- [ ] Have counsel review the formulary (e.g. BPC-157 compounding eligibility varies) and the legal pages in `app/legal`.
- [ ] Wire `get-started` and `contact` forms to your intake/EHR provider and email tool.
- [ ] Replace Unsplash lifestyle photos with licensed brand photography.
- [ ] Remove `robots: { index: false }` in `app/layout.tsx` and update the `(555)` phone placeholder.
- [ ] Hook up the "Log in" button to the patient portal.


Vial renders in `public/vials/` are the real Direct Peptides product renders (DP1-S/DP2-T/DP3-R map to semaglutide/tirzepatide/retatrutide). Per-peptide monthly prices in `lib/content.ts` are placeholders.
