import Link from "next/link";
import Icon from "./Icon";
import VialImg from "./VialImg";
import { Container } from "./Section";

export default function CTA() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy text-white px-6 py-12 md:px-14 md:py-16">
          <div
            className="absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(50% 60% at 85% 20%, rgba(0,126,255,0.55), transparent 60%), radial-gradient(40% 50% at 10% 100%, rgba(0,126,255,0.35), transparent 60%)",
            }}
          />
          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h2 className="display text-3xl md:text-5xl">
                Your protocol, <em className="!text-[#8CC4FF]">prescribed</em> in days.
              </h2>
              <p className="mt-4 text-white/75 text-lg max-w-xl">
                A 5-minute intake, a licensed physician review, and your personalized peptide protocol shipped free to
                your door.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/get-started" className="btn-shop">
                  <span className="ico">
                    <Icon name="arrow" className="w-4 h-4" />
                  </span>
                  Get started
                </Link>
                <Link href="/how-it-works" className="btn btn-lg bg-white/10 text-white hover:bg-white/15">
                  How it works
                </Link>
              </div>
              <p className="mt-5 text-sm text-white/50">No membership fee · Cancel anytime · Free shipping</p>
            </div>
            <div className="lg:col-span-5 hidden md:flex justify-center items-end gap-2">
              <VialImg slug="tirzepatide" className="w-28 floaty" />
              <VialImg slug="bpc-157" className="w-36 floaty" />
              <VialImg slug="nad-plus" className="w-28 floaty" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
