import type { Metadata } from "next";
import Catalog from "@/components/Catalog";
import CTA from "@/components/CTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Every physician-prescribed peptide available through DirectPeptidesRx, compounded by U.S. pharmacies.",
};

export default function PeptidesPage() {
  return (
    <>
      <TrustStrip />
      <Catalog />
      <div className="mx-auto max-w-[1400px] px-4 md:px-8 pb-4">
        <div className="rounded-2xl border border-line bg-white px-5 py-4 text-sm text-slate">
          <span className="font-semibold text-navy">Prescription only.</span> Treatment requires an evaluation by a licensed physician. Prices
          shown are monthly estimates for the compounded medication and are confirmed at checkout after your prescription is issued.
        </div>
      </div>
      <CTA />
    </>
  );
}
