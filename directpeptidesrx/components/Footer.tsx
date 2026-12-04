import Link from "next/link";
import Icon from "./Icon";
import { ICON_PATH } from "@/lib/logoPaths";

/** Footer in the shop's layout: light grey band, one white rounded card, SMS box, mark, contact, links, disclaimers. */
export default function Footer() {
  return (
    <footer className="bg-[#f2f3f5] mt-16 pb-10 pt-10">
      <div className="mx-auto max-w-[1200px] px-4">
        <div className="rounded-[2rem] bg-white px-5 py-8 md:px-12 md:py-12 shadow-soft">
          {/* SMS box */}
          <form
            className="rounded-3xl bg-gradient-to-r from-[#eef5ff] to-[#d9e9ff] p-6 md:p-8 flex flex-col gap-5"
            action="/contact"
            method="get"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-10">
              <div className="flex-1">
                <p className="text-2xl font-bold tracking-tight">Get care updates</p>
                <p className="text-slate mt-1">Shipment alerts and physician check-ins by text. Opt in today, leave any time.</p>
              </div>
              <div className="flex items-center rounded-full bg-white shadow-soft p-1.5 pl-5 w-full md:w-[400px]">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile number"
                  aria-label="Mobile number"
                  className="flex-1 min-w-0 bg-transparent outline-none text-[15px] placeholder:text-slate/70"
                />
                <button type="submit" className="rounded-full bg-navy text-white font-semibold text-sm px-5 py-2.5 hover:bg-ink">
                  Subscribe
                </button>
              </div>
            </div>
            <label className="flex items-start gap-2.5 text-xs text-slate leading-relaxed">
              <input type="checkbox" name="consent" className="mt-0.5 w-4 h-4 rounded border-line accent-blue" />
              <span>
                I agree to recurring automated texts from DirectPeptidesRx about my care and occasional offers. Consent is not a
                condition of treatment. Msg &amp; data rates may apply. Reply STOP to cancel, HELP for help.{" "}
                <Link href="/legal/terms" className="underline">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="/legal/privacy" className="underline">
                  Privacy
                </Link>
                .
              </span>
            </label>
          </form>

          {/* Brand + contact */}
          <div className="mt-10 grid md:grid-cols-2 gap-8 items-end">
            <div>
              <svg viewBox="0 0 28 28" width="52" height="52" aria-hidden="true" className="text-blue">
                <g>
                  <path fill="#007EFF" d={ICON_PATH} />
                </g>
              </svg>
              <p className="mt-6 text-lg font-bold leading-tight">
                Licensed physicians,
                <br />
                U.S. pharmacies.
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-slate">Have a question? Message our care team.</p>
              <p className="mt-4 text-xl font-semibold text-blue">
                <a href="sms:+18332211793" className="hover:text-blue-deep">
                  Text +1 (833) 221-1793
                </a>
              </p>
              <p className="mt-1 text-xl font-semibold text-blue">
                <a href="mailto:care@directpeptidesrx.com" className="hover:text-blue-deep">
                  care@directpeptidesrx.com
                </a>
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-line flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-slate">© DirectPeptidesRx {new Date().getFullYear()}. All rights reserved.</p>
            <nav className="flex flex-wrap gap-x-5 gap-y-2 font-medium">
              {[
                ["Refunds", "/legal/terms"],
                ["Shipping", "/faq"],
                ["Privacy", "/legal/privacy"],
                ["Terms", "/legal/terms"],
                ["Telehealth consent", "/legal/telehealth-consent"],
              ].map(([l, h]) => (
                <Link key={l} href={h} className="hover:text-blue transition-colors">
                  {l}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-6 space-y-3 text-xs text-slate leading-relaxed">
            <p>
              DirectPeptidesRx connects patients with independent, licensed physicians who evaluate each patient and determine
              whether a prescription is appropriate. Treatment is not guaranteed and availability varies by state. Individual
              results vary.
            </p>
            <p>
              Compounded medications are prepared by licensed 503A pharmacies to a physician&apos;s prescription. They are not
              FDA-approved, and the FDA does not review compounded drugs for safety, effectiveness or quality. Statements on this
              site have not been evaluated by the FDA and are not intended to diagnose, treat, cure or prevent any disease.
            </p>
            <p>If you are experiencing a medical emergency, call 911. DirectPeptidesRx is not a substitute for emergency care.</p>
          </div>

          <div className="mt-8 text-xs text-slate">
            <p>DirectPeptidesRx, a division of Smith Consulting Group LLC</p>
            <p>30 N Gould Street, Suite N, Sheridan, Wyoming 82801</p>
          </div>

          <div className="mt-5 flex items-center gap-2 text-slate">
            <Icon name="lock" className="w-4 h-4" />
            <span className="text-xs font-medium">HIPAA-compliant · Secure checkout · Visa, Mastercard, Amex, Discover</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
