#!/usr/bin/env python3
"""Direct Peptides Rx — static site generator.
Reads data/catalog.json and writes every page under the site root.
Run from anywhere: python3 tools/build.py
"""
import json, os, re, html, datetime, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vial import vial_svg

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAT = json.load(open(os.path.join(ROOT, "data", "catalog.json"), encoding="utf-8"))
SITE = CAT["site"]
SITE.setdefault("intake_endpoint", "")
PRODUCTS = CAT["products"]
CATS = CAT["categories"]
FORMATS = CAT["formats"]
ISI = CAT["isi"]
YEAR = datetime.date.today().year
TODAY = datetime.date.today().strftime("%B %-d, %Y")

def esc(s): return html.escape(str(s), quote=True)
def cat_label(key): return next((c["label"] for c in CATS if c["key"] == key), key)
def reg_label(p): return "FDA-approved" if p["reg"] == "fda-approved" else "Compounded · 503A"
def reg_badge(p):
    cls = "" if p["reg"] == "fda-approved" else " dp-pc__badge--comp"
    return f'<span class="dp-pc__badge{cls}">{reg_label(p)}</span>'

ARROW = '<span class="dp-btn__ico" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span>'
def btn(label, href, cls=""):
    return f'<a class="dp-btn {cls}" href="{href}">{ARROW}<span class="dp-btn__lbl">{esc(label)}</span></a>'

ICON = {
  "shield": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  "doctor": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/><path d="M12 14v3M10.5 15.5h3"/></svg>',
  "pharmacy": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h16v12H4z"/><path d="M8 9V5h8v4"/><path d="M12 13v4M10 15h4"/></svg>',
  "truck": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
  "clip": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8 10h8M8 14h6"/></svg>',
  "video": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/></svg>',
  "info": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  "verified": '<svg class="dp-verified" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0787F8" d="M12.00 2.70 A2.75 2.75 0 0 1 16.65 3.95 A2.75 2.75 0 0 1 20.05 7.35 A2.75 2.75 0 0 1 21.30 12.00 A2.75 2.75 0 0 1 20.05 16.65 A2.75 2.75 0 0 1 16.65 20.05 A2.75 2.75 0 0 1 12.00 21.30 A2.75 2.75 0 0 1 7.35 20.05 A2.75 2.75 0 0 1 3.95 16.65 A2.75 2.75 0 0 1 2.70 12.00 A2.75 2.75 0 0 1 3.95 7.35 A2.75 2.75 0 0 1 7.35 3.95 A2.75 2.75 0 0 1 12.00 2.70Z"/><path d="m7.6 12.3 3 3 5.9-6" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
}

# ---- Product imagery ----------------------------------------------------------
BLURRED = ["bpc-157-10mg", "nad-500mg", "tb-500-10mg", "ghk-cu-50mg", "dp3-r-10mg", "semax-10mg"]
PEN_SVG = '<svg viewBox="0 0 120 420" aria-hidden="true"><defs><linearGradient id="pg" x1="0" x2="1"><stop offset="0" stop-color="#E9EEF5"/><stop offset=".5" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D5DDE8"/></linearGradient><linearGradient id="pb" x1="0" x2="1"><stop offset="0" stop-color="#1B2148"/><stop offset=".5" stop-color="#3B4477"/><stop offset="1" stop-color="#1B2148"/></linearGradient></defs><rect x="34" y="12" width="52" height="60" rx="10" fill="url(#pb)"/><rect x="30" y="70" width="60" height="250" rx="12" fill="url(#pg)" stroke="#C9D3E0"/><rect x="42" y="110" width="36" height="90" rx="6" fill="#F3F7FC" stroke="#C9D3E0"/><rect x="46" y="128" width="28" height="4" rx="2" fill="#007EFF"/><rect x="46" y="140" width="20" height="3" rx="1.5" fill="#9AA7B8"/><rect x="46" y="148" width="24" height="3" rx="1.5" fill="#9AA7B8"/><rect x="40" y="320" width="40" height="40" rx="8" fill="#9AA7B8"/><rect x="52" y="360" width="16" height="36" rx="4" fill="#C9D3E0"/><path d="M60 396v16" stroke="#8795A8" stroke-width="2"/></svg>'
NASAL_SVG = '<svg viewBox="0 0 160 420" aria-hidden="true"><defs><linearGradient id="ng" x1="0" x2="1"><stop offset="0" stop-color="#E9EEF5"/><stop offset=".5" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D5DDE8"/></linearGradient></defs><rect x="66" y="10" width="28" height="70" rx="12" fill="#1B2148"/><rect x="48" y="78" width="64" height="40" rx="8" fill="#3B4477"/><rect x="36" y="118" width="88" height="280" rx="26" fill="url(#ng)" stroke="#C9D3E0"/><rect x="48" y="170" width="64" height="150" rx="10" fill="#F3F7FC" stroke="#C9D3E0"/><rect x="58" y="192" width="44" height="6" rx="3" fill="#007EFF"/><rect x="58" y="208" width="30" height="4" rx="2" fill="#9AA7B8"/><rect x="58" y="220" width="38" height="4" rx="2" fill="#9AA7B8"/></svg>'
TOPICAL_SVG = '<svg viewBox="0 0 160 420" aria-hidden="true"><defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#2E3A62"/><stop offset=".5" stop-color="#4A5486"/><stop offset="1" stop-color="#2E3A62"/></linearGradient></defs><rect x="62" y="8" width="36" height="60" rx="8" fill="#1B2148"/><rect x="76" y="68" width="8" height="90" fill="#8AC2F5" opacity=".8"/><rect x="30" y="100" width="100" height="300" rx="28" fill="url(#tg)"/><rect x="44" y="160" width="72" height="160" rx="10" fill="#F3F7FC"/><rect x="54" y="184" width="52" height="6" rx="3" fill="#007EFF"/><rect x="54" y="200" width="36" height="4" rx="2" fill="#9AA7B8"/><rect x="54" y="212" width="44" height="4" rx="2" fill="#9AA7B8"/></svg>'

def vial_file(p):
    slug = p.get("image_slug") or p["slug"]
    path = os.path.join(ROOT, "assets", "vials", slug + ".webp")
    return f"/assets/vials/{slug}.webp" if os.path.exists(path) else None

def blurred_for(p):
    if "nad" in p["slug"]: return "nad-500mg"
    idx = sum(ord(c) for c in p["slug"]) % len(BLURRED)
    return BLURRED[idx]

def shot_html(p, large=False):
    kind = p.get("image", "vial")
    strength = p["strengths"][0] if p.get("strengths") else ""
    if kind == "vial":
        real = vial_file(p)
        if real:
            return f'<div class="dp-vial{" dp-vial--lg" if large else ""}"><img class="dp-vial__img" src="{real}" alt="{esc(p["name"])} vial"></div>'
        return f'<div class="dp-vial{" dp-vial--lg" if large else ""}">{vial_svg(p, "L" if large else "")}</div>'
    if kind == "pen": return f'<div class="dp-pen">{PEN_SVG}</div>'
    if kind == "nasal": return f'<div class="dp-pen">{NASAL_SVG}</div>'
    if kind == "topical": return f'<div class="dp-pen">{TOPICAL_SVG}</div>'
    if kind == "capsule": return '<div class="dp-pc__shot--photo" style="height:100%"><img src="/assets/img/capsule-blister.webp" alt="" width="1024" height="1024"></div>'
    return '<div class="dp-pc__shot--photo" style="height:100%"><img src="/assets/img/tablet-blister.webp" alt="" width="1024" height="1024"></div>'

def thumb_src(p):
    kind = p.get("image", "vial")
    if kind == "vial":
        real = vial_file(p)
        if real: return real
        gen_dir = os.path.join(ROOT, "assets", "vials", "generated"); os.makedirs(gen_dir, exist_ok=True)
        with open(os.path.join(gen_dir, p["slug"] + ".svg"), "w", encoding="utf-8") as f: f.write(vial_svg(p, "t", standalone=True))
        return f"/assets/vials/generated/{p['slug']}.svg"
    if kind == "capsule": return "/assets/img/capsule-blister.webp"
    if kind in ("pen", "nasal", "topical"): return "/assets/icons/icon-192.png"
    return "/assets/img/tablet-blister.webp"

