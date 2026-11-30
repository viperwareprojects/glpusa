# glpusa

Static mirror of the maximustribe.com site (Gatsby build output), captured 2026-11-30 as a starting point for edits.

- `public/` — 335 pages (`<path>/index.html`), Gatsby `page-data/` JSON, JS/CSS bundles, icons.
- Images and videos still load from `cdn.sanity.io`; checkout/login links point to `app.maximustribe.com`.

## Run locally

```bash
python3 -m http.server 8080 -d public
```

Then open http://localhost:8080. Any static host works (Vercel, Netlify, Cloudflare Pages) with `public/` as the output directory.

## Editing note

Page text lives in two places per page: `public/<path>/index.html` (first paint) and `public/page-data/<path>/page-data.json` (what Gatsby re-renders after load). Change both, or the edit will flash back to the original.
