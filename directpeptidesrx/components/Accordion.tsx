"use client";

import { useState } from "react";
import Icon from "./Icon";

type Item = { q: string; a: string };

export default function Accordion({ items, defaultOpen = 0 }: { items: Item[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="divide-y divide-line border-t border-b border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-6 py-6 text-left group"
            >
              <span className="text-lg md:text-xl font-medium text-navy group-hover:text-blue transition-colors">{it.q}</span>
              <span
                className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                  isOpen ? "bg-blue border-blue text-white rotate-180" : "border-line text-navy"
                }`}
              >
                <Icon name={isOpen ? "minus" : "plus"} className="w-4 h-4" />
              </span>
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-12 text-slate leading-relaxed max-w-3xl">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