# ---- Shell --------------------------------------------------------------------
NAV = [("/treatments/", "Treatments"), ("/how-it-works/", "How it works"), ("/safety/", "Safety"), ("/pharmacies/", "Pharmacies"), ("/faq/", "FAQ")]

def shell(title, body, path, desc="", extra_head="", extra_js="", body_class=""):
    full = f"{title} | {SITE['name']}" if title != SITE["name"] else f"{SITE['name']} — {SITE['tagline']}"
    canonical = f"https://{SITE['domain']}{path}"
    links = "".join(f'<a href="{h}">{esc(l)}</a>' for h, l in NAV)
    navlist = "".join(f'<li><a href="{h}">{esc(l)}</a></li>' for h, l in NAV)
    navlist += '<li><a href="/peptide-status/">Peptide availability <span class="dp-nav__sub">· what we can and can’t prescribe</span></a></li><li><a href="/account/">Log in</a></li><li><a href="/get-started/">Get started</a></li>'
    cols = {
        "Treatments": [(f"/treatments/#{c['key']}", c["label"]) for c in CATS] + [("/treatments/#tablet", "Tablets"), ("/peptide-status/", "Peptide availability")],
        "Company": [("/about/", "About"), ("/how-it-works/", "How it works"), ("/pharmacies/", "Pharmacy partners"), ("/contact/", "Contact")],
        "Support": [("/faq/", "FAQ"), ("/safety/", "Safety information"), ("/account/", "Patient portal"), (f"mailto:{SITE['support_email']}", SITE["support_email"]), (f"tel:{re.sub(r'[^0-9+]', '', SITE['support_phone'])}", SITE["support_phone"])],
        "Legal": [("/legal/terms/", "Terms of use"), ("/legal/privacy/", "Privacy policy"), ("/legal/hipaa/", "Notice of privacy practices"), ("/legal/telehealth-consent/", "Telehealth consent"), ("/legal/refunds/", "Refund policy"), ("/legal/compounded-disclosure/", "Compounded drug disclosure"), ("/legal/sms/", "SMS terms")],
    }
    footcols = "".join(f'<div class="dp-foot__col"><h4>{esc(k)}</h4>{"".join(f"<a href=\"{h}\">{esc(l)}</a>" for h, l in v)}</div>' for k, v in cols.items())
    global DPRX_JSON
    DPRX_JSON = json.dumps({
        "excludedStates": SITE["excluded_states"], "videoStates": SITE["video_required_states"], "evaluationFee": SITE["evaluation_fee"],
        "reviewWindow": SITE["review_window"], "supportEmail": SITE["support_email"], "intakeEndpoint": SITE["intake_endpoint"],
        "categories": CATS,
        "products": [{"slug": p["slug"], "name": p["name"], "category": p["category"], "tag": p["tag"], "regLabel": reg_label(p), "price_from": p["price_from"], "plans": p["plans"], "thumb": thumb_src(p)} for p in PRODUCTS],
    })
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(full)}</title>
<meta name="description" content="{esc(desc or SITE['tagline'])}">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="website"><meta property="og:site_name" content="{esc(SITE['name'])}"><meta property="og:title" content="{esc(full)}"><meta property="og:description" content="{esc(desc or SITE['tagline'])}"><meta property="og:url" content="{canonical}"><meta property="og:image" content="https://{SITE['domain']}/assets/icons/icon-512.png">
<link rel="icon" href="/assets/icons/icon-32.png" sizes="32x32"><link rel="icon" href="/assets/icons/icon-192.png" sizes="192x192"><link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/inter-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/tokens.css"><link rel="stylesheet" href="/assets/css/site.css">
<script src="/assets/js/config.js"></script>
{extra_head}
</head>
<body class="dp {body_class}">
<a class="dp-skip" href="#main">Skip to content</a>
<header class="dp-head"><div class="dp-head__in">
  <a class="dp-logo" href="/" aria-label="{esc(SITE['name'])} home"><img class="dp-logo__img" src="/assets/img/dp-wordmark.svg" width="197" height="28" alt="Direct Peptides"><span class="dp-logo__rx">Rx</span></a>
  <nav class="dp-head__links" aria-label="Primary">{links}</nav>
  <div class="dp-head__right">
    <a class="dp-head__login" href="/account/">Log in</a>
    {btn("Get started", "/get-started/")}
    <button class="dp-burger" type="button" aria-expanded="false" aria-controls="dp-nav" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>
</div></header>
<nav class="dp-nav" id="dp-nav" aria-label="Menu"><ul class="dp-nav__list">{navlist}</ul></nav>
<div class="dp-strip"><b>Licensed U.S. providers</b><span class="dp-strip__dot"></span><span class="dp-strip__long">Prescriptions only when clinically appropriate</span><span class="dp-strip__short">Rx only when appropriate</span><span class="dp-strip__dot dp-strip__opt"></span><span class="dp-strip__opt">Licensed pharmacies</span><span class="dp-strip__dot dp-strip__opt"></span><span class="dp-strip__opt">Free discreet shipping</span></div>
<main id="main" class="dp-main">
{body}
</main>
<footer class="dp-foot">
  <div class="dp-foot__top">
    <div class="dp-foot__brand"><img src="/assets/img/dp-wordmark.svg" width="197" height="28" alt="Direct Peptides Rx"><p>Clinician-led telehealth for prescription peptides, GLP-1s and tablets. Evaluations by licensed providers; medication dispensed only by licensed U.S. pharmacies.</p>
      <div class="dp-foot__seals"><span class="dp-seal">{ICON['shield']}HIPAA-compliant</span><span class="dp-seal">{ICON['pharmacy']}Licensed pharmacies</span><span class="dp-seal">{ICON['doctor']}Board-certified providers</span></div>
    </div>
    {footcols}
  </div>
  <div class="dp-foot__legal">
    <p><b>Prescription products.</b> {esc(SITE['name'])} is a telehealth platform that connects patients with independent, licensed healthcare providers. Whether a medication is prescribed is always up to the provider after an evaluation. No prescription is guaranteed. Medications are dispensed by licensed U.S. pharmacies, which are not owned by {esc(SITE['name'])}.</p>
    <p><b>Compounded medications are not FDA-approved.</b> The FDA does not review compounded drugs for safety, effectiveness or quality. They are prepared by state-licensed pharmacies under section 503A, or FDA-registered outsourcing facilities under section 503B, of the Federal Food, Drug, and Cosmetic Act, and are prescribed only where a provider documents a clinical need. Brand-name medications are FDA-approved for their labelled indications; other uses are off-label and at the provider's discretion.</p>
    <p>Wegovy® and Ozempic® are trademarks of Novo Nordisk A/S. Zepbound®, Mounjaro® and Foundayo™ are trademarks of Eli Lilly and Company. Vyleesi® is a trademark of Cosette Pharmaceuticals. Egrifta® is a trademark of Theratechnologies. These companies are not affiliated with {esc(SITE['name'])}. Not for use in a medical emergency: call 911.</p>
    <p>{esc(SITE['name'])} is a separate service from directpeptides.com, which sells research-use-only materials and does not sell, prescribe or dispense medication.</p>
  </div>
  <div class="dp-foot__bottom"><span>© {YEAR} {esc(SITE['legal_entity'])} · {esc(SITE['address'])}</span><nav aria-label="Legal"><a href="/legal/terms/">Terms</a><a href="/legal/privacy/">Privacy</a><a href="/legal/hipaa/">HIPAA</a><a href="/legal/refunds/">Refunds</a><a href="/accessibility/">Accessibility</a></nav></div>
