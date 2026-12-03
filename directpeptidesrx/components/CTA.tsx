import Link from "next/link";
import Icon from "./Icon";
import Vial from "./Vial";
import { Container } from "./Section";

export default function CTA() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-4xl bg-navy text-white px-6 py-14 md:px-16 md:py-20">
          <div
            className="absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(50% 60% at 85% 20%, rgba(0,126,255,0.55), transparent 60%), radial-gradient(40% 50% at 10% 100%, rgba(0,126,255,0.35), transparent 60%)",
            }}
          />
          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow !text-white/60 mb-4">Start today</p>
              <h2 className="display text-4xl md:text-6xl">
                Your protocol, <em className="!text-[#8CC4FF]">prescribed</em> in days, not months.
              </h2>
              <p className="mt-5 text-white/75 text-lg max-w-xl">
                A 5-minute intake, a licensed physician review, and your personalized peptide protocol shipped free to
                your door.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/get-started" className="btn btn-primary btn-lg">
                  Get started
                  <Icon name="arrow" className="w-4 h-4" />
                </Link>
                <Link href="/how-it-works" className="btn btn-lg bg-white/10 text-white hover:bg-white/15">
                  How it works
                </Link>
              </div>
              <p className="mt-5 text-sm text-white/50">No membership fee · Cancel anytime · Free shipping</p>
            </div>
            <div className="lg:col-span-5 hidden md:flex justify-center gap-4">
              <Vial name="Tirzepatide" color="#0A3D8F" className="w-28 floaty" />
              <Vial name="BPC-157" color="#007EFF" className="w-36 floaty" />
              <Vial name="NAD+" color="#0EA5E9" className="w-28 floaty" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
