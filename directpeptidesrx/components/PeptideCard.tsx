import Link from "next/link";
import VialImg from "./VialImg";
import Icon from "./Icon";
import type { Peptide } from "@/lib/content";

/** Product card in the shop's layout: dotted image well with status pill, name, route, "From $", round blue button. */
export default function PeptideCard({ p, compact = false }: { p: Peptide; compact?: boolean }) {
  const href = `/get-started?treatment=${p.category}&peptide=${p.slug}`;
  return (
    <article id={p.slug} className="group panel flex flex-col overflow-hidden scroll-mt-28 hover:-translate-y-0.5 transition-transform">
      <Link href={href} className="relative block bg-mist dot-grid aspect-[4/3] overflow-hidden">
        <span className="absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-white shadow-soft px-2.5 py-1 text-[11px] font-semibold text-navy">
          <span className="w-1.5 h-1.5 rounded-full bg-blue" />
          Rx only
        </span>
        <VialImg
          slug={p.slug}
          alt={`${p.name} vial`}
          className="absolute inset-x-0 top-[6%] bottom-[2%] mx-auto w-auto h-[92%] transition-transform duration-500 group-hover:scale-[1.04]"
          sizes="(min-width: 768px) 260px, 70vw"
        />
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-semibold tracking-tight">
          <Link href={href}>{p.name}</Link>
        </h3>
        <p className="text-sm text-slate mt-0.5">{p.route}</p>
        {!compact && <p className="mt-3 text-sm text-slate leading-relaxed">{p.summary}</p>}
        <div className="mt-4 flex items-end justify-between gap-3">
          <p>
            <span className="block text-xs text-slate">From</span>
            <span className="block text-2xl font-bold tracking-tight">
              ${p.price}
              <span className="text-sm font-medium text-slate">/mo</span>
            </span>
          </p>
          <Link href={href} className="btn-round" aria-label={`Get started with ${p.name}`}>
            <Icon name="plus" className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