</footer>
<script src="/assets/js/ui.js" defer></script>
{extra_js}
</body>
</html>
'''

# ---- Components ---------------------------------------------------------------
def card(p):
    strs = "".join(f"<span>{esc(s)}</span>" for s in p["strengths"][:4])
    fmts = " ".join(p["formats"])
    return f'''<article class="dp-pc" data-dp-card data-cat="{p['category']}" data-fmt="{fmts}">
  <div class="dp-pc__shot">{reg_badge(p)}{shot_html(p)}</div>
  <div class="dp-pc__body">
    <span class="dp-pc__tag">{esc(p['tag'])}</span>
    <h3 class="dp-pc__name"><a href="/treatments/{p['slug']}/">{esc(p['name'])}</a></h3>
    <p class="dp-pc__generic">{esc(p['generic'])}</p>
    <div class="dp-pc__str">{strs}</div>
    <div class="dp-pc__foot"><span class="dp-pc__price">From<b>${p['price_from']}/mo</b></span><a class="dp-pc__go" href="/get-started/?treatment={p['slug']}" aria-label="Start evaluation for {esc(p['name'])}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></div>
  </div>
</article>'''

def chips():
    out = '<div class="dp-chips" role="group" aria-label="Filter treatments"><button class="dp-chip is-active" type="button" data-dp-chip="all" aria-pressed="true">All treatments</button>'
    out += "".join(f'<button class="dp-chip" type="button" data-dp-chip="{c["key"]}" aria-pressed="false">{esc(c["label"])}</button>' for c in CATS)
    out += '<span class="dp-chip dp-chip--sep" aria-hidden="true"></span>'
    out += "".join(f'<button class="dp-chip" type="button" data-dp-chip="{f["key"]}" aria-pressed="false">{esc(f["label"])}</button>' for f in FORMATS)
    return out + "</div>"

def faq_block(items, heading="Frequently asked questions", sub=""):
    rows = "".join(f'<div class="dp-faq__item"><button class="dp-faq__q" type="button" aria-expanded="false"><span>{esc(q)}</span></button><div class="dp-faq__a"><div><p>{esc(a)}</p></div></div></div>' for q, a in items)
    return f'<section class="dp-faq"><div class="dp-faq__panel"><div class="dp-sec__bar"><div><h2 class="dp-sec__h">{esc(heading)}</h2>{f"<p class=dp-sec__sub>{esc(sub)}</p>" if sub else ""}</div></div><div class="dp-faq__grid">{rows}</div></div></section>'

def process_block(heading="How a prescription happens", cta=True):
    steps = [
        ("clip", "Complete your online evaluation", "Answer health questions, verify your identity and tell us your goals. About 8 minutes, no appointment.", "Today"),
        ("doctor", "A licensed provider reviews", f"An independent provider licensed in your state reviews your history, messages you with questions and decides whether a medication is appropriate. Video visit where your state requires it.", SITE["review_window"]),
        ("truck", "Pharmacy fills and ships", "If prescribed, you approve the plan and price, then a licensed U.S. pharmacy dispenses to your door with tracking. Your provider follows up through the portal.", "2–4 days after dispensing"),
    ]
    grid = "".join(f'<div class="dp-step"><span class="dp-step__n">STEP {i+1}</span><span class="dp-step__ico">{ICON[ic]}</span><h3>{esc(h)}</h3><p>{esc(b)}</p><span class="dp-step__time">{esc(t)}</span></div>' for i, (ic, h, b, t) in enumerate(steps))
    return f'<section class="dp-proc"><div class="dp-proc__panel"><div class="dp-sec__bar"><div><span class="dp-eyebrow">Our process</span><h2 class="dp-sec__h">{esc(heading)}</h2><p class="dp-sec__sub">A prescription is never guaranteed. If a provider decides treatment is not right for you, the evaluation fee is credited or refunded per our policy.</p></div>{btn("Start evaluation", "/get-started/") if cta else ""}</div><div class="dp-proc__grid">{grid}</div></div></section>'

def isi_block(key, compact=False):
    i = ISI[key]
    boxed = f'<div class="dp-isi__boxed"><b>BOXED WARNING.</b> {esc(i["boxed"])}</div>' if i.get("boxed") else ""
    def ul(xs): return "<ul>" + "".join(f"<li>{esc(x)}</li>" for x in xs) + "</ul>"
    return f'<div class="dp-isi"><h2>{esc(i["title"])}</h2>{boxed}<h3>Do not use if</h3>{ul(i["do_not_use"])}<h3>Serious side effects</h3>{ul(i["serious"])}<h3>Common side effects</h3>{ul(i["common"])}<div class="dp-isi__note">{esc(i["note"])}</div><p style="margin-top:12px">This is not a complete list. Read the Medication Guide or pharmacy label that comes with your prescription and tell your provider about every medicine you take. Report side effects to FDA at 1-800-FDA-1088.</p></div>'

def disclosure_row():
    return f'<section class="dp-ruo"><div class="dp-ruo__row">{ICON["info"]}<p><b>How this works.</b> Prescription medications are available only after an evaluation by an independent, licensed provider, who may decide a medication is not appropriate. Compounded drugs are not FDA-approved and are prescribed only on documented clinical need. No controlled substances. Not available in {", ".join(SITE["excluded_states"])}.</p></div></section>'

# ---- Pages --------------------------------------------------------------------
def page_home():
    vials = "".join(f'<img class="v{i+1}" src="/assets/vials/blurred/{s}.webp" alt="" width="284" height="440" decoding="async">' for i, s in enumerate(BLURRED))
    stats = [("doctor", "Licensed providers", "Board-certified, in your state"), ("pharmacy", "Licensed pharmacies", "503A/503B, U.S.-based"), ("shield", "No prescription, no charge", "Evaluation fee credited or refunded"), ("truck", "Free discreet shipping", "Tracked, cold-chain where needed")]
    stats_html = "".join(f'<div class="dp-stat"><span class="dp-stat__ico">{ICON[i]}</span><div><b>{esc(a)}</b><span>{esc(b)}</span></div></div>' for i, a, b in stats)
    featured = ["compounded-semaglutide", "compounded-tirzepatide", "wegovy-tablets", "foundayo-tablets", "zepbound", "nad-plus", "sermorelin", "tadalafil"]
    order = featured + [p["slug"] for p in PRODUCTS if p["slug"] not in featured]
    cards = "".join(card(next(p for p in PRODUCTS if p["slug"] == s)) for s in order)
    ctab = f'''<section class="dp-ctab"><div class="dp-ctab__in">
  <div class="dp-ctab__panel dp-ctab__panel--light"><span class="dp-eyebrow">FDA-approved</span><h2 class="dp-ctab__h">Brand-name and generic medications.</h2><p class="dp-ctab__sub">Wegovy®, Zepbound®, Foundayo™, generic liraglutide, tadalafil, finasteride and more, prescribed for their labelled uses.</p>
    <ul class="dp-ctab__list"><li><b>Regulation</b><span>Reviewed and approved by the FDA; made by the manufacturer.</span></li><li><b>Dosing</b><span>Fixed strengths in pens or tablets.</span></li><li><b>Cost</b><span>Cash pricing shown; insurance and savings cards may apply.</span></li></ul>
    <div class="dp-ctab__cta">{btn("See approved options", "/treatments/#weight", "dp-btn--ghost")}</div></div>
  <div class="dp-ctab__panel dp-ctab__panel--dark"><span class="dp-eyebrow" style="color:var(--dp-on-dark-60)">Compounded · 503A</span><h2 class="dp-ctab__h">Pharmacy-prepared, when there is a clinical need.</h2><p class="dp-ctab__sub">Semaglutide, tirzepatide, NAD+, sermorelin, tesamorelin and other preparations made for you by a licensed pharmacy.</p>
    <ul class="dp-ctab__list"><li><b>Regulation</b><span>Not FDA-approved. Prepared under state pharmacy law; FDA does not verify safety, effectiveness or quality.</span></li><li><b>Dosing</b><span>Provider-set strengths, vial and syringe or tablets.</span></li><li><b>Cost</b><span>Lower monthly cost; out of pocket, HSA/FSA accepted.</span></li></ul>
    <div class="dp-ctab__cta">{btn("How compounding is regulated", "/legal/compounded-disclosure/", "dp-btn--light")}</div></div>
  <p class="dp-ctab__foot">Your provider chooses between them based on your history, a documented clinical need and your preference. You can switch as your needs change.</p>
