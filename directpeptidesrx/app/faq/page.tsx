import type { Metadata } from "next";
import Link from "next/link";
import Accordion from "@/components/Accordion";
import CTA from "@/components/CTA";
import { Container, Section } from "@/components/Section";
import { faqs, treatments } from "@/lib/content";

export const metadata: Metadata = { title: "FAQ", description: "Answers about physician-prescribed peptide therapy at DirectPeptidesRx." };

const extra = [
  {
    q: "How are peptides shipped and stored?",
    a: "Peptides ship in insulated, cold-chain packaging with ice packs. Keep them refrigerated on arrival. Each shipment includes supplies and simple instructions, and your care team is a message away.",
  },
  {
    q: "What if I'm not a candidate?",
    a: "If your physician determines a protocol isn't appropriate, you're not charged for medication. Your consultation fee, if any, is refunded in full.",
  },
  {
    q: "Can I cancel or pause?",
    a: "Yes. There's no membership or contract. Pause or cancel any time from your account or by messaging the care team.",
  },
  {
    q: "Do you offer lab testing?",
    a: "Yes. Your physician can order at-home or in-lab panels to personalize your protocol and track results. Draws are available at 2,000+ partner locations.",
  },
];

export default function FAQPage() {
  return (
    <>
      <section className="hero-glow">
        <Container className="pt-10 md:pt-16 pb-12">
          <p className="eyebrow mb-4">FAQ</p>
          <h1 className="display text-4xl md:text-6xl max-w-3xl">
            Everything you want to <em>know.</em>
          </h1>
        </Container>
      </section>

      <Section className="!pt-4">
        <div className="grid lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              <div>
                <p className="eyebrow mb-3">Topics</p>
                <ul className="space-y-2 text-[15px]">
                  <li><a href="#general" className="hover:text-blue">General</a></li>
                  <li><a href="#logistics" className="hover:text-blue">Shipping & billing</a></li>
                  {treatments.map((t) => (
                    <li key={t.slug}><a href={`#${t.slug}`} className="hover:text-blue">{t.name}</a></li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-slate">
                Still stuck?{" "}
                <Link href="/contact" className="link">
                  Message us
                </Link>
                .
              </p>
            </div>
          </aside>
          <div className="lg:col-span-9 space-y-16">
            <div id="general" className="scroll-mt-24">
              <h2 className="display text-3xl md:text-4xl mb-6">General</h2>
              <Accordion items={faqs} />
            </div>
            <div id="logistics" className="scroll-mt-24">
              <h2 className="display text-3xl md:text-4xl mb-6">Shipping & billing</h2>
              <Accordion items={extra} defaultOpen={null} />
            </div>
            {treatments.map((t) => (
              <div key={t.slug} id={t.slug} className="scroll-mt-24">
                <h2 className="display text-3xl md:text-4xl mb-6">{t.name}</h2>
                <Accordion items={t.faqs} defaultOpen={null} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CTA />
    </>
  );
}
