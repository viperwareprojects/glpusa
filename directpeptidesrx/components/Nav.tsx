"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import { treatments } from "@/lib/content";

const simpleLinks = [
  { label: "Peptides", href: "/peptides" },
  { label: "How it works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/85 backdrop-blur-xl transition-shadow ${
        scrolled ? "shadow-[0_1px_0_0_var(--color-line)]" : ""
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="DirectPeptidesRx home" onClick={() => setOpen(false)}>
          <Logo height={24} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 text-[15px] font-medium text-navy">
          <div className="relative" onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
            <button
              type="button"
              className="flex items-center gap-1 px-3.5 py-2 rounded-full hover:bg-mist transition-colors"
              aria-expanded={menu}
              onClick={() => setMenu((m) => !m)}
            >
              Treatments
              <Icon name="chevron" className={`w-4 h-4 transition-transform ${menu ? "rotate-180" : ""}`} />
            </button>
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 transition-all ${
                menu ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="w-[720px] rounded-3xl bg-white shadow-lift border border-line p-3 grid grid-cols-2 gap-1">
                {treatments.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/treatments/${t.slug}`}
                    onClick={() => setMenu(false)}
                    className="group flex items-start gap-3 rounded-2xl p-3 hover:bg-sky-2 transition-colors"
                  >
                    <span className="mt-0.5 w-9 h-9 rounded-xl bg-sky text-blue flex items-center justify-center shrink-0">
                      <Icon name={iconFor(t.slug)} className="w-4.5 h-4.5" />
                    </span>
                    <span>
                      <span className="block font-medium text-navy group-hover:text-blue transition-colors">{t.name}</span>
                      <span className="block text-sm text-slate">{t.short}</span>
                    </span>
                  </Link>
                ))}
                <Link
                  href="/peptides"
                  onClick={() => setMenu(false)}
                  className="col-span-2 mt-1 flex items-center justify-between rounded-2xl bg-navy text-white px-4 py-3 text-sm font-medium hover:bg-ink"
                >
                  Browse all 16 physician-prescribed peptides
                  <Icon name="arrow" className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
          {simpleLinks.map((l) => (
            <Link key={l.href} href={l.href} className="px-3.5 py-2 rounded-full hover:bg-mist transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <Link href="/get-started" className="btn btn-primary btn-sm">
            Get started
          </Link>
          <Link href="/contact" className="btn btn-ghost btn-sm">
            Log in
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="lg:hidden w-10 h-10 rounded-full bg-mist flex items-center justify-center"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "x" : "menu"} className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile panel */}
      <div
        className={`lg:hidden fixed inset-x-0 top-16 bottom-0 bg-white z-40 overflow-y-auto transition-all ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 py-6 space-y-8">
          <div>
            <p className="eyebrow mb-3">Treatments</p>
            <ul className="grid grid-cols-1 gap-1">
              {treatments.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/treatments/${t.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 bg-mist"
                  >
                    <span>
                      <span className="block font-medium">{t.name}</span>
                      <span className="block text-sm text-slate">{t.short}</span>
                    </span>
                    <Icon name="arrow" className="w-4 h-4 text-blue" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-3">More</p>
            <ul className="space-y-1">
              {simpleLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block px-4 py-3 text-lg font-medium">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-2">
            <Link href="/get-started" onClick={() => setOpen(false)} className="btn btn-primary flex-1">
              Get started
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-ghost flex-1">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export function iconFor(slug: string) {
  switch (slug) {
    case "weight-loss":
      return "pulse";
    case "recovery":
      return "shield";
    case "growth-hormone":
      return "dna";
    case "longevity":
      return "sparkle";
    case "sexual-health":
      return "flask";
    case "skin-hair":
      return "sparkle";
    case "sleep-stress":
      return "snowflake";
    default:
      return "sparkle";
  }
}