</div></section>'''
    proof = [("Independent, licensed clinicians", "Every evaluation is performed by a provider licensed in your state. They are not paid per prescription and can decline treatment.", "/how-it-works/", "How evaluations work"),
             ("Pharmacies we can name", "Every prescription is filled by a state-licensed 503A pharmacy or an FDA-registered 503B facility, named on your label and in your portal.", "/pharmacies/", "Pharmacy standards"),
             ("Nothing we can't prescribe", "BPC-157, TB-500, CJC-1295 and other research peptides are not eligible for compounding. We say so plainly instead of selling them.", "/peptide-status/", "Peptide availability")]
    proof_html = "".join(f'<div class="dp-pcard"><h3>{esc(h)}</h3><p>{esc(b)}</p><a class="dp-link" href="{u}">{esc(l)} →</a></div>' for h, b, u, l in proof)
    faqs = [("Is a prescription guaranteed?", "No. An independent, licensed provider reviews your intake and decides whether any medication is appropriate. If treatment is declined, the evaluation fee is refunded or credited under our refund policy."),
            ("Which states do you serve?", f"All U.S. states except {', '.join(SITE['excluded_states'])}. Some states require a short video visit before a first prescription; the intake tells you if yours does."),
            ("Are compounded medications FDA-approved?", "No. The FDA does not review compounded drugs for safety, effectiveness or quality. They are prepared by licensed pharmacies for an individual patient when a provider documents a clinical need that an approved product does not meet."),
            ("Can I get BPC-157 or TB-500 with a prescription?", "No. The FDA has not added BPC-157 to the list of substances pharmacies may compound, and TB-500 and several other research peptides are listed as having significant safety risks. We publish the full status list and do not prescribe them."),
            ("How much does it cost?", f"A ${SITE['evaluation_fee']} provider evaluation today. If prescribed, monthly plans start at the price shown on each treatment and include medication, supplies, shipping and provider follow-ups. No insurance required; HSA/FSA accepted."),
            ("Do you prescribe testosterone?", "No. Testosterone is a controlled substance and this platform does not prescribe controlled substances. Enclomiphene, which is not controlled, may be an option for some men after labs.")]
    body = f'''<section class="dp-hero" aria-labelledby="hero-h"><div class="dp-hero__vials" aria-hidden="true">{vials}</div>
  <div class="dp-hero__in"><span class="dp-hero__kicker">{ICON['verified']} Licensed providers · Licensed pharmacies · 50-state telehealth</span>
  <h1 class="dp-hero__h" id="hero-h">Prescription peptides and GLP-1s,<br><span>prescribed properly.</span></h1>
  <p class="dp-hero__sub">FDA-approved and compounded medications, injectables and tablets, from an independent provider who reviews your health first. Delivered discreetly by licensed U.S. pharmacies.</p>
  <div class="dp-hero__cta">{btn("Start your evaluation", "/get-started/", "dp-btn--lg dp-btn--light")}{btn("Browse treatments", "/treatments/", "dp-btn--lg dp-btn--ghost")}</div>
  <p class="dp-hero__note">${SITE['evaluation_fee']} evaluation · credited to your first order · no prescription, no medication charge</p></div></section>
<section class="dp-stats">{stats_html}</section>
{disclosure_row()}
<section class="dp-cat" id="treatments"><div class="dp-sec__bar"><div><span class="dp-eyebrow">Treatments</span><h2 class="dp-sec__h">What a provider can prescribe here</h2></div><a class="dp-link" href="/treatments/">View all {len(PRODUCTS)} treatments →</a></div>
  {chips()}<div class="dp-cat__grid">{cards}</div><p class="dp-cat__empty" hidden>No treatments in this group yet.</p><div class="dp-cat__more"><button class="dp-btn dp-btn--ghost" type="button" data-dp-limit="8">{ARROW}<span class="dp-btn__lbl">Show all treatments</span></button></div></section>
{process_block()}
{ctab}
<section class="dp-proof"><div class="dp-proof__in">{proof_html}</div></section>
{faq_block(faqs)}'''
    return shell(SITE["name"], body, "/", desc="Telehealth for prescription peptides, GLP-1 weight management, NAD+, sermorelin, tadalafil and more. Licensed U.S. providers, licensed pharmacies, FDA-approved and compounded options.")

def page_treatments():
    cards = "".join(card(p) for p in PRODUCTS)
    body = f'''<section class="dp-pagehead"><span class="dp-eyebrow">Treatments</span><h1>Every treatment a provider can prescribe here.</h1><p>Filter by goal or by form. Each page lists who it is for, how it is regulated, the full safety information and transparent monthly pricing.</p></section>
{disclosure_row()}
<section class="dp-cat">{chips()}<div class="dp-cat__grid">{cards}</div><p class="dp-cat__empty" hidden>No treatments in this group yet.</p></section>
<section class="dp-sec" style="padding-inline:var(--dp-gutter)"><div class="dp-panel"><h2 class="dp-sec__h">Looking for BPC-157, TB-500 or CJC-1295?</h2><p class="dp-sec__sub">They are not eligible for pharmacy compounding and are not prescribed here. See the full list and the reasons on the <a class="dp-link" href="/peptide-status/">peptide availability page</a>.</p></div></section>'''
    return shell("Treatments", body, "/treatments/", desc="Prescription GLP-1s, peptides and tablets available through licensed providers.")

def page_product(p):
    plans = "".join(f'<label class="dp-plan"><input type="radio" name="dp-plan" value="{esc(pl["label"])}" data-price="{pl["price"]}"{" checked" if i == len(p["plans"]) - 1 else ""}><b>{esc(pl["label"])}<small>Billed {"monthly" if pl["label"] == "Monthly" else "per shipment, cancel any time"}</small></b><span>${pl["price"]}/mo</span></label>' for i, pl in enumerate(p["plans"]))
    bullets = "".join(f"<li>{esc(b)}</li>" for b in p["bullets"])
    strs = "".join(f"<span>{esc(s)}</span>" for s in p["strengths"])
    related = [q for q in PRODUCTS if q["category"] == p["category"] and q["slug"] != p["slug"]][:4]
    rel_html = "".join(card(q) for q in related)
    faqs = list(p.get("faq", [])) + [("Will I definitely receive this medication?", "No. A licensed provider decides after reviewing your intake and may recommend a different treatment, labs first, or no treatment. You approve any change before being charged for medication."),
                                      ("How is it shipped?", "By a licensed U.S. pharmacy in discreet packaging with tracking. Injectables ship cold-chain with supplies and instructions.")]
    comp_note = "" if p["reg"] == "fda-approved" else '<div class="dp-callout dp-callout--warn"><b>Compounded medication.</b> Not FDA-approved. The FDA does not verify the safety, effectiveness or quality of compounded drugs. Prescribed only where your provider documents a clinical need that an FDA-approved product does not meet.</div>'
    body = f'''<section class="dp-pdp"><nav class="dp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/treatments/">Treatments</a><span>/</span><a href="/treatments/#{p['category']}">{esc(cat_label(p['category']))}</a><span>/</span><span>{esc(p['name'])}</span></nav>
<div class="dp-pdp__grid">
  <div class="dp-pdp__media">{shot_html(p, large=True)}</div>
  <div class="dp-pdp__buy">
    <div class="dp-pdp__badges">{reg_badge(p)}<span class="dp-pc__tag">{esc(p['tag'])}</span></div>
    <h1 class="dp-pdp__name">{esc(p['name'])}</h1>
    <p class="dp-pdp__generic">{esc(p['generic'])}</p>
    <p class="dp-pdp__summary">{esc(p['summary'])}</p>
    <ul class="dp-pdp__bullets">{bullets}</ul>
    <div class="dp-pdp__str" aria-label="Strengths">{strs}</div>
    <div class="dp-plans" role="radiogroup" aria-label="Plan">{plans}</div>
    <div class="dp-pdp__price"><b data-dp-price>${p['plans'][-1]['price']}</b><span>/month if prescribed · includes medication, supplies, shipping and provider follow-ups</span></div>
    {btn("Start evaluation", f"/get-started/?treatment={p['slug']}", "dp-btn--lg dp-btn--block")}
    <p class="dp-pdp__fine">${SITE['evaluation_fee']} provider evaluation today, credited to your first order. Medication is charged only if a licensed provider prescribes it and you approve the plan. Not available in {", ".join(SITE['excluded_states'])}.</p>
    {comp_note}
  </div>
