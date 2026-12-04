import Icon from "./Icon";
import { trustPoints } from "@/lib/content";

/** Navy ticker bar with white check badges, as on the Direct Peptides shop. */
export default function TrustStrip({ variant = "marquee" }: { variant?: "inline" | "marquee" }) {
  if (variant === "marquee") {
    const items = [...trustPoints, ...trustPoints, ...trustPoints];
    return (
      <div className="marquee overflow-hidden bg-navy text-white">
        <div className="marquee-track gap-12 px-6 py-2.5">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-2.5 text-[13px] font-medium whitespace-nowrap">
              <span className="w-4 h-4 rounded-full bg-white text-navy flex items-center justify-center">
                <Icon name="check" className="w-2.5 h-2.5" />
              </span>
              {t.label}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
      {trustPoints.map((t) => (
        <li key={t.label} className="flex items-center gap-2.5 text-[15px] text-navy">
          <span className="text-blue">
            <Icon name={t.icon} className="w-5 h-5" />
          </span>
          {t.label}
        </li>
      ))}
    </ul>
  );
}
