import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import { footerLinks } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-navy text-white mt-24">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Logo inverted height={26} />
            <p className="mt-5 text-white/70 max-w-sm leading-relaxed">
              Physician-prescribed peptide therapy, compounded by licensed U.S. pharmacies and delivered to your door.
              100% online.
            </p>
            <form className="mt-8 max-w-sm" action="/contact" method="get">
              <label htmlFor="footer-email" className="eyebrow !text-white/60 block mb-2">
                Get peptide insights
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-email"
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="field !bg-white/10 !border-white/15 !text-white placeholder:!text-white/40"
                />
                <button type="submit" className="btn btn-primary !px-4" aria-label="Subscribe">
                  <Icon name="arrow" className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-2 text-xs text-white/50">No spam. Unsubscribe anytime.</p>
            </form>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group}>
                <p className="eyebrow !text-white/60 mb-4">{group}</p>
                <ul className="space-y-2.5">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[15px] text-white/85 hover:text-white transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 grid gap-6 md:grid-cols-2 items-start">
          <div className="text-xs text-white/50 leading-relaxed max-w-2xl space-y-2">
            <p>
              DirectPeptidesRx connects patients with independent, licensed physicians who evaluate each patient and
              determine whether a prescription is appropriate. Compounded medications are prepared by licensed 503A
              pharmacies to a physician&apos;s prescription and are not FDA-approved; the FDA does not review compounded
              drugs for safety, effectiveness or quality. Individual results vary. Statements on this site have not been
              evaluated by the FDA and are not intended to diagnose, treat, cure or prevent any disease.
            </p>
            <p>
              If you are experiencing a medical emergency, call 911. DirectPeptidesRx is not a substitute for emergency
              care.
            </p>
          </div>
          <div className="md:text-right text-sm text-white/60 space-y-2">
            <p>
              <a href="mailto:care@directpeptidesrx.com" className="hover:text-white">
                care@directpeptidesrx.com
              </a>
            </p>
            <p>
              <Link href="/legal/privacy" className="hover:text-white">
                Privacy
              </Link>
              <span className="mx-2">·</span>
              <Link href="/legal/terms" className="hover:text-white">
                Terms
              </Link>
              <span className="mx-2">·</span>
              <Link href="/legal/telehealth-consent" className="hover:text-white">
                Telehealth consent
              </Link>
            </p>
            <p>© {new Date().getFullYear()} DirectPeptidesRx. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