</div>
<div class="dp-pdp__block"><h2>Who it may be for</h2><p>{esc(p['who'])}</p><p style="margin-top:8px">Your provider will also consider your other medications, allergies, labs and pregnancy status, and may ask for bloodwork before prescribing.</p></div>
<div class="dp-pdp__block">{isi_block(p['isi'])}</div>
</section>
{process_block("How " + p['name'] + " is prescribed", cta=False)}
{faq_block(faqs, "Questions about " + p['name'])}
<section class="dp-related"><div class="dp-sec__bar"><h2 class="dp-sec__h">Related treatments</h2><a class="dp-link" href="/treatments/#{p['category']}">All {esc(cat_label(p['category']).lower())} →</a></div><div class="dp-cat__grid">{rel_html}</div></section>'''
    return shell(p["name"], body, f"/treatments/{p['slug']}/", desc=p["summary"])

def page_get_started():
    body = '''<section class="dp-intake"><div class="dp-intake__card" id="dp-intake"><noscript><p class="dp-error">The evaluation needs JavaScript. Please enable it or contact us and we will send you the questionnaire.</p></noscript></div>
<p class="dp-intake__foot">If you are experiencing a medical emergency, call 911. This evaluation is not for emergencies.</p></section>'''
    return shell("Get started", body, "/get-started/", desc="Start your online evaluation with a licensed provider.", extra_js='<script src="/assets/js/intake.js" defer></script>')

def doc(title, body_html, path, meta="", desc=""):
    body = f'<section class="dp-doc"><div class="dp-doc__card"><h1>{esc(title)}</h1>{f"<p class=dp-doc__meta>{esc(meta)}</p>" if meta else ""}<div class="dp-doc__body">{body_html}</div></div></section>'
    return shell(title, body, path, desc=desc or title)

def page_how():
    cols = [("What the provider sees", ["Your full intake: history, medications, allergies, goals", "Height, weight and BMI for weight-management requests", "Your ID match and state of residence", "Any labs you upload or that they order"]),
            ("What they can decide", ["Prescribe an FDA-approved product", "Prescribe a compounded preparation with a documented reason", "Ask for labs or a video visit first", "Decline treatment and explain why"]),
            ("What never happens", ["No prescription without an evaluation", "No controlled substances", "No investigational or ineligible peptides", "No charge for medication unless prescribed and approved by you"])]
    cols_html = "".join(f'<div class="dp-col"><h3>{esc(h)}</h3><ul>{"".join(f"<li>{esc(x)}</li>" for x in xs)}</ul></div>' for h, xs in cols)
    body = f'''<section class="dp-pagehead"><span class="dp-eyebrow">How it works</span><h1>Telehealth, done the regulated way.</h1><p>Three steps, one licensed decision-maker, and a pharmacy you can name. Here is exactly what happens between “Get started” and a package at your door.</p></section>
{process_block(cta=True)}
<section class="dp-sec" style="padding-inline:var(--dp-gutter)"><h2 class="dp-sec__h">Inside the evaluation</h2><div class="dp-cols">{cols_html}</div></section>
<section class="dp-sec" style="padding-inline:var(--dp-gutter)"><div class="dp-panel"><h2 class="dp-sec__h">States and visit types</h2><p class="dp-sec__sub" style="max-width:none">We treat patients in every state except {", ".join(SITE['excluded_states'])}. Most evaluations are asynchronous: the provider reviews your written intake and messages you. In {", ".join(SITE['video_required_states'])} a live video visit is required before a first prescription; the intake schedules it. You must be physically located in your state of residence during the evaluation.</p></div></section>
<section class="dp-sec" style="padding-inline:var(--dp-gutter)"><div class="dp-panel"><h2 class="dp-sec__h">Pricing, in plain terms</h2><table style="width:100%;border-collapse:collapse;margin-top:10px;font-size:var(--dp-fs-base)"><tr><th style="text-align:left;padding:8px 0;border-bottom:1px solid var(--dp-line)">Charge</th><th style="text-align:left;padding:8px 0;border-bottom:1px solid var(--dp-line)">When</th><th style="text-align:left;padding:8px 0;border-bottom:1px solid var(--dp-line)">Amount</th></tr><tr><td style="padding:8px 0;border-bottom:1px solid var(--dp-line)">Provider evaluation</td><td style="padding:8px 0;border-bottom:1px solid var(--dp-line)">At intake</td><td style="padding:8px 0;border-bottom:1px solid var(--dp-line)">${SITE['evaluation_fee']}, credited to your first order or refunded if treatment is declined</td></tr><tr><td style="padding:8px 0;border-bottom:1px solid var(--dp-line)">Medication plan</td><td style="padding:8px 0;border-bottom:1px solid var(--dp-line)">Only after a prescription and your approval</td><td style="padding:8px 0;border-bottom:1px solid var(--dp-line)">The monthly price on the treatment page; includes medication, supplies, shipping and follow-ups</td></tr><tr><td style="padding:8px 0">Labs</td><td style="padding:8px 0">Only if ordered</td><td style="padding:8px 0">Quoted before you agree; you may use your own recent labs</td></tr></table></div></section>
{faq_block([("Who are the providers?", "Independent, board-certified physicians, nurse practitioners and physician assistants licensed in the state where you live. They are not employed by the pharmacy and are not paid per prescription."), ("Can I use my own doctor's labs?", "Yes. Upload labs from the last 6 months during intake or in the portal."), ("What if I change my mind?", "Cancel any time before a prescription is sent to the pharmacy for a full refund of unshipped medication. See the refund policy for details."), ("Is my information private?", "Yes. We follow HIPAA. Your intake is seen only by your provider and the care team, and shared with the pharmacy only to fill your prescription.")])}'''
    return shell("How it works", body, "/how-it-works/", desc="How the Direct Peptides Rx telehealth evaluation, prescription and delivery works.")

def page_safety():
    blocks = "".join(f'<div class="dp-pdp__block" id="{k}">{isi_block(k)}</div>' for k in ISI)
    body = f'''<section class="dp-pagehead"><span class="dp-eyebrow">Safety</span><h1>Important Safety Information.</h1><p>Every medication available through {esc(SITE['name'])}, with its boxed warnings, contraindications and side effects. Read the Medication Guide or pharmacy label that comes with your prescription and tell your provider about every medicine you take.</p></section>
<section class="dp-pdp">{blocks}</section>'''
    return shell("Safety information", body, "/safety/", desc="Boxed warnings, contraindications and side effects for every medication offered.")

def page_status():
    avail = "".join(f'<div class="dp-status__row"><b>{esc(p["name"])}</b><span><span class="dp-status__pill dp-status__pill--ok">{reg_label(p)}</span></span><p><a class="dp-link" href="/treatments/{p["slug"]}/">{esc(p["generic"])}</a></p></div>' for p in PRODUCTS)
    unav = "".join(f'<div class="dp-status__row"><b>{esc(u["name"])}</b><span><span class="dp-status__pill">{esc(u["status"])}</span></span><p>{esc(u["note"])}</p></div>' for u in CAT["unavailable"])
    body = f'''<section class="dp-pagehead"><span class="dp-eyebrow">Peptide availability</span><h1>What can, and cannot, be prescribed.</h1><p>Federal law lets a pharmacy compound a substance only if it is a component of an FDA-approved drug, has a USP monograph, or is on FDA's 503A bulks list. Many popular research peptides are none of those. We keep this list current instead of selling around it.</p></section>
