"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Logo from "./Logo";
import Icon from "./Icon";
import VialImg from "./VialImg";
import { peptides, treatments } from "@/lib/content";

const links = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments/weight-loss", menu: true },
  { label: "Peptides", href: "/peptides" },
  { label: "How it works", href: "/how-it-works" },
  { label: "FAQ", href: "/faq" },
];

const tints = [
  "from-[#E3EDFF] to-[#F7F1EA]",
  "from-[#EDE7FF] to-[#F3F6FB]",
  "from-[#FBEDE6] to-[#EEF3FF]",
  "from-[#E4F4EE] to-[#F4F2FB]",
];

type MenuItem = { label: string; sub: string; img: string; href: string; badge: string; tint: string };

const weightLossItems: MenuItem[] = [
  { label: "Semaglutide Tablets", sub: "Daily oral GLP-1", img: "semaglutide-tablets", href: "/peptides/semaglutide-tablets", badge: "New", tint: tints[0] },
  { label: "Tirzepatide Tablets", sub: "Daily oral GLP-1 + GIP", img: "tirzepatide-tablets", href: "/peptides/tirzepatide-tablets", badge: "New", tint: tints[1] },
  { label: "Semaglutide Injection", sub: "Once weekly", img: "semaglutide", href: "/peptides/semaglutide", badge: "", tint: tints[2] },
  { label: "Tirzepatide Injection", sub: "Once weekly", img: "tirzepatide", href: "/peptides/tirzepatide", badge: "", tint: tints[3] },
];

const goalItems: MenuItem[] = treatments
  .filter((t) => t.slug !== "weight-loss")
  .map((t, i) => ({ label: t.name, sub: t.short, img: t.peptides[0], href: `/treatments/${t.slug}`, badge: "", tint: tints[(i + 2) % tints.length] }));

const menuGroups = [
  { title: "Weight loss", items: weightLossItems },
  { title: "Explore by goal", items: goalItems },
];

