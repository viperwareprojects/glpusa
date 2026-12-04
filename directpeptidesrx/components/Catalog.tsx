"use client";

import { useMemo, useState } from "react";
import PeptideCard from "./PeptideCard";
import Icon from "./Icon";
import { peptides, treatments } from "@/lib/content";

/**
 * The shop's /products layout: sticky catalog list on the left, title + search on the right, product grid below.
 * Search filters by name, tag, route and treatment; the sidebar scrolls the grid to a card.
 */
export default function Catalog() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return peptides;
    return peptides.filter((p) => {
      const t = treatments.find((x) => x.slug === p.category);
      return [p.name, p.tag, p.route, p.summary, t?.name ?? ""].join(" ").toLowerCase().includes(s);
    });
  }, [q]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 md:px-8 pt-8 md:pt-10 pb-6">
      <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-10 items-start">
        {/* Sidebar */}
        <aside className="hidden lg:block sticky top-[76px] max-h-[calc(100vh-96px)] overflow-y-auto pr-2 no-scrollbar">
          <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-slate mb-3">Treatment formulary</h2>
          <ul className="space-y-0.5">
            {treatments.map((t) => (
              <li key={t.slug} className="pt-3 first:pt-0">
                <p className="px-2.5 pb-1 text-[11px] font-semibold text-slate/80">{t.name}</p>
                <ul>
                  {peptides
                    .filter((p) => p.category === t.slug)
                    .map((p) => (
                      <li key={p.slug}>
                        <a
                          href={`#${p.slug}`}
                          className="block rounded-lg px-2.5 py-1.5 text-[14px] font-medium text-navy hover:bg-mist hover:text-blue transition-colors"
                        >
                          {p.name}
                        </a>
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main */}
        <div className="min-w-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-[34px] font-bold tracking-[-0.02em] text-navy">Explore our treatments</h1>
              <p className="mt-1.5 text-slate">
                Every peptide is prescribed by a licensed U.S. physician and compounded by a U.S. pharmacy, then shipped to your door.
              </p>
            </div>
            <form className="relative w-full md:w-[320px]" role="search" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="catalog-q" className="sr-only">
                Search treatments
              </label>
              <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate pointer-events-none" />
              <input
                id="catalog-q"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search peptides"
                autoComplete="off"
                className="w-full h-11 rounded-full border border-line bg-white pl-10 pr-4 text-[15px] outline-none focus:border-blue/50 focus:ring-4 focus:ring-blue/10 placeholder:text-slate/70"
              />
            </form>
          </div>

          <p className="mt-6 text-xs font-medium text-slate">
            {list.length} {list.length === 1 ? "treatment" : "treatments"}
            {q.trim() ? ` matching “${q.trim()}”` : ""}
          </p>

          {list.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-line bg-mist p-10 text-center">
              <p className="font-semibold">No treatments match that search.</p>
              <p className="mt-1 text-sm text-slate">Try a peptide name like BPC-157, or a goal like recovery.</p>
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 md:gap-6">
              {list.map((p) => (
                <PeptideCard key={p.slug} p={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