<section class="dp-sec" style="padding-inline:var(--dp-gutter)"><h2 class="dp-sec__h">Not available by prescription</h2><p class="dp-sec__sub">Status as reviewed {TODAY}. FDA's lists change; check the FDA's bulk drug substances pages for the authoritative status.</p><div class="dp-status">{unav}</div></section>
<section class="dp-sec" style="padding-inline:var(--dp-gutter)"><h2 class="dp-sec__h">Available through a provider</h2><div class="dp-status">{avail}</div></section>
<section class="dp-sec" style="padding-inline:var(--dp-gutter)"><div class="dp-callout">Research-use-only materials sold by directpeptides.com are not drugs, are not for human use and are not part of this service. {esc(SITE['name'])} dispenses only medication prescribed by a licensed provider and prepared by a licensed pharmacy.</div></section>'''
    return shell("Peptide availability", body, "/peptide-status/", desc="Which peptides can be prescribed and compounded, and which cannot, with reasons.")

def page_pharmacies():
    body = f'''<section class="dp-pagehead"><span class="dp-eyebrow">Pharmacy partners</span><h1>Pharmacies we can name.</h1><p>{esc(SITE['name'])} does not own a pharmacy. Prescriptions are routed to independent, licensed pharmacies that meet the standards below. The dispensing pharmacy's name, licence and phone number appear on every label and in your portal.</p></section>
<section class="dp-sec" style="padding-inline:var(--dp-gutter)"><div class="dp-cols">
<div class="dp-col"><h3>503A compounding pharmacies</h3><ul><li>Licensed by their state board of pharmacy and in every state they ship to</li><li>PCAB accreditation preferred; USP &lt;797&gt; sterile and &lt;795&gt; non-sterile compounding</li><li>API sourced only from FDA-registered manufacturers with certificates of analysis</li><li>Potency, sterility and endotoxin testing on sterile batches; beyond-use dating on every label</li></ul></div>
<div class="dp-col"><h3>503B outsourcing facilities</h3><ul><li>Registered with FDA and inspected under cGMP</li><li>Used for sterile injectables at scale where appropriate</li><li>Lot-level testing and traceability</li></ul></div>
<div class="dp-col"><h3>FDA-approved brand and generic</h3><ul><li>Dispensed by licensed retail or mail-order pharmacies</li><li>Sourced only from authorised distributors with DSCSA transaction history</li><li>Manufacturer Medication Guide included with every fill</li></ul></div>
</div></section>
<section class="dp-sec" style="padding-inline:var(--dp-gutter)"><div class="dp-panel"><h2 class="dp-sec__h">Shipping and handling</h2><p class="dp-sec__sub" style="max-width:none">Injectables ship cold-chain in insulated packaging with a temperature indicator, with syringes, alcohol swabs, a sharps guide and written instructions. Tablets ship in child-resistant containers. All parcels are tracked and unmarked. Pharmacies ship Monday to Thursday to avoid weekend transit.</p></div></section>
{faq_block([("Can I choose the pharmacy?", "Your provider sends the prescription to the partner pharmacy licensed for your state and product. If you prefer a specific local pharmacy for an FDA-approved product, tell your provider; many will transfer it."), ("Will I see testing results?", "Compounding partners provide batch testing documentation on request through the portal."), ("Are the pharmacies affiliated with Direct Peptides Rx?", "No. They are independent, licensed businesses. We do not take a fee from the pharmacy for choosing them.")])}'''
    return shell("Pharmacy partners", body, "/pharmacies/", desc="The licensing and testing standards our pharmacy partners meet.")

def page_faq():
    items = [("What is Direct Peptides Rx?", "A telehealth platform that connects adults with independent, licensed providers who can evaluate them for prescription GLP-1s, peptides and tablets, and with licensed pharmacies that dispense them."),
             ("Is it the same as directpeptides.com?", "No. directpeptides.com sells research-use-only materials that are not for human use. Direct Peptides Rx is a separate service: medication only, prescribed by a provider, dispensed by a pharmacy."),
             ("Is a prescription guaranteed?", "No. The provider may decline treatment or recommend something different. If treatment is declined, the evaluation fee is refunded or credited."),
             ("Do you take insurance?", "We do not bill insurance. Prices are cash-pay and shown up front. For FDA-approved products we can send the prescription to a pharmacy that bills your plan. HSA and FSA cards are accepted."),
             ("How fast will I hear back?", f"Most asynchronous evaluations are completed within {SITE['review_window']}. Video visits are scheduled within a few days."),
             ("Which states?", f"All except {', '.join(SITE['excluded_states'])}. Video visits are required first in {', '.join(SITE['video_required_states'])}."),
             ("Are compounded drugs safe?", "They are not FDA-approved and the FDA does not verify their safety, effectiveness or quality. They are prepared by licensed pharmacies under state oversight. Your provider will explain the trade-offs and prescribe one only where there is a documented clinical need."),
             ("Why can't I get BPC-157?", "FDA has not added it to the list of substances pharmacies may compound, so no licensed pharmacy may prepare it and no provider here will prescribe it. Our peptide availability page tracks its status."),
             ("Do you prescribe testosterone or HCG?", "No. We do not prescribe controlled substances. Enclomiphene is available for appropriate patients after labs."),
             ("Can I cancel?", "Yes. Cancel any time in the portal. Unshipped medication is refunded in full."),
             ("How do I reach a provider?", "Through secure messaging in your portal, any time. Urgent symptoms: call 911."),
             ("What about my privacy?", "We are a HIPAA covered entity. See the Notice of Privacy Practices for how your information is used and your rights.")]
    body = f'<section class="dp-pagehead"><span class="dp-eyebrow">FAQ</span><h1>Questions, answered plainly.</h1></section>{faq_block(items, "Frequently asked questions")}'
    return shell("FAQ", body, "/faq/", desc="Answers about prescriptions, pricing, states, compounded drugs and privacy.")

def page_about():
    body = doc_body = f'''<p>{esc(SITE['name'])} was started by the team behind Direct Peptides to do one thing the research catalog could never do: put a licensed clinician and a licensed pharmacy between a person and a medication.</p>
<h2>Two services, kept apart</h2><p>directpeptides.com supplies research-use-only materials to laboratories. Those products are not drugs, are not for human use and are never sold here. {esc(SITE['name'])} dispenses only prescription medication, prescribed by an independent provider after an evaluation and prepared by a licensed pharmacy. The two businesses share a name and a design, not an inventory.</p>
<h2>What we believe</h2><ul><li>A prescription is a medical decision, not a checkout button.</li><li>If a substance cannot be legally compounded, we say so rather than sell it.</li><li>Patients should be able to name their provider and their pharmacy.</li><li>Prices should be the same for everyone and visible before you start.</li></ul>
<h2>Clinical oversight</h2><p>Our medical director, a board-certified physician, writes the clinical protocols providers follow and reviews declined cases. Providers are credentialed, licensed in each state they treat and are paid for evaluations, never per prescription.</p>
<h2>Company</h2><p>{esc(SITE['legal_entity'])}<br>{esc(SITE['address'])}<br><a href="mailto:{SITE['support_email']}">{SITE['support_email']}</a> · {esc(SITE['support_phone'])}</p>'''
    return doc("About", body, "/about/", desc="Who runs Direct Peptides Rx and how it differs from directpeptides.com.")

def page_contact():
    body = f'''<p>Care team hours: Monday to Friday, 8am to 8pm Central. Existing patients get the fastest answers through secure messaging in the <a href="/account/">patient portal</a>. For a medical emergency, call 911.</p>
