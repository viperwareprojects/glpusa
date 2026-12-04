import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import GoalQuiz from "@/components/GoalQuiz";
import Accordion from "@/components/Accordion";
import PeptideCard from "@/components/PeptideCard";
import TrustStrip from "@/components/TrustStrip";
import CTA from "@/components/CTA";
import { Container, Section } from "@/components/Section";
import { peptideBySlug, steps, treatmentBySlug, treatments } from "@/lib/content";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = treatmentBySlug(slug);
  if (!t) return {};
  return { title: `${t.name} | Physician-prescribed ${t.short}`, description: t.intro };
}

const toneBg: Record<string, string> = { sky: "bg-sky", sand: "bg-sand", mist: "bg-mist", mint: "bg-mint" };

export default async function TreatmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = treatmentBySlug(slug);
  if (!t) notFound();
  const peps = t.peptides.map(peptideBySlug).filter(Boolean);
  const others = treatments.filter((x) => x.slug !== t.slug).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className={`${toneBg[t.tone]}`}>
        <Container className="pt-10 md:pt-16 pb-10 md:pb-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <nav className="text-sm text-slate mb-6 flex items-center gap-2">
                <Link href="/" className="hover:text-navy">
                  Home
                </Link>
                <span>/</span>
                <span className="text-navy">{t.name}</span>
              </nav>
              <p className="eyebrow mb-4">{t.eyebrow}</p>
              <h1 className="display text-4xl md:text-6xl">
                {t.headline[0]} <em>{t.headline[1]}</em>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-navy/80 max-w-xl">{t.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href={`/get-started?treatment=${t.slug}`} className="btn btn-primary btn-lg">
                  See if I qualify
                  <Icon name="arrow" className="w-4 h-4" />
                </Link>
                <span className="text-sm text-slate">
                  From <span className="font-semibold text-navy">${t.priceFrom}/mo</span> · No membership fee
                </span>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-4xl overflow-hidden">
                <Image src={t.image} alt={t.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <div className="border-b border-line">
        <Container className="py-5">
          <TrustStrip variant="inline" />
        </Container>
      </div>

      {/* Highlights + quiz */}
      <Section>
        <div className="grid md:grid-cols-3 gap-4">
          <Reveal>
            <GoalQuiz title={`What's your ${t.name.toLowerCase()} goal?`} options={t.goals} treatment={t.slug} tone={t.tone} />
          </Reveal>
          {t.highlights.slice(0, 2).map((h, i) => (
            <Reveal key={h.stat} delay={(i + 1) * 80}>
              <div className={`card h-full p-6 md:p-7 flex flex-col ${i === 0 ? "card-sky" : ""}`}>
                <p className="display text-5xl md:text-6xl text-blue">{h.stat}</p>
                <p className="mt-4 text-lg text-navy/90">{h.label}</p>
                {h.note && <p className="mt-2 text-sm text-slate">{h.note}</p>}
                <p className="mt-auto pt-8 text-xs text-slate">
                  {h.note ? "Published clinical trial data for the active ingredient. Individual results vary." : "Your physician sets your exact protocol."}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Peptides */}
      <Section className="!pt-0" id="peptides">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4">Prescribed for {t.name.toLowerCase()}</p>
          <h2 className="display text-4xl md:text-5xl">
            The peptides your physician may <em>prescribe.</em>
          </h2>
        </Reveal>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {peps.map((p, i) => (
            <Reveal key={p!.slug} delay={i * 70}>
              <PeptideCard p={p!} />
            </Reveal>
          ))}
          <Reveal delay={peps.length * 70}>
            <div className="rounded-3xl bg-navy text-white p-6 md:p-7 h-full flex flex-col">
              <p className="eyebrow !text-white/60">Pricing</p>
              <p className="display text-5xl mt-4">
                ${t.priceFrom}
                <span className="text-2xl text-white/70">/mo</span>
              </p>
              <ul className="mt-6 space-y-2 text-sm text-white/85">
                {["Physician consultation", "Medication & supplies", "Free cold-chain shipping", "Unlimited messaging", "Dose adjustments"].map(
                  (x) => (
                    <li key={x} className="flex items-center gap-2">
                      <Icon name="check" className="w-4 h-4 text-[#8CC4FF]" /> {x}
                    </li>
                  ),
                )}
              </ul>
              <Link href={`/get-started?treatment=${t.slug}`} className="btn btn-primary w-full mt-8">
                Get started
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* How it works */}
      <section className="py-16 md:py-24 bg-mist">
        <Container>
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="eyebrow mb-4">How it works</p>
            <h2 className="display text-4xl md:text-5xl">
              Prescribed online. <em>Delivered</em> to you.
            </h2>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="rounded-3xl bg-white p-6 md:p-7 h-full">
                  <p className="font-mono text-blue text-sm">{s.n}</p>
                  <h3 className="display text-2xl mt-5">{s.title}</h3>
                  <p className="mt-3 text-slate text-[15px] leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-4">FAQ</p>
            <h2 className="display text-4xl md:text-5xl">
              {t.name} <em>questions.</em>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8">
            <Accordion items={t.faqs} />
          </Reveal>
        </div>
      </Section>

      <CTA />

      {/* Other treatments */}
      <Section className="!pt-0">
        <Reveal>
          <p className="eyebrow mb-4">Explore more</p>
          <h2 className="display text-3xl md:text-4xl">Other protocols</h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={i * 60}>
              <Link href={`/treatments/${o.slug}`} className="group relative block aspect-[4/3] rounded-3xl overflow-hidden">
                <Image src={o.image} alt={o.imageAlt} fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 display text-2xl text-white">{o.name}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
