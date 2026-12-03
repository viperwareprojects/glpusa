type Props = {
  name: string;
  sub?: string;
  color?: string;
  className?: string;
  /** liquid tint; defaults to a faint blue */
  liquid?: string;
};

/**
 * A DirectPeptidesRx vial illustration in the style of the Direct Peptides product vials:
 * clear glass, white label with a colored band, flip-off aluminum cap.
 */
export default function Vial({ name, sub = "Rx only", color = "#007EFF", className = "", liquid = "#E6F1FF" }: Props) {
  const id = name.replace(/[^a-z0-9]/gi, "").toLowerCase();
  return (
    <svg viewBox="0 0 120 220" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`glass-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="0.7" stopColor="#dbe7f5" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={`cap-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#f4f6fa" />
          <stop offset="0.5" stopColor="#c9d1dd" />
          <stop offset="1" stopColor="#eef1f5" />
        </linearGradient>
        <linearGradient id={`liq-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor={liquid} />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      {/* shadow */}
      <ellipse cx="60" cy="212" rx="38" ry="5" fill="#1a1d33" opacity="0.08" />
      {/* body */}
      <rect x="22" y="46" width="76" height="160" rx="12" fill={`url(#liq-${id})`} />
      <rect x="22" y="46" width="76" height="160" rx="12" fill={`url(#glass-${id})`} />
      <rect x="22" y="46" width="76" height="160" rx="12" fill="none" stroke="#c7d2e2" strokeWidth="1.2" />
      {/* neck */}
      <rect x="34" y="30" width="52" height="22" rx="4" fill="#e9eef5" stroke="#c7d2e2" strokeWidth="1" />
      {/* cap */}
      <rect x="30" y="12" width="60" height="22" rx="5" fill={`url(#cap-${id})`} stroke="#aeb8c7" strokeWidth="1" />
      <rect x="40" y="6" width="40" height="10" rx="3" fill={color} />
      <rect x="40" y="6" width="40" height="10" rx="3" fill="#000" opacity="0.08" />
      {/* label */}
      <rect x="26" y="78" width="68" height="104" rx="4" fill="#ffffff" stroke="#e2e7f0" strokeWidth="1" />
      <rect x="26" y="78" width="68" height="18" rx="4" fill={color} />
      <rect x="26" y="88" width="68" height="8" fill={color} />
      {/* mark */}
      <circle cx="36" cy="87" r="4" fill="#fff" opacity="0.95" />
      <text x="44" y="90" fontFamily="var(--font-inter), Inter, sans-serif" fontSize="6.2" fontWeight="700" fill="#fff">
        Direct<tspan fontWeight="400">Peptides</tspan>
      </text>
      <text
        x="60"
        y="124"
        textAnchor="middle"
        fontFamily="var(--font-inter), Inter, sans-serif"
        fontSize={name.length > 12 ? 8.5 : name.length > 8 ? 10.5 : 13}
        fontWeight="700"
        fill="#292E4C"
      >
        {name}
      </text>
      <text
        x="60"
        y="138"
        textAnchor="middle"
        fontFamily="var(--font-mono), monospace"
        fontSize="5.6"
        fill="#5c6375"
        letterSpacing="0.6"
      >
        {sub.toUpperCase()}
      </text>
      <rect x="34" y="150" width="52" height="1" fill="#e2e7f0" />
      <text x="60" y="162" textAnchor="middle" fontFamily="var(--font-inter), Inter, sans-serif" fontSize="5" fill="#8a91a3">
        Compounded · Keep refrigerated
      </text>
      <rect x="36" y="168" width="48" height="6" rx="1" fill="#292E4C" opacity="0.12" />
      <rect x="40" y="168" width="2" height="6" fill="#292E4C" opacity="0.5" />
      <rect x="46" y="168" width="1" height="6" fill="#292E4C" opacity="0.5" />
      <rect x="52" y="168" width="3" height="6" fill="#292E4C" opacity="0.5" />
      <rect x="60" y="168" width="1" height="6" fill="#292E4C" opacity="0.5" />
      <rect x="66" y="168" width="2" height="6" fill="#292E4C" opacity="0.5" />
      <rect x="74" y="168" width="2" height="6" fill="#292E4C" opacity="0.5" />
      {/* highlight */}
      <rect x="28" y="54" width="6" height="144" rx="3" fill="#fff" opacity="0.7" />
    </svg>
  );
}
