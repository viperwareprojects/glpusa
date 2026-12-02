# glpusa

Static Gatsby site for GLPUSA, built from a mirror of the maximustribe.com layout (captured 2026-11-30) and rebranded.

## Rebrand status

Done: GLPUSA name and wordmark everywhere, favicon/app icons/share image, Maximus trackers and pixels removed or pointed at `blocked.invalid` (plus a CSP in `vercel.json`), press logos / LegitScript seal / doctor and review sections hidden via CSS, Maximus phone replaced with placeholder `(555) 555-0100`, emails changed to `@glpusa.com`, Get Started / Log In / support links pointed to `/contact`, `noindex` set.

Still Maximus content (replace before real launch): product and medical copy (e.g. "patented" claims, white papers, study pages), Sanity-hosted photos/videos, `/compare/*` competitor pages, `/about-us` team text, legal pages, and URL slugs containing `maximus`.

- `public/` — 335 pages (`<path>/index.html`), Gatsby `page-data/` JSON, JS/CSS bundles, icons.
- Images and videos still load from `cdn.sanity.io`.

## Run locally

```bash
python3 -m http.server 8080 -d public
```

Then open http://localhost:8080. Any static host works (Vercel, Netlify, Cloudflare Pages) with `public/` as the output directory.

## Editing note

Page text lives in two places per page: `public/<path>/index.html` (first paint) and `public/page-data/<path>/page-data.json` (what Gatsby re-renders after load). Change both, or the edit will flash back to the original.

## directpeptidesrx/ — Direct Peptides Rx

A separate static site for **directpeptidesrx.com**, the prescription telehealth version of
directpeptides.com. It reuses the Direct Peptides design language and ships a compliant
intake → provider review → licensed pharmacy flow with FDA-approved and compounded
medications, injectables and tablets. See `directpeptidesrx/README.md` for how it is built,
deployed (Vercel project with Root Directory `directpeptidesrx`) and how to drop in the exact
vial renders.
