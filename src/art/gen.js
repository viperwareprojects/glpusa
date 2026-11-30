// GLPUSA product art — parametric SVG renders (original work).
// Vial, pen, tablet and bottle generators share one lighting model: key light upper-left,
// cylindrical shading via horizontal gradients, glass speculars, soft floor shadow.

const hex = (c) => c.replace('#', '');
const toRgb = (c) => {
  const h = hex(c);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const toHex = ([r, g, b]) =>
  '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (c, t, a) => {
  const A = toRgb(c), B = toRgb(t);
  return toHex(A.map((v, i) => v + (B[i] - v) * a));
};
const lighten = (c, a) => mix(c, '#ffffff', a);
const darken = (c, a) => mix(c, '#000000', a);
const sat = (c, a) => {
  const [r, g, b] = toRgb(c);
  const l = (r + g + b) / 3;
  return toHex([r, g, b].map((v) => l + (v - l) * (1 + a)));
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dimsAttr = (W, H, width, height) =>
  width || height ? ` width="${width || Math.round((height * W) / H)}" height="${height || Math.round((width * H) / W)}"` : '';
const FONT_UI = "Inter, 'Inter Tight', system-ui, sans-serif";
const FONT_DISPLAY = "'Inter Tight', Inter, system-ui, sans-serif";

/* ---------------------------------- VIAL ---------------------------------- */
// viewBox 400 x 960. Glass body 26..374 wide, liquid to the shoulder, clear neck with stopper,
// ribbed aluminum crimp, plastic flip-off cap. Label printed on glass.
function vial({
  tint = '#9EC4EF', name = 'tirzepatide', sub = '', brand = 'GLPUSA', rx = 'Rx only',
  id = 'v', tilt = 0, cap = '#ffffff', shadow = true, width, height,
} = {}) {
  const W = 400, H = 960;
  const t = sat(tint, 0.18);
  const tL = lighten(t, 0.4), tLL = lighten(t, 0.66), tD = darken(t, 0.16), tDD = darken(t, 0.36), tDeep = darken(t, 0.62);
  const capL = lighten(cap, 0.2), capD = darken(cap, 0.14), capDD = darken(cap, 0.3);
  const u = (s) => `${id}-${s}`;
  // outer glass silhouette
  const bodyPath = 'M104,266 C104,312 26,304 26,356 L26,894 Q26,918 50,918 L350,918 Q374,918 374,894 L374,356 C374,304 296,312 296,266 Z';
  // liquid: starts just below the shoulder, follows the body
  const liquidPath = 'M26,356 C26,318 90,322 104,296 L296,296 C310,322 374,318 374,356 L374,894 Q374,918 350,918 L50,918 Q26,918 26,894 Z';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"${dimsAttr(W, H, width, height)} role="img" aria-label="${esc(name)} ${esc(sub)} vial">
<defs>
  <linearGradient id="${u('glass')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="${tDD}" stop-opacity="0.55"/>
    <stop offset="0.06" stop-color="#ffffff" stop-opacity="0.55"/>
    <stop offset="0.2" stop-color="#ffffff" stop-opacity="0.85"/>
    <stop offset="0.45" stop-color="${tLL}" stop-opacity="0.7"/>
    <stop offset="0.8" stop-color="${tL}" stop-opacity="0.5"/>
    <stop offset="0.94" stop-color="#ffffff" stop-opacity="0.6"/>
    <stop offset="1" stop-color="${tDD}" stop-opacity="0.6"/>
  </linearGradient>
  <linearGradient id="${u('liquid')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="${tDD}"/>
    <stop offset="0.05" stop-color="${tD}"/>
    <stop offset="0.13" stop-color="${tLL}"/>
    <stop offset="0.22" stop-color="${tL}"/>
    <stop offset="0.46" stop-color="${t}"/>
    <stop offset="0.74" stop-color="${tD}"/>
    <stop offset="0.9" stop-color="${tDD}"/>
    <stop offset="0.96" stop-color="${tL}"/>
    <stop offset="1" stop-color="${tDD}"/>
  </linearGradient>
  <linearGradient id="${u('liquidV')}" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/>
    <stop offset="0.08" stop-color="#ffffff" stop-opacity="0"/>
    <stop offset="0.9" stop-color="${tDeep}" stop-opacity="0"/>
    <stop offset="1" stop-color="${tDeep}" stop-opacity="0.25"/>
  </linearGradient>
  <linearGradient id="${u('base')}" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="${tDeep}" stop-opacity="0"/>
    <stop offset="0.3" stop-color="${tDeep}" stop-opacity="0.22"/>
    <stop offset="0.55" stop-color="#ffffff" stop-opacity="0.45"/>
    <stop offset="0.75" stop-color="${tDeep}" stop-opacity="0.2"/>
    <stop offset="1" stop-color="${tDeep}" stop-opacity="0.5"/>
  </linearGradient>
  <linearGradient id="${u('crimp')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#6f737a"/>
    <stop offset="0.06" stop-color="#b4b7bd"/>
    <stop offset="0.2" stop-color="#eef0f2"/>
    <stop offset="0.32" stop-color="#fbfcfd"/>
    <stop offset="0.5" stop-color="#c4c7cc"/>
    <stop offset="0.7" stop-color="#979ba2"/>
    <stop offset="0.86" stop-color="#b9bcc2"/>
    <stop offset="0.95" stop-color="#dcdee1"/>
    <stop offset="1" stop-color="#6b6f76"/>
  </linearGradient>
  <linearGradient id="${u('crimpV')}" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.4"/>
    <stop offset="0.22" stop-color="#ffffff" stop-opacity="0"/>
    <stop offset="0.82" stop-color="#000000" stop-opacity="0"/>
    <stop offset="1" stop-color="#000000" stop-opacity="0.32"/>
  </linearGradient>
  <linearGradient id="${u('cap')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="${capDD}"/>
    <stop offset="0.07" stop-color="${capD}"/>
    <stop offset="0.22" stop-color="${capL}"/>
    <stop offset="0.5" stop-color="${cap}"/>
    <stop offset="0.82" stop-color="${capD}"/>
    <stop offset="1" stop-color="${capDD}"/>
  </linearGradient>
  <linearGradient id="${u('capTop')}" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/>
    <stop offset="0.4" stop-color="#ffffff" stop-opacity="0.2"/>
    <stop offset="1" stop-color="#000000" stop-opacity="0.1"/>
  </linearGradient>
  <linearGradient id="${u('neck')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.8"/>
    <stop offset="0.1" stop-color="#ffffff" stop-opacity="0.15"/>
    <stop offset="0.28" stop-color="#ffffff" stop-opacity="0.6"/>
    <stop offset="0.55" stop-color="#ffffff" stop-opacity="0.05"/>
    <stop offset="0.85" stop-color="#ffffff" stop-opacity="0.3"/>
    <stop offset="1" stop-color="#ffffff" stop-opacity="0.75"/>
  </linearGradient>
  <linearGradient id="${u('stopper')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#1c1e21"/>
    <stop offset="0.3" stop-color="#4b4e54"/>
    <stop offset="0.6" stop-color="#2a2d31"/>
    <stop offset="1" stop-color="#141618"/>
  </linearGradient>
  <pattern id="${u('ridges')}" width="7" height="10" patternUnits="userSpaceOnUse">
    <rect x="0" y="0" width="1.6" height="10" fill="#000" opacity="0.14"/>
    <rect x="3.2" y="0" width="1" height="10" fill="#fff" opacity="0.3"/>
  </pattern>
  <clipPath id="${u('bodyClip')}"><path d="${bodyPath}"/></clipPath>
  <filter id="${u('b2')}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2"/></filter>
  <filter id="${u('b5')}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
  <filter id="${u('b14')}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="${u('shadow')}" x="-40%" y="-250%" width="180%" height="600%"><feGaussianBlur stdDeviation="9"/></filter>
</defs>
${shadow ? `<ellipse cx="200" cy="936" rx="160" ry="12" fill="${tDeep}" opacity="0.4" filter="url(#${u('shadow')})"/>
<ellipse cx="200" cy="933" rx="112" ry="6" fill="${tDeep}" opacity="0.4" filter="url(#${u('b5')})"/>` : ''}
<g transform="rotate(${tilt} 200 600)">
  <!-- glass silhouette (clear, refracting the tint) -->
  <path d="${bodyPath}" fill="url(#${u('glass')})"/>
  <g clip-path="url(#${u('bodyClip')})">
    <!-- liquid -->
    <path d="${liquidPath}" fill="url(#${u('liquid')})"/>
    <path d="${liquidPath}" fill="url(#${u('liquidV')})"/>
    <!-- meniscus -->
    <path d="M30,356 C60,334 340,334 370,356" stroke="#ffffff" stroke-opacity="0.7" stroke-width="3" fill="none" filter="url(#${u('b2')})"/>
    <path d="M30,362 C60,340 340,340 370,362" stroke="${tDeep}" stroke-opacity="0.25" stroke-width="3" fill="none" filter="url(#${u('b2')})"/>
    <!-- thick glass base -->
    <rect x="26" y="862" width="348" height="56" fill="url(#${u('base')})"/>
    <!-- speculars -->
    <rect x="66" y="372" width="48" height="490" rx="24" fill="#ffffff" opacity="0.28" filter="url(#${u('b14')})"/>
    <rect x="44" y="366" width="10" height="500" rx="5" fill="#ffffff" opacity="0.75" filter="url(#${u('b2')})"/>
    <rect x="350" y="372" width="9" height="492" rx="4" fill="#ffffff" opacity="0.6" filter="url(#${u('b2')})"/>
    <rect x="330" y="400" width="14" height="440" rx="7" fill="#ffffff" opacity="0.18" filter="url(#${u('b5')})"/>
    <!-- shoulder sheen -->
    <path d="M26,356 C26,304 104,312 104,266 L296,266 C296,312 374,304 374,356 Z" fill="#ffffff" opacity="0.28"/>
    <path d="M60,330 C90,300 310,300 340,330" stroke="#ffffff" stroke-opacity="0.7" stroke-width="4" fill="none" filter="url(#${u('b2')})"/>
  </g>
  <path d="${bodyPath}" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2.5"/>
  <path d="${bodyPath}" fill="none" stroke="${tDeep}" stroke-opacity="0.18" stroke-width="1"/>
  <!-- neck glass with stopper -->
  <rect x="104" y="176" width="192" height="92" fill="${t}" opacity="0.16"/>
  <rect x="124" y="178" width="152" height="52" rx="10" fill="url(#${u('stopper')})"/>
  <rect x="124" y="218" width="152" height="12" fill="#0e1012" opacity="0.6"/>
  <rect x="104" y="176" width="192" height="92" fill="url(#${u('neck')})"/>
  <rect x="104" y="176" width="192" height="92" fill="none" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2"/>
  <!-- aluminum crimp -->
  <rect x="68" y="76" width="264" height="90" rx="8" fill="url(#${u('crimp')})"/>
  <rect x="68" y="76" width="264" height="90" rx="8" fill="url(#${u('ridges')})"/>
  <rect x="68" y="76" width="264" height="90" rx="8" fill="url(#${u('crimpV')})"/>
  <rect x="62" y="158" width="276" height="20" rx="7" fill="url(#${u('crimp')})"/>
  <rect x="62" y="158" width="276" height="20" rx="7" fill="#000" opacity="0.18"/>
  <rect x="98" y="174" width="204" height="7" rx="3" fill="url(#${u('crimp')})" opacity="0.9"/>
  <!-- flip-off cap -->
  <rect x="54" y="24" width="292" height="58" rx="17" fill="url(#${u('cap')})"/>
  <rect x="54" y="24" width="292" height="58" rx="17" fill="url(#${u('capTop')})"/>
  <rect x="72" y="29" width="256" height="6" rx="3" fill="#ffffff" opacity="0.85"/>
  <!-- printed label -->
  <g fill="#ffffff" font-family="${FONT_UI}">
    <text x="58" y="500" font-size="33" font-weight="500" letter-spacing="-0.4">${esc(name)}</text>
    ${sub ? `<text x="58" y="538" font-size="23" font-weight="400" opacity="0.92">${esc(sub)}</text>` : ''}
    ${rx ? `<text x="58" y="866" font-size="24" font-weight="400" opacity="0.95">${esc(rx)}</text>` : ''}
    <text transform="translate(322 640) rotate(-90)" text-anchor="middle" font-family="${FONT_DISPLAY}" font-size="82" font-weight="700" letter-spacing="-3">${esc(brand)}</text>
  </g>
</g>
</svg>`;
}

/* ---------------------------------- PEN ----------------------------------- */
// viewBox 320 x 1100. Chunky multi-dose pen: colored cap with clip, white body with label,
// dose window, ribbed dial, injection button in the compound color.
function pen({
  tint = '#9EC4EF', name = 'semaglutide', sub = '', brand = 'GLPUSA', dose = '0.25', unit = 'MG',
  id = 'p', tilt = 0, shadow = true, width, height,
} = {}) {
  const W = 320, H = 1100;
  const t = sat(tint, 0.12);
  const tL = lighten(t, 0.35), tLL = lighten(t, 0.62), tD = darken(t, 0.2), tDD = darken(t, 0.42), tDeep = darken(t, 0.62);
  const u = (s) => `${id}-${s}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"${dimsAttr(W, H, width, height)} role="img" aria-label="${esc(name)} ${esc(sub)} pen">
<defs>
  <linearGradient id="${u('cap')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="${tDD}"/>
    <stop offset="0.07" stop-color="${tD}"/>
    <stop offset="0.2" stop-color="${tLL}"/>
    <stop offset="0.34" stop-color="${tL}"/>
    <stop offset="0.58" stop-color="${t}"/>
    <stop offset="0.84" stop-color="${tD}"/>
    <stop offset="1" stop-color="${tDD}"/>
  </linearGradient>
  <linearGradient id="${u('bodyW')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#b9bdc3"/>
    <stop offset="0.07" stop-color="#e0e2e5"/>
    <stop offset="0.2" stop-color="#ffffff"/>
    <stop offset="0.42" stop-color="#fafbfc"/>
    <stop offset="0.72" stop-color="#e3e5e8"/>
    <stop offset="0.9" stop-color="#cdd0d4"/>
    <stop offset="1" stop-color="#a9adb3"/>
  </linearGradient>
  <linearGradient id="${u('metal')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#6e7279"/>
    <stop offset="0.2" stop-color="#eceef0"/>
    <stop offset="0.5" stop-color="#b4b8be"/>
    <stop offset="0.8" stop-color="#969aa1"/>
    <stop offset="1" stop-color="#63676e"/>
  </linearGradient>
  <linearGradient id="${u('dark')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#15171a"/>
    <stop offset="0.3" stop-color="#3a3d42"/>
    <stop offset="0.7" stop-color="#24262a"/>
    <stop offset="1" stop-color="#0f1012"/>
  </linearGradient>
  <linearGradient id="${u('topCap')}" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.8"/>
    <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.08"/>
    <stop offset="1" stop-color="#000000" stop-opacity="0.1"/>
  </linearGradient>
  <filter id="${u('shadow')}" x="-60%" y="-300%" width="220%" height="700%"><feGaussianBlur stdDeviation="8"/></filter>
  <filter id="${u('blur')}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
${shadow ? `<ellipse cx="160" cy="1078" rx="100" ry="9" fill="${tDeep}" opacity="0.42" filter="url(#${u('shadow')})"/>` : ''}
<g transform="rotate(${tilt} 160 560)">
  <!-- cap -->
  <rect x="84" y="28" width="152" height="476" rx="44" fill="url(#${u('cap')})"/>
  <rect x="84" y="28" width="152" height="90" rx="44" fill="url(#${u('topCap')})"/>
  <rect x="104" y="64" width="9" height="416" rx="4.5" fill="#ffffff" opacity="0.6" filter="url(#${u('blur')})"/>
  <rect x="210" y="90" width="5" height="380" rx="2.5" fill="#ffffff" opacity="0.35" filter="url(#${u('blur')})"/>
  <!-- pocket clip -->
  <path d="M212,80 Q236,80 236,104 L236,380 Q236,396 220,396 L212,396 Z" fill="${tDD}"/>
  <path d="M214,84 Q232,84 232,104 L232,376 Q232,392 218,392 L214,392 Z" fill="url(#${u('cap')})" opacity="0.8"/>
  <!-- cap ring -->
  <rect x="78" y="498" width="164" height="24" rx="9" fill="url(#${u('metal')})"/>
  <!-- body -->
  <rect x="90" y="518" width="140" height="470" rx="20" fill="url(#${u('bodyW')})"/>
  <rect x="106" y="536" width="7" height="436" rx="3.5" fill="#ffffff" opacity="0.7" filter="url(#${u('blur')})"/>
  <rect x="90" y="546" width="140" height="290" fill="${t}" opacity="0.16"/>
  <g font-family="${FONT_UI}" fill="#1b2230">
    <text transform="translate(150 692) rotate(-90)" text-anchor="middle" font-family="${FONT_DISPLAY}" font-size="52" font-weight="700" letter-spacing="-2">${esc(brand)}</text>
    <text transform="translate(200 692) rotate(-90)" text-anchor="middle" font-size="19" font-weight="500" fill="#3c4556">${esc(name)}${sub ? ' · ' + esc(sub) : ''}</text>
  </g>
  <!-- dose window -->
  <rect x="116" y="856" width="88" height="66" rx="10" fill="url(#${u('dark')})"/>
  <rect x="120" y="860" width="80" height="58" rx="8" fill="#0b0d10"/>
  <text x="160" y="902" text-anchor="middle" font-family="${FONT_UI}" font-size="32" font-weight="600" fill="#f4f6f8">${esc(dose)}</text>
  <text x="160" y="942" text-anchor="middle" font-family="${FONT_UI}" font-size="12" font-weight="600" fill="#5a6373" letter-spacing="1.5">${esc(unit)}</text>
  <!-- dial -->
  <rect x="92" y="988" width="136" height="54" rx="14" fill="url(#${u('metal')})"/>
  <g opacity="0.35">${Array.from({ length: 11 }, (_, i) => `<rect x="${102 + i * 11.8}" y="994" width="2" height="42" fill="#000"/>`).join('')}</g>
  <!-- injection button -->
  <rect x="108" y="1040" width="104" height="28" rx="10" fill="${tD}"/>
  <rect x="108" y="1040" width="104" height="13" rx="6.5" fill="#ffffff" opacity="0.3"/>
</g>
</svg>`;
}

/* --------------------------------- TABLET --------------------------------- */
function tablet({ tint = '#C9B8F2', id = 't', tilt = -18, shadow = true, width, height } = {}) {
  const W = 600, H = 440;
  const t = sat(tint, 0.2);
  const tL = lighten(t, 0.3), tD = darken(t, 0.22), tDD = darken(t, 0.42), tDeep = darken(t, 0.6);
  const u = (s) => `${id}-${s}`;
  const emboss = (x, txt) => `<g font-family="${FONT_DISPLAY}" font-size="92" font-weight="800" letter-spacing="-3" text-anchor="middle">
    <text x="${x}" y="242" fill="#ffffff" fill-opacity="0.55" transform="translate(-2 -2)">${esc(txt)}</text>
    <text x="${x}" y="242" fill="${tDD}" transform="translate(1.5 1.5)">${esc(txt)}</text>
    <text x="${x}" y="242" fill="${tD}">${esc(txt)}</text>
  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"${dimsAttr(W, H, width, height)} role="img" aria-label="GLPUSA tablet">
<defs>
  <radialGradient id="${u('pill')}" cx="0.32" cy="0.28" r="0.95">
    <stop offset="0" stop-color="${tL}"/>
    <stop offset="0.45" stop-color="${t}"/>
    <stop offset="0.85" stop-color="${tD}"/>
    <stop offset="1" stop-color="${tDD}"/>
  </radialGradient>
  <linearGradient id="${u('edge')}" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/>
    <stop offset="0.5" stop-color="#ffffff" stop-opacity="0"/>
    <stop offset="1" stop-color="#000000" stop-opacity="0.22"/>
  </linearGradient>
  <filter id="${u('grain')}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="7" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0"/>
  </filter>
  <filter id="${u('shadow')}" x="-30%" y="-80%" width="160%" height="300%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="${u('soft')}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
  <clipPath id="${u('clip')}"><rect x="40" y="90" width="520" height="240" rx="120"/></clipPath>
</defs>
${shadow ? `<ellipse cx="300" cy="372" rx="210" ry="22" fill="${tDeep}" opacity="0.32" filter="url(#${u('shadow')})"/>` : ''}
<g transform="rotate(${tilt} 300 210)">
  <rect x="40" y="90" width="520" height="240" rx="120" fill="url(#${u('pill')})"/>
  <rect x="40" y="90" width="520" height="240" rx="120" fill="url(#${u('edge')})"/>
  <g clip-path="url(#${u('clip')})"><rect x="40" y="90" width="520" height="240" filter="url(#${u('grain')})"/></g>
  <rect x="48" y="98" width="504" height="224" rx="112" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" filter="url(#${u('soft')})"/>
  <path d="M300,100 L300,322" stroke="${tDD}" stroke-opacity="0.35" stroke-width="3"/>
  <path d="M303,100 L303,322" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
  ${emboss(172, 'GLP')}
  ${emboss(430, 'USA')}
</g>
</svg>`;
}

/* ------------------------------ TABLET BOTTLE ----------------------------- */
function bottle({ tint = '#C9B8F2', name = 'semaglutide', sub = '', brand = 'GLPUSA', rx = 'Rx only', count = '30 tablets', id = 'b', tilt = 0, shadow = true, width, height } = {}) {
  const W = 420, H = 760;
  const t = sat(tint, 0.1);
  const tL = lighten(t, 0.4), tD = darken(t, 0.2), tDD = darken(t, 0.4), tDeep = darken(t, 0.6);
  const u = (s) => `${id}-${s}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"${dimsAttr(W, H, width, height)} role="img" aria-label="${esc(name)} tablets bottle">
<defs>
  <linearGradient id="${u('body')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#cfd3d8"/>
    <stop offset="0.07" stop-color="#eef0f2"/>
    <stop offset="0.22" stop-color="#ffffff"/>
    <stop offset="0.5" stop-color="#f7f8f9"/>
    <stop offset="0.8" stop-color="#e2e5e9"/>
    <stop offset="0.94" stop-color="#f2f3f5"/>
    <stop offset="1" stop-color="#c2c6cc"/>
  </linearGradient>
  <linearGradient id="${u('cap')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="${tDD}"/>
    <stop offset="0.1" stop-color="${tD}"/>
    <stop offset="0.25" stop-color="${tL}"/>
    <stop offset="0.5" stop-color="${t}"/>
    <stop offset="0.8" stop-color="${tD}"/>
    <stop offset="1" stop-color="${tDD}"/>
  </linearGradient>
  <linearGradient id="${u('label')}" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="${tD}"/>
    <stop offset="0.2" stop-color="${tL}"/>
    <stop offset="0.5" stop-color="${t}"/>
    <stop offset="0.85" stop-color="${tD}"/>
    <stop offset="1" stop-color="${tDD}"/>
  </linearGradient>
  <pattern id="${u('ridges')}" width="8" height="10" patternUnits="userSpaceOnUse">
    <rect x="0" y="0" width="2" height="10" fill="#000" opacity="0.12"/>
    <rect x="4" y="0" width="1.2" height="10" fill="#fff" opacity="0.25"/>
  </pattern>
  <filter id="${u('shadow')}" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="${u('blur')}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
</defs>
${shadow ? `<ellipse cx="210" cy="738" rx="150" ry="12" fill="${tDeep}" opacity="0.35" filter="url(#${u('shadow')})"/>` : ''}
<g transform="rotate(${tilt} 210 420)">
  <rect x="56" y="24" width="308" height="112" rx="18" fill="url(#${u('cap')})"/>
  <rect x="56" y="24" width="308" height="112" rx="18" fill="url(#${u('ridges')})"/>
  <rect x="72" y="28" width="276" height="8" rx="4" fill="#ffffff" opacity="0.6"/>
  <rect x="56" y="118" width="308" height="18" rx="6" fill="#000" opacity="0.14"/>
  <rect x="74" y="134" width="272" height="30" fill="url(#${u('body')})"/>
  <path d="M74,164 C74,150 40,180 40,214 L40,700 Q40,724 64,724 L356,724 Q380,724 380,700 L380,214 C380,180 346,150 346,164 Z" fill="url(#${u('body')})"/>
  <rect x="40" y="236" width="340" height="420" fill="url(#${u('label')})"/>
  <rect x="40" y="236" width="340" height="420" fill="#ffffff" opacity="0.06"/>
  <rect x="56" y="250" width="14" height="396" rx="7" fill="#ffffff" opacity="0.5" filter="url(#${u('blur')})"/>
  <g fill="#ffffff" font-family="${FONT_UI}">
    <text x="66" y="300" font-family="${FONT_DISPLAY}" font-size="52" font-weight="700" letter-spacing="-2">${esc(brand)}</text>
    <text x="66" y="366" font-size="30" font-weight="500">${esc(name)}</text>
    ${sub ? `<text x="66" y="402" font-size="22" opacity="0.92">${esc(sub)}</text>` : ''}
    <text x="66" y="600" font-size="20" opacity="0.92">${esc(count)}</text>
    ${rx ? `<text x="66" y="632" font-size="20" opacity="0.92">${esc(rx)}</text>` : ''}
  </g>
</g>
</svg>`;
}

module.exports = { vial, pen, tablet, bottle, mix, lighten, darken, sat };