/** White masthead in the shop's layout: logo left, centered pill links, Log in + blue "Get started" on the right. */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  const { data: session } = useSession();
  const user = session?.user;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [path]);

  const isCurrent = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.split("/").slice(0, 2).join("/")));

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-line">
      <div className="relative mx-auto max-w-[1440px] px-4 md:px-10 h-[60px] flex items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="DirectPeptidesRx home">
          <Logo height={20} />
        </Link>

        {/* Centered desktop links */}
        <nav className="hidden lg:flex items-center gap-0.5 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[15px] font-medium">
          {links.map((l) =>
            l.menu ? (
              <div key={l.label} className="relative" onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
                <button
                  type="button"
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-full hover:bg-mist transition-colors ${
                    isCurrent("/treatments") ? "text-blue" : "text-navy"
                  }`}
                  aria-expanded={menu}
                  onClick={() => setMenu((m) => !m)}
                >
                  {l.label}
                  <Icon name="chevron" className={`w-4 h-4 transition-transform ${menu ? "rotate-180" : ""}`} />
                </button>
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 transition-all ${
                    menu ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"
                  }`}
                >
                  <div className="w-[880px] rounded-[28px] bg-white/95 backdrop-blur-xl border border-line shadow-[0_24px_60px_-20px_rgba(14,27,61,0.28)] p-5 grid grid-cols-2 gap-x-6">
                    {menuGroups.map((g) => (
                      <div key={g.title}>
                        <p className="px-1 pb-3 text-[22px] font-semibold tracking-tight text-navy">{g.title}</p>
                        <div className="space-y-2">
                          {g.items.map((it) => (
                            <Link
                              key={it.label}
                              href={it.href}
                              className="group flex items-center h-[68px] rounded-2xl border border-line bg-white overflow-hidden hover:border-blue/30 hover:shadow-[0_8px_24px_-12px_rgba(0,126,255,0.35)] transition-all"
                            >
                              <span className={`relative w-[76px] h-full shrink-0 overflow-hidden bg-gradient-to-br ${it.tint}`}>
                                <VialImg
                                  slug={it.img}
                                  className="absolute left-1/2 top-1/2 w-[58px] -translate-x-1/2 -translate-y-[42%] transition-transform duration-300 group-hover:scale-110"
                                  sizes="58px"
                                />
                              </span>
                              <span className="flex-1 min-w-0 px-4">
                                <span className="flex items-center gap-2">
                                  <span className="text-[15.5px] font-medium text-navy truncate">{it.label}</span>
                                  {it.badge && (
                                    <span className="shrink-0 rounded-full bg-[#E8F5EC] text-[#0b8a3e] text-[11px] font-semibold px-2 py-0.5">
                                      {it.badge}
                                    </span>
                                  )}
                                </span>
                                {it.sub && <span className="block text-[12.5px] text-slate truncate">{it.sub}</span>}
                              </span>
                              <Icon name="arrow" className="w-4 h-4 mr-4 text-slate group-hover:text-blue group-hover:translate-x-0.5 transition-all" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    <Link
                      href="/peptides"
                      className="col-span-2 mt-4 flex items-center justify-between rounded-2xl bg-navy text-white px-5 py-3.5 text-sm font-medium hover:bg-ink transition-colors"
                    >
                      Browse all {peptides.length} physician-prescribed peptides
                      <Icon name="arrow" className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={l.label}
                href={l.href}
                className={`px-3.5 py-2 rounded-full hover:bg-mist transition-colors ${isCurrent(l.href) ? "text-blue" : "text-navy"}`}
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <Link href="/account" className="flex items-center gap-2 rounded-full pl-1 pr-3 py-1 hover:bg-mist transition-colors" aria-label="Your account">
              <Avatar name={user.name} image={user.image} />
              <span className="text-[15px] font-medium text-navy max-w-[120px] truncate">{user.name?.split(" ")[0] ?? "Account"}</span>
            </Link>
          ) : (
            <Link href="/login" className="text-[15px] font-medium text-navy hover:text-blue transition-colors">
              Log in
            </Link>
          )}
          <Link href="/get-started" className="rounded-full bg-blue text-white text-[15px] font-semibold px-4 py-2 hover:bg-blue-deep transition-colors">
            Get started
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
        className={`lg:hidden fixed inset-x-0 top-[60px] bottom-0 bg-white z-40 overflow-y-auto transition-all ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 py-6 space-y-8">
          <div>
            <p className="eyebrow mb-3">Treatments</p>
            <ul className="grid grid-cols-1 gap-1">
              {treatments.map((t) => (
                <li key={t.slug}>
                  <Link href={`/treatments/${t.slug}`} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 bg-mist">
                    <span className="w-10 h-12 rounded-xl bg-white dot-grid flex items-center justify-center shrink-0">
                      <VialImg slug={t.peptides[0]} className="w-7" sizes="28px" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold">{t.name}</span>
                      <span className="block text-sm text-slate">{t.short}</span>
                    </span>
                    <Icon name="arrow" className="w-4 h-4 text-blue" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <ul className="space-y-1">
              {links
                .filter((l) => !l.menu)
                .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block px-4 py-3 text-lg font-semibold">
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div className="flex gap-2">
            <Link href="/get-started" className="btn btn-primary flex-1">
              Get started
            </Link>
            {user ? (
              <Link href="/account" className="btn btn-ghost flex-1">
                <Avatar name={user.name} image={user.image} size={22} />
                Account
              </Link>
            ) : (
              <Link href="/login" className="btn btn-ghost flex-1">
                Log in
              </Link>
            )}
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

function Avatar({ name, image, size = 30 }: { name?: string | null; image?: string | null; size?: number }) {
  return image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image} alt="" width={size} height={size} referrerPolicy="no-referrer" className="rounded-full" style={{ width: size, height: size }} />
  ) : (
    <span className="rounded-full bg-sky text-blue flex items-center justify-center text-xs font-bold" style={{ width: size, height: size }}>
      {(name ?? "?").charAt(0).toUpperCase()}
    </span>
  );
}
