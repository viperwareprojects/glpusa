import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Section";

const pages: Record<string, { title: string; updated: string; sections: { h: string; p: string[] }[] }> = {
  privacy: {
    title: "Privacy Policy",
    updated: "December 2026",
    sections: [
      { h: "What we collect", p: ["Account details you provide, health information you share during intake and care, and technical data about how you use the site."] },
      { h: "How we use it", p: ["To connect you with licensed physicians, fulfill prescriptions through licensed pharmacies, provide ongoing care and improve our service. Protected health information is handled in accordance with HIPAA."] },
      { h: "Sharing", p: ["With the physicians, pharmacies, labs and service providers needed to deliver your care. We never sell your health information."] },
      { h: "Your rights", p: ["You can request a copy of your records, corrections, or deletion where permitted by law by emailing care@directpeptidesrx.com."] },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    updated: "December 2026",
    sections: [
      { h: "The service", p: ["DirectPeptidesRx provides a technology platform that connects patients with independent, licensed physicians. Physicians exercise independent medical judgment; DirectPeptidesRx does not practice medicine."] },
      { h: "Compounded medications", p: ["Medications are prepared by licensed 503A compounding pharmacies to a physician's prescription. Compounded drugs are not FDA-approved and the FDA does not verify their safety, effectiveness or quality."] },
      { h: "Eligibility", p: ["You must be 18 or older and located in a state we serve. Treatment is available only when a licensed physician determines it is appropriate."] },
      { h: "Payments & cancellation", p: ["Pricing is shown before you commit. There is no membership fee. You can pause or cancel at any time; medication already shipped is non-refundable."] },
    ],
  },
  "telehealth-consent": {
    title: "Telehealth Informed Consent",
    updated: "December 2026",
    sections: [
      { h: "Nature of telehealth", p: ["Telehealth involves the delivery of healthcare services using electronic communications. Your physician may evaluate you asynchronously (through questionnaires and messaging) or by video."] },
      { h: "Benefits and risks", p: ["Benefits include convenient access to licensed physicians. Risks include the absence of a physical examination and the possibility of technology failures. Your physician may require in-person care or labs when clinically necessary."] },
      { h: "Your rights", p: ["You may withdraw consent at any time. You will be informed of all treatment options and may decline any treatment."] },
      { h: "Emergencies", p: ["Telehealth is not for emergencies. If you believe you are experiencing a medical emergency, call 911."] },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: pages[slug]?.title ?? "Legal" };
}

export default async function Legal({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return (
    <Container className="pt-10 md:pt-16 pb-24 max-w-3xl">
      <p className="eyebrow mb-4">Legal · Updated {page.updated}</p>
      <h1 className="display text-5xl md:text-6xl">{page.title}</h1>
      <div className="prose-legal mt-8">
        <p>
          This is a launch placeholder. Have counsel review and replace this content before accepting patients.
        </p>
        {page.sections.map((s) => (
          <div key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
        ))}
      </div>
    </Container>
  );
}
