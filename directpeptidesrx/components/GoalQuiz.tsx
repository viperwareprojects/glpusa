"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";

type Props = {
  title: string;
  options: string[];
  treatment: string;
  tone?: "sky" | "sand" | "mist" | "mint";
};

const toneClass: Record<string, string> = {
  sky: "bg-sky",
  sand: "bg-sand",
  mist: "bg-mist",
  mint: "bg-mint",
};

export default function GoalQuiz({ title, options, treatment, tone = "sky" }: Props) {
  const [picked, setPicked] = useState<string | null>(null);
  const all = "All of the above";
  const href = `/get-started?treatment=${treatment}${picked ? `&goal=${encodeURIComponent(picked)}` : ""}`;

  return (
    <div className={`rounded-3xl p-6 md:p-7 flex flex-col h-full ${toneClass[tone]}`}>
      <h3 className="display text-2xl md:text-[1.75rem] leading-tight mb-6">{title}</h3>
      <div className="mt-auto space-y-2.5">
        {options.map((o) => {
          const active = picked === o;
          return (
            <button
              key={o}
              type="button"
              onClick={() => setPicked(o)}
              className={`w-full rounded-full px-4 py-2.5 text-sm font-medium text-left flex items-center justify-between transition-all border ${
                active
                  ? "bg-navy text-white border-navy"
                  : "bg-white text-navy border-white hover:border-blue/40 hover:shadow-soft"
              }`}
            >
              <span>{o}</span>
              {active && <Icon name="check" className="w-4 h-4" />}
            </button>
          );
        })}
        <Link
          href={href}
          onClick={() => !picked && setPicked(all)}
          className="btn btn-primary w-full !justify-between"
        >
          <span>{picked && picked !== all ? "Continue" : all}</span>
          <Icon name="arrow" className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