<p><b>Email</b> <a href="mailto:{SITE['support_email']}">{SITE['support_email']}</a><br><b>Phone or text</b> {esc(SITE['support_phone'])}<br><b>Mail</b> {esc(SITE['address'])}</p>
<h2>Send a message</h2>
<form class="dp-form" action="mailto:{SITE['support_email']}" method="post" enctype="text/plain"><div class="dp-row"><div class="dp-field"><label for="c-name">Name</label><input class="dp-input" id="c-name" name="name" required></div><div class="dp-field"><label for="c-email">Email</label><input class="dp-input" id="c-email" type="email" name="email" required></div></div><div class="dp-field"><label for="c-topic">Topic</label><select class="dp-select" id="c-topic" name="topic"><option>Before I start</option><option>My evaluation</option><option>An order or shipment</option><option>Billing</option><option>Privacy request</option><option>Press or partnerships</option></select></div><div class="dp-field"><label for="c-msg">Message</label><textarea class="dp-textarea" id="c-msg" name="message" required placeholder="Please do not include medical details here; use the portal for anything about your care."></textarea></div><div><button class="dp-btn dp-btn--lg" type="submit">{ARROW}<span class="dp-btn__lbl">Send</span></button></div></form>
<p class="dp-callout">Not yet in your state? Email us with your state and we will tell you when we launch there.</p>'''
    return doc("Contact", body, "/contact/", desc="Reach the Direct Peptides Rx care team.")

def page_account():
    body = f'''<p>Sign in to message your provider, approve a treatment plan, see shipments and manage billing.</p>
