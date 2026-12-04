import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { Container, Section } from "@/components/Section";
import { clinicians, u } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "DirectPeptidesRx is the physician-led telehealth arm of Direct Peptides.",
};

const principles = [
  { icon: "shield", t: "Physician-led, always", d: "No protocol ships without a licensed physician reviewing your history, your goals and, when needed, your labs." },
  { icon: "flask", t: "Pharmacy-grade quality", d: "Licensed U.S. 503A compounding pharmacies, third-party tested for potency and sterility, cold-chain to your door." },
  { icon: "pulse", t: "Evidence over hype", d: "We prescribe what the research supports and we tell you plainly what it doesn't. No miracle claims." },
  { icon: "lock", t: "Private and transparent", d: "HIPAA-compliant care, discreet packaging, flat pricing with no membership fee or surprise charges." },
];

export default function About() {
  return (
    <>
      <section className="hero-glow">
        <Container className="pt-10 md:pt-16 pb-12">
          <p className="eyebrow mb-4">About DirectPeptidesRx</p>
          <h1 className="display text-4xl md:text-6xl max-w-4xl">
            Peptides, done <em>properly.</em>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-navy/80 max-w-2xl">
            DirectPeptidesRx is the physician-led telehealth clinic from the team behind Direct Peptides. We built it
            because people deserve access to peptide therapy with a real physician, a real pharmacy and real
            accountability.
          </p>
        </Container>
      </section>

      <Section className="!pt-0">
        <Reveal>
          <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-4xl overflow-hidden">
            <Image src={u("1579684385127-1ef15d508118", 2000)} alt="Sterile compounding laboratory" fill priority sizes="100vw" className="object-cover" />
          </div>
        </Reveal>
      </Section>

      <Section className="!pt-0" id="science">
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-4">Our principles</p>
            <h2 className="display text-4xl md:text-5xl">
              What we <em>stand for.</em>
            </h2>
            <p className="mt-5 text-slate text-lg">
              Peptide therapy has outgrown the gray market. We&apos;re building the version that belongs in modern
              medicine.
            </p>
          </Reveal>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {principles.map((p, i) => (
              <Reveal key={p.t} delay={i * 60}>
                <div className="card h-full p-6">
                  <span className="w-11 h-11 rounded-2xl bg-white text-blue flex items-center justify-center">
                    <Icon name={p.icon} className="w-5 h-5" />
                  </span>
                  <p className="display text-2xl mt-5">{p.t}</p>
                  <p className="mt-2 text-slate text-[15px] leading-relaxed">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section className="!pt-0">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4">Clinical team</p>
          <h2 className="display text-4xl md:text-5xl">The people behind every protocol.</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {clinicians.map((c, i) => (
            <Reveal key={c.role} delay={i * 50}>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-mist">
                <Image src={c.image} alt={c.role} fill sizes="16vw" className="object-cover" />
              </div>
              <p className="display text-xl mt-4">{c.role}</p>
              <p className="text-sm text-slate mt-1">{c.creds}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="rounded-4xl bg-sand p-8 md:p-14 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="eyebrow mb-4">Part of the Direct Peptides family</p>
            <h2 className="display text-4xl md:text-5xl">Same standards. Now with a prescription.</h2>
            <p className="mt-5 text-navy/80 text-lg">
              Direct Peptides built its reputation on quality-assured ingredients, fast domestic shipping and
              straightforward pricing. DirectPeptidesRx brings that same rigor to physician-prescribed care.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Licensed", "U.S. physicians"],
              ["503A", "compounding pharmacies"],
              ["3rd-party", "tested batches"],
              ["$0", "membership fee"],
            ].map(([a, b]) => (
              <div key={a} className="rounded-3xl bg-white p-6">
                <p className="display text-4xl text-blue">{a}</p>
                <p className="text-sm text-slate mt-1">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CTA />

      <Section className="!pt-0 text-center">
        <p className="text-slate">
          Press or partnership inquiries?{" "}
          <Link href="/contact" className="link">
            Get in touch
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
