import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import Accordion from "@/components/Accordion";
import PeptideCard from "@/components/PeptideCard";
import VialImg from "@/components/VialImg";
import { peptideBySlug, peptides, steps, treatmentBySlug } from "@/lib/content";

export function generateStaticParams() {
  return peptides.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = peptideBySlug(slug);
  if (!p) return {};
  return { title: `${p.name} | Physician-prescribed ${p.tag}`, description: p.summary };
}

/** Longer plans take dollars off the monthly price (placeholder pricing, matches the intake's plan step). */
const PLANS = [
  { months: 12, off: 15, badge: "Max savings", badgeClass: "bg-[#0b8a3e]" },
  { months: 6, off: 10, badge: "Most popular", badgeClass: "bg-navy" },
  { months: 3, off: 5, badge: "", badgeClass: "" },
  { months: 1, off: 0, badge: "", badgeClass: "" },
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export default async function PeptidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = peptideBySlug(slug);
  if (!p) notFound();
  const t = treatmentBySlug(p.category);
  const start = `/get-started?treatment=${p.category}&peptide=${p.slug}`;
  const best = p.price - PLANS[0].off;
  const route = p.route.toLowerCase();
  const isTablet = route.includes("tablet");
  const article = /^as /.test(route) ? "taken" : "a";

  const faqs = [
    {
      q: `How do I take ${p.name}?`,
      a: `${p.name} is ${article} ${route}. Your physician sets your starting dose and adjusts it over time, and your care team walks you through ${
        isTablet ? "when and how to take each tablet" : "storage and self-injection before your first dose"
      }.`,
    },
    {
      q: "What's included in the price?",
      a: "Your physician evaluation, the medication itself, free expedited shipping, and ongoing check-ins and messaging with your care team. The price stays the same as your dose changes.",
    },
    {
      q: "How do plans work?",
      a: `Choose a 1, 3, 6 or 12-month plan. Longer plans lower your monthly price, from ${usd(p.price)}/mo on a 1-month plan to ${usd(best)}/mo on a 12-month plan. You're only billed if a physician approves your prescription, and you can cancel anytime.`,
    },
    {
      q: `Is ${p.name} right for me?`,
      a: "That's your physician's call. After a short online intake, a licensed physician in your state reviews your health history and decides whether a prescription is appropriate. If it isn't, you pay nothing.",
    },
    ...(t ? t.faqs.slice(0, 2) : []),
  ];

  const related = peptides.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);

  return (
    <>
      <section className="mx-auto max-w-[1280px] px-4 md:px-8 pt-6 md:pt-10 pb-12">
        <nav className="text-sm text-slate mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-navy">
            Home
          </Link>
          <span>/</span>
          <Link href="/peptides" className="hover:text-navy">
            Peptides
          </Link>
          <span>/</span>
          <span className="text-navy">{p.name}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Product image */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="relative aspect-square rounded-[32px] overflow-hidden bg-[radial-gradient(120%_90%_at_30%_10%,#E7EFFF_0%,#F6F2EC_55%,#EEF1F6_100%)] shadow-[0_30px_60px_-30px_rgba(14,27,61,0.25)]">
              <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-navy shadow-soft">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                In stock
              </span>
              <span
                aria-hidden="true"
                className="absolute left-1/2 bottom-[9%] w-1/2 h-[6%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(40,48,80,.25),transparent)]"
              />
              <VialImg
                slug={p.slug}
                alt={p.name}
                priority
                className="absolute inset-x-0 top-[8%] mx-auto h-[80%] w-auto"
                imgClassName="drop-shadow-[0_18px_16px_rgba(40,48,80,.18)]"
                sizes="(min-width: 1024px) 560px, 90vw"
              />
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-6">
            {t && <p className="eyebrow mb-3">{t.name}</p>}
            <h1 className="display text-[2.6rem] md:text-6xl leading-[1.02]">{p.name}</h1>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] text-[#15803D] text-xs font-semibold px-3 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                In stock
              </span>
              {["Rx only", p.tag, "Compounded in USA"].map((c) => (
                <span key={c} className="rounded-full bg-navy text-white text-xs font-semibold px-3 py-1">
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-6 text-2xl font-bold text-navy">
              From {usd(best)}
              <span className="text-base font-medium text-slate">/mo</span>
              <span className="ml-2 text-sm font-medium text-slate">with a 12-month plan</span>
            </p>
            <p className="mt-4 text-lg text-navy/80 leading-relaxed max-w-xl">{p.summary}</p>
            <ul className="mt-6 space-y-3">
              {[
                ["stethoscope", "Reviewed and prescribed by a licensed U.S. physician"],
                ["check", `${p.route}, same price at every dose`],
                ["truck", "Free expedited shipping, discreet packaging"],
              ].map(([icon, text]) => (
                <li key={text} className="flex items-center gap-3 text-[15px] text-navy">
                  <span className="w-8 h-8 rounded-full bg-sky text-blue flex items-center justify-center shrink-0">
                    <Icon name={icon} className="w-4 h-4" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              <Link href={start} className="btn btn-primary btn-lg justify-center">
                Get started
                <Icon name="arrow" className="w-4 h-4" />
              </Link>
              <Link href={`/get-started?treatment=${p.category}`} className="btn btn-outline btn-lg justify-center">
                See if you qualify
              </Link>
            </div>

            {/* Plans */}
            <div className="mt-10">
              <p className="text-sm font-semibold text-navy">Plans</p>
              <p className="text-xs text-slate mt-0.5">Each month includes 4 weeks of medication. Billed only if a physician approves you.</p>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PLANS.map((pl) => {
                  const mo = p.price - pl.off;
                  const save = pl.off * pl.months;
                  return (
                    <Link
                      key={pl.months}
                      href={start}
                      className="relative rounded-2xl border border-line bg-white px-3 pt-5 pb-3 text-center hover:border-blue/50 hover:shadow-soft transition-all"
                    >
                      {pl.badge && (
                        <span
                          className={`absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold text-white ${pl.badgeClass}`}
                        >
                          {pl.badge}
                        </span>
                      )}
                      <span className="block text-sm font-semibold text-navy">
                        {pl.months} month{pl.months > 1 ? "s" : ""}
                      </span>
                      <span className="block mt-1 text-xl font-bold text-blue">
                        {usd(mo)}
                        <span className="text-xs font-medium">/mo</span>
                      </span>
                      <span className="block mt-1 text-[11px] text-slate">{pl.months > 1 ? `${usd(mo * pl.months)} total` : "Billed monthly"}</span>
                      {save > 0 && (
                        <span className="mt-1.5 inline-block rounded-full bg-[#E8F5EC] text-[#0b8a3e] text-[10px] font-semibold px-1.5 py-0.5">
                          Save {usd(save)}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Highlights */}
            <div className="mt-10 rounded-3xl bg-[#f4f5f7] p-5 md:p-6">
              <p className="text-sm font-semibold text-navy">Highlights</p>
              <ul className="mt-3 grid sm:grid-cols-3 gap-3">
                {p.bullets.map((b) => (
                  <li key={b} className="rounded-2xl bg-white px-4 py-3 text-sm text-navy flex items-start gap-2">
                    <Icon name="check" className="w-4 h-4 text-blue shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <Accordion items={faqs} defaultOpen={null} />
            </div>
            <p className="mt-4 text-xs text-slate leading-relaxed">
              Compounded medications are prepared by licensed 503A pharmacies to a physician&apos;s prescription and are not FDA-approved.
              Prescription required; availability varies by state. Individual results vary.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#f4f5f7] py-14 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <h2 className="display text-3xl md:text-4xl">How it works</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-3xl bg-white p-6">
                <p className="font-mono text-blue text-sm">{s.n}</p>
                <h3 className="text-xl font-bold mt-4 tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm text-slate leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-4 md:px-8 py-14 md:py-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display text-3xl md:text-4xl">You may also like</h2>
            <Link href="/peptides" className="text-sm font-semibold text-blue hover:text-blue-deep whitespace-nowrap">
              Shop all ›
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((r) => (
              <PeptideCard key={r.slug} p={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