<form class="dp-form" onsubmit="event.preventDefault();window.dpToast&&dpToast('The patient portal connects at launch.')"><div class="dp-field"><label for="a-email">Email</label><input class="dp-input" id="a-email" type="email" autocomplete="username" required></div><div class="dp-field"><label for="a-pass">Password</label><input class="dp-input" id="a-pass" type="password" autocomplete="current-password" required></div><div class="dp-intake__nav"><a class="dp-link" href="#">Forgot password?</a><button class="dp-btn dp-btn--lg" type="submit">{ARROW}<span class="dp-btn__lbl">Sign in</span></button></div></form>
<p>New here? <a href="/get-started/">Start an evaluation</a> and we will create your portal account.</p>'''
    return doc("Patient portal", body, "/account/", desc="Sign in to the Direct Peptides Rx patient portal.")

LEGAL = {}
LEGAL["terms"] = ("Terms of Use", f'''<p>These Terms govern your use of {esc(SITE['domain'])} and the services of {esc(SITE['legal_entity'])} (“we”, “us”). By using the site you agree to them.</p>
<h2>1. What we are, and are not</h2><p>We operate a telehealth platform. We are not a medical practice, pharmacy or insurer. Medical services are provided by independent, licensed providers; medications are dispensed by independent, licensed pharmacies. We do not guarantee that any provider will prescribe any medication.</p>
<h2>2. Eligibility</h2><p>You must be 18 or older, located in a state we serve, and completing an evaluation for yourself. You must give accurate, complete health information and keep it updated. Providing false information to obtain a prescription is unlawful.</p>
<h2>3. Not for emergencies</h2><p>The service is not for urgent or emergency care. If you have a medical emergency, call 911.</p>
<h2>4. Fees and billing</h2><p>You authorise the provider evaluation fee at intake. Medication plans are charged only after a provider prescribes and you approve the plan. Recurring plans renew until cancelled. See the Refund Policy.</p>
<h2>5. Compounded medications</h2><p>Compounded medications are not FDA-approved. You acknowledge the <a href="/legal/compounded-disclosure/">Compounded Drug Disclosure</a> before any compounded medication is prescribed.</p>
<h2>6. Your account</h2><p>Keep your credentials private. You are responsible for activity under your account. Tell us immediately about unauthorised use.</p>
<h2>7. Intellectual property</h2><p>The site, its design and content are ours or our licensors'. Product and company names belong to their owners.</p>
<h2>8. Disclaimers and liability</h2><p>Content on the site is general information and not medical advice. To the fullest extent permitted by law, we disclaim warranties and are not liable for indirect or consequential damages. Nothing limits liability that cannot be limited by law, including for the services of licensed providers under applicable medical-malpractice law.</p>
<h2>9. Disputes</h2><p>These Terms are governed by the laws of Wyoming. Disputes will be resolved in the state or federal courts located in Sheridan County, Wyoming, unless applicable law requires otherwise.</p>
<h2>10. Changes</h2><p>We may update these Terms. Continued use after an update is acceptance. Material changes will be announced in the portal.</p>
<p>Contact: <a href="mailto:{SITE['support_email']}">{SITE['support_email']}</a></p>''')
LEGAL["privacy"] = ("Privacy Policy", f'''<p>This policy explains how {esc(SITE['legal_entity'])} collects and uses information on {esc(SITE['domain'])}. Health information you give during an evaluation is also protected under HIPAA; see the <a href="/legal/hipaa/">Notice of Privacy Practices</a>, which controls if the two conflict.</p>
<h2>Information we collect</h2><ul><li>Identity and contact details, date of birth, shipping address and government ID images for identity verification.</li><li>Health information you provide in the intake, portal messages, labs and visit notes.</li><li>Payment details, processed by our payment processor; we do not store full card numbers.</li><li>Device and usage data (pages viewed, approximate location from IP, browser type) collected with first-party analytics only. We do not run advertising pixels on pages that collect health information.</li></ul>
<h2>How we use it</h2><ul><li>To verify who you are and where you are, as telehealth law requires.</li><li>To connect you with a licensed provider and, if prescribed, a pharmacy.</li><li>To process payments, ship orders and provide support.</li><li>To comply with law, including pharmacy, telehealth and record-keeping obligations.</li></ul>
<h2>Sharing</h2><p>We share information with your provider, the dispensing pharmacy, payment and shipping vendors, identity-verification and secure-messaging vendors bound by business associate agreements, and when required by law. We do not sell personal information and we do not share health information for advertising.</p>
<h2>Your choices and rights</h2><p>You may access, correct or request deletion of your information, subject to medical record retention laws, by emailing <a href="mailto:{SITE['support_email']}">{SITE['support_email']}</a>. Residents of California, Colorado, Connecticut, Virginia, Washington (My Health My Data Act) and other states with privacy laws have additional rights, including to opt out of targeted advertising, which we do not do, and to appeal a decision.</p>
<h2>Security and retention</h2><p>Data is encrypted in transit and at rest. Medical records are retained as required by state law (typically 7–10 years); other data is retained only as long as needed for the purposes above.</p>
<h2>Children</h2><p>The service is for adults 18 and older. We do not knowingly collect information from minors.</p>
<p>Effective {TODAY}.</p>''')
LEGAL["hipaa"] = ("Notice of Privacy Practices", f'''<p class="dp-callout">This notice describes how medical information about you may be used and disclosed and how you can get access to this information. Please review it carefully.</p>
<h2>Who follows this notice</h2><p>{esc(SITE['legal_entity'])}, the independent providers who treat you through our platform, and our workforce and business associates.</p>
<h2>How we may use and disclose your health information</h2><ul><li><b>Treatment:</b> sharing your intake, messages and labs with your provider, and your prescription with the dispensing pharmacy.</li><li><b>Payment:</b> processing your payments and, at your request, submitting claims to your health plan.</li><li><b>Health care operations:</b> quality review, credentialing, training and audits.</li><li><b>As required by law:</b> public-health reporting, abuse or neglect reporting, FDA adverse-event reporting, law-enforcement requests that meet legal standards, and prescription monitoring where applicable.</li></ul><p>Any other use, including for marketing or sale of your information, requires your written authorisation, which you may revoke.</p>
<h2>Your rights</h2><ul><li>Get a copy of your medical record, usually within 30 days.</li><li>Ask us to correct your record.</li><li>Receive a list of certain disclosures.</li><li>Ask us to limit what we share and to contact you in a specific way.</li><li>Ask us not to share information with your health plan about care you paid for in full out of pocket.</li><li>Get a paper copy of this notice.</li><li>Choose someone to act for you.</li><li>File a complaint with us or with the U.S. Department of Health and Human Services Office for Civil Rights without retaliation.</li></ul>
<h2>Our duties</h2><p>We are required by law to keep your information private and secure, to notify you of a breach, to follow this notice and to give you a copy. We may change this notice; the current version is always posted here.</p>
<p>Privacy officer: <a href="mailto:{SITE['support_email']}">{SITE['support_email']}</a>, {esc(SITE['address'])}. Effective {TODAY}.</p>''')
LEGAL["telehealth-consent"] = ("Consent to Telehealth", f'''<p>By checking the consent box during intake, you agree to the following.</p>
<h2>What telehealth is</h2><p>Telehealth is the delivery of health care using electronic communications, including secure questionnaires, messaging and video. Your provider is licensed in your state and may be located elsewhere.</p>
<h2>Asynchronous care</h2><p>Where state law allows, your evaluation may be completed by a provider reviewing your written answers and records without a live visit. In some states a live video visit is required before a first prescription; the platform will tell you if this applies.</p>
<h2>Benefits and risks</h2><p>Benefits include convenience and access. Risks include that the provider cannot perform a physical examination, that information may be insufficient for a decision, that technology may fail or be delayed, and that, in rare cases, security protocols could be breached.</p>
<h2>Your responsibilities</h2><ul><li>Give complete and truthful information and update it when it changes.</li><li>Be physically present in the state you selected during the evaluation.</li><li>Follow the prescription label and tell every clinician you see about medications prescribed here.</li><li>Seek in-person or emergency care when needed. Telehealth is not for emergencies.</li></ul>
<h2>Your rights</h2><ul><li>Withhold or withdraw consent at any time without affecting future care.</li><li>Receive a copy of your record and know the name and licence of your provider.</li><li>Choose in-person care instead; we can provide information on local resources.</li></ul>
<h2>Prescriptions</h2><p>A prescription is issued only if your provider determines it is medically appropriate. Providers do not prescribe controlled substances through this platform. Compounded drugs are prescribed only with a documented clinical need and after you acknowledge the Compounded Drug Disclosure.</p>
<h2>Records</h2><p>Your telehealth records are part of your medical record and are protected as described in the Notice of Privacy Practices.</p>''')
LEGAL["refunds"] = ("Refund Policy", f'''<h2>Evaluation fee</h2><p>The ${SITE['evaluation_fee']} provider evaluation fee is charged at intake. If a provider declines to prescribe any treatment, the fee is refunded in full to your original payment method within 5 business days. If treatment is prescribed, the fee is credited to your first medication charge. If we cannot provide an evaluation (for example, your state is not served), the fee is refunded automatically.</p>
<h2>Medication</h2><p>Medication is charged only after a provider prescribes and you approve the plan. You may cancel for a full refund at any time before the pharmacy dispenses. Because prescription medications cannot be returned or resold, dispensed medication is not refundable, except: (a) medication that arrives damaged, outside temperature range or not as prescribed is replaced at no cost; and (b) shipments lost in transit are replaced or refunded.</p>
<h2>Subscriptions</h2><p>Plans renew on the cadence shown at checkout. Cancel any time in the portal before the next renewal to stop future charges. Multi-month plans are billed per shipment; unshipped months are refundable.</p>
<h2>Labs</h2><p>Lab fees are refundable until the sample is collected.</p>
<h2>How to request</h2><p>Email <a href="mailto:{SITE['support_email']}">{SITE['support_email']}</a> or use the portal. Refunds are issued to the original payment method.</p>''')
LEGAL["compounded-disclosure"] = ("Compounded Drug Disclosure", f'''<p class="dp-callout dp-callout--warn"><b>Compounded medications are not FDA-approved.</b> The U.S. Food and Drug Administration does not review compounded drugs for safety, effectiveness or quality before they are dispensed.</p>
<h2>What compounding is</h2><p>Compounding is the preparation of a medication by a licensed pharmacist for an individual patient based on a prescription. Section 503A of the Federal Food, Drug, and Cosmetic Act allows state-licensed pharmacies to compound using substances that are components of FDA-approved drugs, have a USP monograph, or appear on FDA's 503A bulks list. Section 503B allows FDA-registered outsourcing facilities to compound larger quantities under cGMP.</p>
<h2>When a provider may prescribe a compounded drug</h2><p>Only where the provider documents a clinical need that an FDA-approved product does not meet, such as a strength or form that is not commercially available, or an allergy to an ingredient in the approved product. Compounded drugs that are essentially copies of commercially available approved drugs are not permitted, and your provider will prescribe the approved product where one is appropriate.</p>
<h2>What you should know</h2><ul><li>Compounded drugs have not been tested in clinical trials in the compounded form and may vary in potency between batches.</li><li>Dosing errors have been reported with multi-dose vials and syringes. Follow the pharmacy's instructions exactly and ask your care team if unsure.</li><li>The pharmacy's name, licence number and beyond-use date appear on your label. Store as directed.</li><li>Report side effects to your provider and to FDA MedWatch at 1-800-FDA-1088.</li></ul>
<h2>Substances we do not compound</h2><p>Substances FDA has placed in Category 2 of its bulks list (identified significant safety risks) or that are not on any eligible list are never prescribed or dispensed through this platform. See <a href="/peptide-status/">peptide availability</a>.</p>''')
LEGAL["sms"] = ("SMS Terms", f'''<p>By opting in, you agree to receive recurring automated text messages from {esc(SITE['name'])} about your evaluation, orders, shipments and care-team messages at the mobile number you provided. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply.</p>
<p>Reply <b>STOP</b> to cancel at any time and <b>HELP</b> for help, or email <a href="mailto:{SITE['support_email']}">{SITE['support_email']}</a>. Carriers are not liable for delayed or undelivered messages. Text messages are not encrypted end to end; we keep health details out of texts and link you to the secure portal instead.</p>''')

def page_accessibility():
    return doc("Accessibility statement", f'<p>{esc(SITE["name"])} aims to meet WCAG 2.2 AA. The site uses semantic HTML, visible focus states, sufficient contrast, keyboard-operable menus and forms, and respects reduced-motion settings. If you have trouble using any part of the site or the intake, contact <a href="mailto:{SITE["support_email"]}">{SITE["support_email"]}</a> or call {esc(SITE["support_phone"])} and we will help you complete it another way.</p>', "/accessibility/")

def page_404():
    body = f'<section class="dp-doc"><div class="dp-doc__card"><h1>Page not found.</h1><div class="dp-doc__body"><p>The page may have moved. Try the <a href="/treatments/">treatments</a> page or <a href="/">go home</a>.</p></div></div></section>'
    return shell("Not found", body, "/404")

# ---- Write --------------------------------------------------------------------
def write(path, content):
    full = os.path.join(ROOT, path.strip("/"))
    if path.endswith("/") or not os.path.splitext(path)[1]:
        full = os.path.join(full, "index.html")
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f: f.write(content)
    return full

pages = {"/": page_home(), "/treatments/": page_treatments(), "/get-started/": page_get_started(), "/how-it-works/": page_how(), "/safety/": page_safety(),
         "/peptide-status/": page_status(), "/pharmacies/": page_pharmacies(), "/faq/": page_faq(), "/about/": page_about(), "/contact/": page_contact(), "/account/": page_account(), "/accessibility/": page_accessibility()}
for p in PRODUCTS: pages[f"/treatments/{p['slug']}/"] = page_product(p)
for k, (t, b) in LEGAL.items(): pages[f"/legal/{k}/"] = doc(t, b, f"/legal/{k}/", meta=f"Draft for counsel review · effective {TODAY}")
for path, content in pages.items(): write(path, content)
with open(os.path.join(ROOT, "assets", "js", "config.js"), "w", encoding="utf-8") as f: f.write("window.DPRX=" + DPRX_JSON + ";\n")
with open(os.path.join(ROOT, "404.html"), "w", encoding="utf-8") as f: f.write(page_404())
with open(os.path.join(ROOT, "robots.txt"), "w") as f: f.write(f"User-agent: *\nDisallow: /account/\nDisallow: /get-started/\nSitemap: https://{SITE['domain']}/sitemap.xml\n")
with open(os.path.join(ROOT, "sitemap.xml"), "w") as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>https://{SITE['domain']}{p}</loc></url>\n" for p in pages if p not in ("/account/", "/get-started/")) + "</urlset>\n")
print(f"built {len(pages) + 1} pages into {ROOT}")
