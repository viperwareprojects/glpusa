import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import VialImg from "@/components/VialImg";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/Accordion";
import TrustStrip from "@/components/TrustStrip";
import PeptideCard from "@/components/PeptideCard";
import AutoRail from "@/components/AutoRail";
import Typewriter from "@/components/Typewriter";
import CopyCode from "@/components/CopyCode";
import { faqs, peptides, steps, treatments, u } from "@/lib/content";

const featured = [
  "semaglutide",
  "tirzepatide",
  "semaglutide-tablets",
  "tirzepatide-tablets",
  "bpc-157",
  "tb-500",
  "nad-plus",
  "cjc-1295-ipamorelin",
  "sermorelin",
  "ghk-cu",
  "pt-141",
  "mots-c",
  "selank",
]
  .map((s) => peptides.find((p) => p.slug === s)!)
  .filter(Boolean);

const stepImages = [
  u("1507003211169-0a1dd7228f2d", 900),
  u("1576091160399-112ba8d25d1d", 900),
  u("1546483875-ad9014c88eba", 900),
  u("1552674605-db6ffd4facb5", 900),
];

export default function Home() {
  return (
    <>
      <TrustStrip variant="marquee" />

      {/* HERO: blurred clinic photo, big white headline with typewriter, shop CTA */}
      <section className="relative overflow-hidden bg-navy h-[300px] md:h-[340px]">
        <div className="absolute inset-0 hero-fade">
          <Image
            src={u("1576091160399-112ba8d25d1d", 2000)}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_30%] scale-105 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/40 to-navy/10" />
        </div>
        <div className="relative mx-auto max-w-[1200px] px-4 h-full flex flex-col justify-center">
          <h1 className="display text-white text-[2.1rem] sm:text-5xl md:text-[3.4rem] leading-[1.05] max-w-3xl drop-shadow-sm">
            Prescription peptides,
            <br />
            <Typewriter
              phrases={["prescribed by a doctor.", "for weight loss.", "for recovery.", "for longevity.", "delivered to your door."]}
              className="text-white/90"
            />
          </h1>
          <div className="mt-6">
            <Link href="/get-started" className="btn-shop">
              <span className="ico">
                <Icon name="arrow" className="w-4 h-4" />
              </span>
              Get started
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4">
        {/* Browse by goal */}
        <section className="mt-7">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display text-[1.7rem] md:text-3xl">Browse by goal</h2>
            <Link href="/how-it-works" className="text-sm font-semibold text-blue hover:text-blue-deep whitespace-nowrap">
              How it works ›
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
            {treatments.map((t, i) => (
              <Reveal key={t.slug} delay={i * 40}>
                <Link
                  href={`/treatments/${t.slug}`}
                  className="group panel flex items-center gap-3 p-3 md:p-4 h-full hover:bg-sky-2 transition-colors"
                >
                  <span className="relative w-14 h-16 rounded-xl bg-mist shrink-0 overflow-hidden">
                    <Image
                      src={t.image}
                      alt={t.imageAlt}
                      fill
                      sizes="56px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-tight">{t.name}</span>
                    <span className="block text-xs text-slate mt-0.5 truncate">{t.short}</span>
                    <span className="block text-sm font-semibold text-blue mt-1">From ${t.priceFrom}/mo</span>
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={treatments.length * 40}>
              <Link
                href="/peptides"
                className="group panel flex items-center gap-3 p-3 md:p-4 h-full bg-sky-2 hover:bg-sky transition-colors"
              >
                <span className="w-14 h-16 rounded-xl bg-white dot-grid flex items-center justify-center shrink-0 overflow-hidden">
                  <Icon name="arrow" className="w-5 h-5 text-blue transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold leading-tight">Shop all</span>
                  <span className="block text-xs text-slate mt-0.5 truncate">All {peptides.length} peptides</span>
                  <span className="block text-sm font-semibold text-blue mt-1">View catalog ›</span>
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Prescription notice box (replaces "Research Use Only") */}
        <div className="mt-10 rounded-2xl border border-line px-4 py-3.5">
          <p className="text-sm font-semibold">Prescription only</p>
          <p className="text-xs text-slate mt-0.5">
            Every treatment requires an evaluation by a licensed physician, who decides whether a prescription is appropriate.
            Compounded medications are prepared by licensed 503A pharmacies and are not FDA-approved. Availability varies by
            state.
          </p>
        </div>

        {/* Promo banner: compact stack on phones, two centered rows on tablets/laptops, one row with corner vials on wide screens */}
        <Reveal>
          <div className="relative mt-4 overflow-hidden rounded-2xl border border-sky-3 bg-gradient-to-r from-white via-sky-2 to-white px-4 py-5 sm:px-6 xl:px-16 xl:py-6">
            <div className="absolute inset-0 dot-grid opacity-60" />
            <VialImg
              slug="semaglutide"
              className="absolute -left-4 -top-6 w-[84px] -rotate-[28deg] hidden xl:block"
              sizes="90px"
            />
            <VialImg
              slug="bpc-157"
              className="absolute -right-4 -bottom-8 w-[84px] rotate-[24deg] hidden xl:block"
              sizes="90px"
            />
            <div className="relative flex flex-col sm:flex-row sm:flex-wrap xl:flex-nowrap items-center justify-center gap-y-4 sm:gap-y-5 gap-x-8">
              {/* Offer */}
              <div className="flex items-center justify-center gap-4 sm:gap-6 w-full sm:basis-full xl:basis-auto xl:w-auto">
                <p className="shrink-0 text-center sm:text-left leading-none font-bold tracking-tight text-[#0b8a3e] whitespace-nowrap">
                  <span className="text-[2.75rem] sm:text-[3.2rem]">$0</span>
                  <span className="block sm:inline sm:ml-2 text-base sm:text-xl font-semibold mt-1 sm:mt-0">consult</span>
                </p>
                <div className="min-w-0 border-l border-line pl-4 sm:pl-6">
                  <p className="font-bold text-base sm:text-lg leading-tight">New patient offer</p>
                  <p className="text-slate text-[13px] sm:text-sm mt-0.5 leading-snug">
                    Physician review included, <span className="whitespace-nowrap">no membership fee</span>
                  </p>
                </div>
              </div>
              {/* Code + quick facts */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:basis-full xl:basis-auto xl:w-auto">
                <CopyCode code="RXSTART" />
                <div className="grid grid-cols-3 gap-1.5 w-full max-w-[300px] sm:w-auto sm:flex">
                  {[
                    ["5", "min intake"],
                    ["24", "hr review"],
                    ["2-5", "day ship"],
                  ].map(([n, l]) => (
                    <span key={l} className="rounded-xl bg-white shadow-soft px-3 py-1.5 text-center sm:min-w-[64px]">
                      <span className="block text-lg font-bold leading-none">{n}</span>
                      <span className="block text-[10px] text-slate mt-0.5 whitespace-nowrap">{l}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Product rail */}
        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display text-[1.7rem] md:text-3xl">Explore treatments</h2>
            <Link href="/peptides" className="text-sm font-semibold text-blue hover:text-blue-deep whitespace-nowrap">
              See all treatments ›
            </Link>
          </div>
        </section>
      </div>
      <AutoRail className="mt-5" innerClassName="pl-4 xl:pl-[max(1rem,calc((100vw-1200px)/2+1rem))]">
        {featured.map((p) => (
          <div key={p.slug} className="w-[272px] shrink-0">
            <PeptideCard p={p} compact layout="rail" />
          </div>
        ))}
      </AutoRail>

      <div className="mx-auto max-w-[1200px] px-4">
        {/* Two feature cards */}
        <div className="mt-10 grid md:grid-cols-2 gap-5">
          <Reveal>
            <div className="relative overflow-hidden panel h-[220px] md:h-[210px] p-5 md:p-6 bg-gradient-to-br from-white to-sky-2">
              <div className="relative z-10 max-w-[52%]">
                <h3 className="text-xl md:text-2xl font-bold leading-tight tracking-tight">
                  Physician
                  <br />
                  <span className="text-blue">reviewed.</span>
                </h3>
                <p className="mt-2 text-sm text-slate leading-snug">A licensed physician reviews every intake and writes every prescription.</p>
              </div>
              <div className="absolute right-3 bottom-0 flex items-end gap-0 w-[42%] justify-end">
                <VialImg slug="tirzepatide" className="w-[34%] translate-y-2 floaty" sizes="120px" />
                <VialImg slug="nad-plus" className="w-[44%] -mx-3 floaty" sizes="160px" />
                <VialImg slug="pt-141" className="w-[34%] translate-y-3 floaty" sizes="120px" />
              </div>
              <Link href="/how-it-works" className="btn-shop absolute left-5 md:left-6 bottom-5 md:bottom-6 z-10">
                <span className="ico">
                  <Icon name="arrow" className="w-4 h-4" />
                </span>
                How it works
              </Link>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="relative overflow-hidden panel h-[220px] md:h-[210px] p-5 md:p-6 bg-gradient-to-br from-white to-sky-2">
              <div className="relative z-10 max-w-[58%]">
                <h3 className="text-xl md:text-2xl font-bold leading-tight tracking-tight">
                  Compounded
                  <br />
                  <span className="text-blue">in the USA.</span>
                </h3>
                <p className="mt-2 text-sm text-slate leading-snug">Licensed 503A pharmacies, third-party tested on every batch.</p>
              </div>
              <VialImg
                slug="bpc-157"
                className="absolute -right-6 -bottom-16 w-[180px] md:w-[200px] rotate-[-8deg]"
                sizes="200px"
              />
              <Link href="/peptides" className="btn-shop absolute left-5 md:left-6 bottom-5 md:bottom-6 z-10">
                <span className="ico">
                  <Icon name="arrow" className="w-4 h-4" />
                </span>
                View treatments
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Our process */}
        <Reveal>
          <section className="mt-10 rounded-[1.75rem] bg-[#f4f5f7] p-5 md:p-7">
            <div className="flex items-end justify-between gap-4">
              <h2 className="display text-[1.7rem] md:text-3xl">Our process</h2>
              <Link href="/get-started" className="text-sm font-semibold text-blue hover:text-blue-deep whitespace-nowrap">
                Start intake ›
              </Link>
            </div>
            <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps.map((s, i) => (
                <div key={s.n} className="relative overflow-hidden rounded-2xl bg-white h-[300px] flex flex-col">
                  <div className="relative h-[46%]">
                    <Image src={stepImages[i]} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 text-blue font-mono text-xs font-semibold px-2.5 py-1">
                      {s.n}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-bold text-lg leading-tight tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-sm text-slate leading-relaxed">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Why DirectPeptidesRx */}
        <section className="mt-10 grid md:grid-cols-3 gap-4">
          {[
            { icon: "shield", t: "State-licensed physicians", d: "Every prescription is written by a physician licensed in your state after reviewing your intake." },
            { icon: "flask", t: "Pharmacy-grade compounding", d: "Prepared by licensed U.S. 503A pharmacies with third-party potency and sterility testing." },
            { icon: "lock", t: "Private by design", d: "HIPAA-compliant platform, discreet packaging, no insurance paperwork and no membership fee." },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 60}>
              <div className="panel p-5 flex gap-4 h-full">
                <span className="w-11 h-11 rounded-2xl bg-sky text-blue flex items-center justify-center shrink-0">
                  <Icon name={b.icon} className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-semibold">{b.t}</p>
                  <p className="text-sm text-slate mt-1 leading-relaxed">{b.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </section>

        {/* FAQ */}
        <Reveal>
          <section className="mt-10 rounded-[1.75rem] bg-[#f4f5f7] p-5 md:p-7">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
              <h2 className="display text-[1.7rem] md:text-3xl">Frequently asked questions</h2>
              <p className="text-sm text-slate">
                Still unsure?{" "}
                <Link href="/contact" className="link">
                  Message the care team
                </Link>
                .
              </p>
            </div>
            <div className="mt-5 rounded-2xl bg-white px-5">
              <Accordion items={faqs.slice(0, 6)} />
            </div>
          </section>
        </Reveal>

        {/* Final CTA strip */}
        <Reveal>
          <section className="mt-10 relative overflow-hidden rounded-[1.75rem] bg-navy text-white p-7 md:p-10">
            <div
              className="absolute inset-0 opacity-80"
              style={{
                background:
                  "radial-gradient(50% 60% at 85% 20%, rgba(0,126,255,0.55), transparent 60%), radial-gradient(40% 50% at 10% 100%, rgba(0,126,255,0.35), transparent 60%)",
              }}
            />
            <div className="relative grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <h2 className="display text-2xl md:text-4xl">Your protocol, prescribed in days.</h2>
                <p className="mt-3 text-white/75 max-w-xl">
                  A 5-minute intake, a licensed physician review, and your personalized peptide protocol shipped free to your
                  door.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/get-started" className="btn-shop">
                    <span className="ico">
                      <Icon name="arrow" className="w-4 h-4" />
                    </span>
                    Get started
                  </Link>
                  <Link href="/faq" className="btn bg-white/10 text-white hover:bg-white/15">
                    Read the FAQ
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-4 hidden lg:flex justify-end items-end gap-1 -mb-16">
                <VialImg slug="semaglutide" className="w-24 floaty" sizes="96px" />
                <VialImg slug="tb-500" className="w-32 floaty" sizes="128px" />
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
