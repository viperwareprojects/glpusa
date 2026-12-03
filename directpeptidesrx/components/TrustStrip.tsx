import Icon from "./Icon";
import { trustPoints } from "@/lib/content";

export default function TrustStrip({ variant = "inline" }: { variant?: "inline" | "marquee" }) {
  if (variant === "marquee") {
    const items = [...trustPoints, ...trustPoints];
    return (
      <div className="marquee overflow-hidden border-y border-line bg-white py-3.5">
        <div className="marquee-track gap-10 px-5">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-2 text-sm font-medium text-navy whitespace-nowrap">
              <span className="w-5 h-5 rounded-full bg-blue text-white flex items-center justify-center">
                <Icon name="check" className="w-3 h-3" />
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
