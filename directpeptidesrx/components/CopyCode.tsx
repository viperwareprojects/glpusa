"use client";

import { useState } from "react";

export default function CopyCode({ code }: { code: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="inline-flex items-center gap-2 rounded-full border-2 border-blue/30 bg-white pl-4 pr-1.5 py-1.5 font-mono font-semibold tracking-[0.12em] text-navy"
      aria-label={`Copy code ${code}`}
    >
      {code}
      <span className="rounded-full bg-blue text-white text-xs font-sans font-semibold tracking-normal px-3 py-1.5">
        {done ? "Copied" : "Copy"}
      </span>
    </button>
  );
}
