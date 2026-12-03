import Link from "next/link";
import Vial from "./Vial";
import Icon from "./Icon";
import type { Peptide } from "@/lib/content";

export default function PeptideCard({ p, compact = false }: { p: Peptide; compact?: boolean }) {
  return (
    <article
      id={p.slug}
      className="group relative rounded-3xl bg-white border border-line p-5 md:p-6 flex flex-col hover:shadow-lift hover:-translate-y-0.5 transition-all scroll-mt-28"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full bg-sky text-blue text-xs font-medium px-2.5 py-1">{p.tag}</span>
        <span className="eyebrow !text-[0.65rem]">Rx only</span>
      </div>
      <div className="mt-4 flex items-center gap-5">
        <div className="w-20 shrink-0 rounded-2xl bg-mist dot-grid p-2">
          <Vial name={p.name.split(" / ")[0]} color={p.labelColor} className="w-full h-auto" />
        </div>
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
          <p className="text-sm text-slate mt-1">{p.route}</p>
        </div>
      </div>
      {!compact && (
        <>
          <p className="mt-4 text-[15px] text-slate leading-relaxed">{p.summary}</p>
          <ul className="mt-4 space-y-1.5">
            {p.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-navy">
                <Icon name="check" className="w-4 h-4 text-blue mt-0.5 shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="mt-auto pt-5">
        <Link
          href={`/get-started?treatment=${p.category}&peptide=${p.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue"
        >
          See if you qualify
          <Icon name="arrow" className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
