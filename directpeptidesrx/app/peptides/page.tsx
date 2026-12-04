import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PeptideCard from "@/components/PeptideCard";
import CTA from "@/components/CTA";
import { Container, Section } from "@/components/Section";
import { peptides, treatments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Peptide formulary",
  description: "Every physician-prescribed peptide available through DirectPeptidesRx, organized by goal.",
};

export default function PeptidesPage() {
  return (
    <>
      <section className="hero-glow">
        <Container className="pt-10 md:pt-16 pb-10">
          <p className="eyebrow mb-4">The formulary</p>
          <h1 className="display text-4xl md:text-6xl max-w-3xl">
            Every peptide, <em>physician-prescribed.</em>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-navy/80 max-w-2xl">
            Our physicians prescribe from a curated formulary compounded by licensed U.S. 503A pharmacies. Every batch
            is third-party tested for potency and sterility.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {treatments.map((t) => (
              <a key={t.slug} href={`#${t.slug}`} className="rounded-full bg-white border border-line px-4 py-2 text-sm font-medium hover:border-blue/40">
                {t.name}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {treatments.map((t) => {
        const list = peptides.filter((p) => p.category === t.slug);
        return (
          <Section key={t.slug} id={t.slug} className="!py-12 md:!py-16 scroll-mt-20">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-3">{t.eyebrow}</p>
                <h2 className="display text-3xl md:text-5xl">{t.name}</h2>
              </div>
              <Link href={`/treatments/${t.slug}`} className="link text-sm w-fit">
                About {t.name.toLowerCase()} protocols →
              </Link>
            </Reveal>
            <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {list.map((p, i) => (
                <Reveal key={p.slug} delay={i * 60}>
                  <PeptideCard p={p} />
                </Reveal>
              ))}
            </div>
          </Section>
        );
      })}

      <CTA />
    </>
  );
}
