# glpusa

## New custom homepage (in progress)

`public/index.html` is now a hand-written landing page (no Gatsby), styled by `public/assets/site.css` with `public/assets/site.js` for the hero video swap and the pill-dust particles. Layout: serif headline, floating Wegovy pill card ($29 seal), two cream program cards with phone mockups, trust strip, footer.

Hero video: drop `hero.mp4` (+ optional `hero.webm`, `hero-poster.jpg`) into `public/media/` and the page uses it automatically; until then an animated sunlit-field placeholder shows. See `public/media/README.txt`.

The previous Gatsby mirror homepage is in git history (commit b93b6b1); all other mirrored pages under `public/` are untouched.

---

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
