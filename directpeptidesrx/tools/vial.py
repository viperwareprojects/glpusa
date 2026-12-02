"""A Direct Peptides-style vial drawn in SVG: white flip-off cap, aluminium crimp, glass body,
lyophilised cake, and the DP label layout (wordmark line, name, generic, blue strength band).
Used wherever the exact render file is not present in assets/vials/."""
import html, re

def esc(s): return html.escape(str(s), quote=True)
FONT = "Inter, -apple-system, Segoe UI, Roboto, sans-serif"

def vial_svg(p, uid="", standalone=False):
    name = p["name"]; strength = (p.get("strengths") or [""])[0]; generic = p.get("generic", "")
    fs = 20 if len(name) <= 16 else 16 if len(name) <= 22 else 13
    tl = ' textLength="140" lengthAdjust="spacingAndGlyphs"' if len(name) * fs * 0.58 > 140 else ""
    gen = generic if len(generic) <= 34 else generic[:33].rstrip() + "…"
    st = strength if len(strength) <= 16 else strength[:15] + "…"
    u = (uid or "") + re.sub(r"[^a-z0-9]", "", p["slug"])
    reg = "Not FDA-approved · compounded" if p["reg"] != "fda-approved" else "FDA-approved product"
    head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 284 440">' if standalone else f'<svg class="dp-vial__svg" viewBox="0 0 284 440" role="img" aria-label="{esc(name)} vial">'
    return (head +
f'''<defs>
<linearGradient id="g{u}" x1="0" x2="1"><stop offset="0" stop-color="#D9E1EC"/><stop offset=".18" stop-color="#F7F9FC"/><stop offset=".55" stop-color="#EEF2F7"/><stop offset=".82" stop-color="#F9FBFD"/><stop offset="1" stop-color="#CBD5E1"/></linearGradient>
<linearGradient id="c{u}" x1="0" x2="1"><stop offset="0" stop-color="#E4E8EF"/><stop offset=".3" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D0D6DF"/></linearGradient>
<linearGradient id="a{u}" x1="0" x2="1"><stop offset="0" stop-color="#8E98A8"/><stop offset=".25" stop-color="#E6EAF0"/><stop offset=".6" stop-color="#B7BFCC"/><stop offset="1" stop-color="#7C8798"/></linearGradient>
<linearGradient id="k{u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9EEF4"/></linearGradient>
</defs>
<ellipse cx="142" cy="418" rx="86" ry="10" fill="#0E1230" opacity=".14"/>
<rect x="94" y="26" width="96" height="40" rx="9" fill="url(#c{u})" stroke="#CBD2DC"/>
<rect x="104" y="30" width="22" height="30" rx="6" fill="#fff" opacity=".8"/>
<rect x="86" y="62" width="112" height="34" rx="5" fill="url(#a{u})"/>
<rect x="86" y="70" width="112" height="2" fill="#fff" opacity=".5"/>
<rect x="98" y="96" width="88" height="26" fill="url(#g{u})"/>
<path d="M98 122 Q98 112 72 128 L62 150 L62 392 Q62 410 80 410 L204 410 Q222 410 222 392 L222 150 L212 128 Q186 112 186 122 Z" fill="url(#g{u})" stroke="#C7D0DC" stroke-width="1.2"/>
<rect x="72" y="352" width="140" height="50" rx="8" fill="url(#k{u})"/>
<rect x="76" y="140" width="10" height="250" rx="5" fill="#fff" opacity=".55"/>
<rect x="66" y="168" width="152" height="176" rx="4" fill="#fff" stroke="#DCE3EC"/>
<circle cx="78" cy="188" r="4" fill="#007EFF"/>
<text x="86" y="192" font-family="{FONT}" font-size="10.5" font-weight="600" fill="#292E4C">Direct Peptides <tspan fill="#007EFF">Rx</tspan></text>
<text x="74" y="226" font-family="{FONT}" font-size="{fs}" font-weight="700" fill="#292E4C" letter-spacing="-.4"{tl}>{esc(name)}</text>
<text x="74" y="242" font-family="{FONT}" font-size="8.5" fill="#6C7180">{esc(gen)}</text>
<rect x="66" y="254" width="152" height="26" fill="#007EFF"/>
<text x="74" y="271" font-family="{FONT}" font-size="11.5" font-weight="700" fill="#fff">{esc(st)}</text>
<rect x="174" y="179" width="36" height="14" rx="4" fill="#292E4C"/><text x="192" y="189" text-anchor="middle" font-family="{FONT}" font-size="7.5" font-weight="700" fill="#fff" letter-spacing=".6">RX ONLY</text>
<text x="74" y="300" font-family="{FONT}" font-size="8" fill="#292E4C">Store at 2–8°C · Keep out of reach of children</text>
<text x="74" y="313" font-family="{FONT}" font-size="7.5" fill="#6C7180">Dispensed by a licensed U.S. pharmacy</text>
<text x="74" y="325" font-family="{FONT}" font-size="7.5" fill="#6C7180">Lot · BUD · Rx # printed by pharmacy</text>
<text x="74" y="337" font-family="{FONT}" font-size="7" fill="#9AA3B2">{reg}</text>
</svg>''')
