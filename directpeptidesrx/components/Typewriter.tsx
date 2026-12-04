"use client";

import { useEffect, useState } from "react";

/** Types each phrase out, pauses, deletes it and moves to the next. Mirrors the shop hero. */
export default function Typewriter({ phrases, className = "" }: { phrases: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = phrases[i % phrases.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === full) {
      t = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text === "") {
      setDeleting(false);
      setI((n) => (n + 1) % phrases.length);
    } else {
      t = setTimeout(
        () => setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)),
        deleting ? 28 : 55,
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, phrases]);

  return (
    <span className={`caret ${className}`} aria-live="polite">
      {text || " "}
    </span>
  );
}
