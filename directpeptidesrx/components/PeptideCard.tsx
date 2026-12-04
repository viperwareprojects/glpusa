import Link from "next/link";
import VialImg from "./VialImg";
import Icon from "./Icon";
import type { Peptide } from "@/lib/content";

/**
 * Product card in the shop's catalog layout (directpeptides.shop/products): square studio well with a
 * floor shadow, info strip, name + availability pill, subline, chips, "From $" and a round blue button.
 * `rail` puts the availability pill in the well (the homepage product rail); `grid` puts it beside the name.
 */
export default function PeptideCard({ p, compact = false, layout = "grid" }: { p: Peptide; compact?: boolean; layout?: "grid" | "rail" }) {
  const href = `/get-started?treatment=${p.category}&peptide=${p.slug}`;
  const detail = `/peptides/${p.slug}`;
  const pill = (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#BBF7D0] bg-[#ECFDF3] px-1.5 py-0.5 text-[10px] font-bold leading-[1.3] text-[#15803D]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
      Available
    </span>
  );
  return (
    <article
      id={p.slug}
      className="group relative flex flex-col min-w-0 overflow-hidden rounded-2xl border border-navy/10 bg-white/90 shadow-[0_1px_2px_rgba(41,46,76,.06),0_1px_3px_rgba(41,46,76,.04)] scroll-mt-28 transition-[border-color,transform] duration-200 hover:border-navy/30"
    >
      {/* Studio well */}
      <Link
        href={detail}
        className="relative block aspect-square overflow-hidden bg-[linear-gradient(180deg,#f7f8fb_46%,#eceff5)]"
        aria-label={`${p.name}: details`}
        tabIndex={-1}
      >
        {layout === "rail" && (
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white shadow-soft px-2.5 py-1 text-[11px] font-semibold text-navy">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
            Available
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute left-1/2 bottom-[4.5%] w-1/2 h-[6%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(72,76,96,.22),transparent)]"
        />
        <VialImg
          slug={p.slug}
          alt={`${p.name} vial`}
          className="absolute inset-x-0 top-[6%] mx-auto w-auto h-[88%] transition-transform duration-500 group-hover:scale-[1.05]"
          imgClassName="drop-shadow-[0_10px_8px_rgba(72,76,96,.16)] drop-shadow-[0_2px_3px_rgba(72,76,96,.10)]"
          sizes="(min-width: 1024px) 280px, (min-width: 768px) 40vw, 80vw"
        />
      </Link>

      {/* Strip (the shop's "COA verified · View COA" row) */}
      <Link
        href="/how-it-works"
        className="relative z-[2] flex items-center gap-1.5 px-3 py-[7px] border-b border-navy/10 bg-[#f7f8fb] text-xs leading-[1.3] text-navy hover:bg-[#eef1f6] transition-colors"
      >
        <Icon name="check" className="w-[15px] h-[15px] text-blue shrink-0" />
        <span className="mr-auto font-bold">Physician reviewed</span>
        <span className="font-semibold text-slate whitespace-nowrap">How it works ›</span>
      </Link>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4">
        <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-bold leading-[1.25] tracking-[-0.01em] text-navy">
          <Link href={detail} className="after:absolute after:inset-0 after:z-[1]">
            {p.name}
          </Link>
          {layout === "grid" && pill}
        </h3>
        <p className="mt-1.5 text-xs font-medium text-[#4A4E66]">{p.route}</p>
        {!compact && (
          <div className="flex flex-wrap gap-1.5 pt-2 pb-3.5">
            {[p.tag, "Rx only", "Compounded in USA"].map((c, i) => (
              <span
                key={c}
                className={`inline-flex items-center rounded-full border border-navy/10 px-2 py-0.5 text-[11px] font-semibold leading-normal text-[#4A4E66] ${
                  i === 2 ? "bg-transparent" : "bg-navy/5"
                }`}
              >
                {c}
              </span>
            ))}
          </div>
        )}
        <div className={`mt-auto flex items-center justify-between gap-2 ${compact ? "pt-3" : ""}`}>
          <p className="flex flex-col leading-none">
            <span className="mb-1 text-[11px] font-medium text-[#4A4E66]">From</span>
            <span className="text-[17px] font-bold tracking-[-0.01em] text-navy">
              ${p.price}
              <span className="text-xs font-medium text-[#4A4E66]">/mo</span>
            </span>
          </p>
          <Link
            href={href}
            className="relative z-[2] grid place-items-center w-7 h-7 rounded-full bg-blue text-white hover:bg-blue-deep transition-colors before:absolute before:-inset-2"
            aria-label={`Get started with ${p.name}`}
          >
            <Icon name="plus" className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
