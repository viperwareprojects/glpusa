import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/Accordion";
import TrustStrip from "@/components/TrustStrip";
import CTA from "@/components/CTA";
import { Container, Section } from "@/components/Section";
import { faqs, steps, u } from "@/lib/content";

export const metadata: Metadata = {
  title: "How it works",
  description: "Online intake, licensed physician review, compounded by a licensed pharmacy, shipped free to your door.",
};

const labs = [
  { name: "Metabolic panel", items: "A1c, fasting glucose, insulin, lipids" },
  { name: "Hormone panel", items: "IGF-1, total & free testosterone, estradiol, SHBG" },
  { name: "Longevity panel", items: "hs-CRP, homocysteine, vitamin D, B12, ferritin" },
  { name: "Comprehensive", items: "Everything above plus thyroid, liver and kidney function" },
];

export default function HowItWorks() {
  return (
    <>
      <section className="hero-glow">
        <Container className="pt-10 md:pt-16 pb-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-4">How it works</p>
              <h1 className="display text-4xl md:text-6xl">
                Real physicians. <em>Real prescriptions.</em> Zero waiting rooms.
              </h1>
              <p className="mt-6 text-lg md:text-xl text-navy/80 max-w-xl">
                DirectPeptidesRx is a telehealth clinic. Every protocol is prescribed by a physician licensed in your
                state and compounded by a licensed U.S. pharmacy. Here&apos;s what to expect.
              </p>
              <Link href="/get-started" className="btn btn-primary btn-lg mt-8">
                Start my intake
                <Icon name="arrow" className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-4xl overflow-hidden">
                <Image src={u("1576091160399-112ba8d25d1d", 1200)} alt="Physician reviewing a patient chart on a phone" fill priority sizes="40vw" className="object-cover" />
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

      <Section>
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} as="li" delay={i * 60}>
              <div className="grid md:grid-cols-12 gap-6 rounded-4xl bg-mist p-6 md:p-10 items-center">
                <div className="md:col-span-2">
                  <p className="display text-6xl text-blue">{s.n}</p>
                </div>
                <div className="md:col-span-6">
                  <h2 className="display text-3xl md:text-4xl">{s.title}</h2>
                  <p className="mt-3 text-slate text-lg leading-relaxed">{s.body}</p>
                </div>
                <div className="md:col-span-4 flex flex-wrap gap-2 md:justify-end">
                  {stepChips[i].map((c) => (
                    <span key={c} className="rounded-full bg-white px-3.5 py-2 text-sm font-medium">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Labs */}
      <section className="py-16 md:py-24 bg-navy text-white scroll-mt-20" id="labs">
        <Container>
          <div className="grid lg:grid-cols-12 gap-10">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow !text-white/60 mb-4">Lab testing</p>
              <h2 className="display text-4xl md:text-6xl">
                Measure what <em className="!text-[#8CC4FF]">matters.</em>
              </h2>
              <p className="mt-5 text-white/75 text-lg">
                Optional at-home and in-lab panels your physician can order to personalize your protocol and track
                progress. Draws at 2,000+ partner locations nationwide.
              </p>
            </Reveal>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {labs.map((l, i) => (
                <Reveal key={l.name} delay={i * 60}>
                  <div className="rounded-3xl bg-white/5 border border-white/10 p-6 h-full">
                    <p className="display text-2xl">{l.name}</p>
                    <p className="mt-2 text-sm text-white/70">{l.items}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-4">FAQ</p>
            <h2 className="display text-4xl md:text-5xl">Good to know.</h2>
          </Reveal>
          <Reveal className="lg:col-span-8">
            <Accordion items={faqs.slice(1)} />
          </Reveal>
        </div>
      </Section>

      <CTA />
    </>
  );
}

const stepChips = [
  ["5 minutes", "No appointment", "HIPAA-secure"],
  ["Licensed in your state", "Labs if needed", "Video optional"],
  ["503A pharmacy", "Cold-chain", "Free shipping"],
  ["Unlimited messaging", "Dose adjustments", "Follow-up labs"],
];
