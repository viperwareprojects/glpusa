"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import Icon from "@/components/Icon";
import VialImg from "@/components/VialImg";
import { peptides, treatments, type Peptide } from "@/lib/content";

const states = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC",
];

const PLAN_MONTHS = [12, 6, 3, 1] as const;
type Months = (typeof PLAN_MONTHS)[number];
/** Dollars off the monthly price for longer plans (placeholder pricing). */
const PLAN_DISCOUNT: Record<Months, number> = { 1: 0, 3: 5, 6: 10, 12: 15 };
const PLAN_BADGE: Partial<Record<Months, string>> = { 12: "Max savings", 6: "Most popular" };
const monthly = (p: Peptide, m: Months) => p.price - PLAN_DISCOUNT[m];
const savings = (p: Peptide, m: Months) => p.price * m - monthly(p, m) * m;
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const monthsLabel = (m: number) => `${m} month${m > 1 ? "s" : ""}`;

const included = [
  "Licensed physician evaluation, 100% online",
  "Medication included, same price at every dose",
  "Free expedited shipping",
  "Check-ins and messaging with your care team",
  "No contracts, cancel anytime",
];

export default function Intake() {
  const params = useSearchParams();
  const initialTreatment = params.get("treatment") ?? "";
  const initialGoal = params.get("goal") ?? "";
  const [step, setStep] = useState(0);
  const [treatment, setTreatment] = useState(initialTreatment);
  const [goal, setGoal] = useState(initialGoal);
  const [peptide, setPeptide] = useState(params.get("peptide") ?? "");
  const [months, setMonths] = useState<Months>(6);
  const [form, setForm] = useState({ first: "", email: "", state: "", dob: "", sex: "" });
  const [done, setDone] = useState(false);
  const { data: session } = useSession();

  // Signed-in visitors: prefill first name and email from their Google account (only into empty fields).
  useEffect(() => {
    const u = session?.user;
    if (!u) return;
    setForm((f) => ({
      ...f,
      first: f.first || (u.name?.split(" ")[0] ?? ""),
      email: f.email || (u.email ?? ""),
    }));
  }, [session?.user]);

  const t = useMemo(() => treatments.find((x) => x.slug === treatment), [treatment]);
  const options = useMemo(
    () => (t ? t.peptides.map((s) => peptides.find((p) => p.slug === s)).filter((p): p is Peptide => !!p) : []),
    [t],
  );
  const med = options.find((p) => p.slug === peptide);
  const stepsList = ["Goal", "Focus", "Plan", "About you", "Review"];

  const next = () => setStep((s) => Math.min(s + 1, stepsList.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const canContinue =
    step === 0 ? !!treatment : step === 1 ? !!goal : step === 2 ? !!med : step === 3 ? !!form.first && !!form.email && !!form.state && !!form.dob : true;

  if (done) {
    return (
      <div className="max-w-xl mx-auto text-center py-16">
        <span className="mx-auto w-16 h-16 rounded-full bg-blue text-white flex items-center justify-center">
          <Icon name="check" className="w-7 h-7" />
        </span>
        <h1 className="display text-4xl md:text-5xl mt-8">
          You&apos;re on the list, {form.first}.
        </h1>
        <p className="mt-4 text-slate text-lg">
          We&apos;re opening physician intake state by state. We&apos;ll email {form.email} the moment {form.state} is
          live, with a link to complete your medical questionnaire and confirm your{" "}
          {med ? `${med.name} ${monthsLabel(months)} plan` : "plan"}.
        </p>
        <Link href="/" className="btn btn-outline mt-8">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-7">
        <ol className="flex items-center gap-1.5 sm:gap-2 text-xs font-mono uppercase tracking-wider text-slate mb-8 overflow-hidden">
          {stepsList.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${i <= step ? "bg-blue text-white" : "bg-white border border-line"}`}>
                {i + 1}
              </span>
              <span className={`${i === step ? "text-navy" : "hidden sm:inline"} whitespace-nowrap`}>{s}</span>
              {i < stepsList.length - 1 && <span className="w-3 sm:w-6 h-px bg-line mx-0.5 sm:mx-1" />}
            </li>
          ))}
        </ol>

        {step === 0 && (
          <div>
            <h1 className="display text-4xl md:text-6xl">
              What brings you <em>here?</em>
            </h1>
            <p className="mt-4 text-slate text-lg">Pick the goal that matters most. Your physician can add others later.</p>
            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {treatments.map((x) => {
                const active = treatment === x.slug;
                return (
                  <button
                    key={x.slug}
                    type="button"
                    onClick={() => {
                      setTreatment(x.slug);
                      setGoal("");
                      setPeptide("");
                    }}
                    className={`text-left rounded-2xl p-4 border transition-all flex items-center justify-between gap-3 ${
                      active ? "bg-navy text-white border-navy" : "bg-white border-line hover:border-blue/40"
                    }`}
                  >
                    <span>
                      <span className="block font-medium">{x.name}</span>
                      <span className={`block text-sm ${active ? "text-white/70" : "text-slate"}`}>{x.short}</span>
                    </span>
                    {active && <Icon name="check" className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && t && (
          <div>
            <h1 className="display text-4xl md:text-6xl">
              What&apos;s your {t.name.toLowerCase()} <em>goal?</em>
            </h1>
            <div className="mt-8 grid gap-3">
              {[...t.goals, "All of the above"].map((g) => {
                const active = goal === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGoal(g)}
                    className={`text-left rounded-2xl px-5 py-4 border transition-all flex items-center justify-between ${
                      active ? "bg-navy text-white border-navy" : "bg-white border-line hover:border-blue/40"
                    }`}
                  >
                    {g}
                    {active && <Icon name="check" className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && t && (
          <div>
            <h1 className="display text-4xl md:text-6xl">
              Choose your <em>plan.</em>
            </h1>
            <p className="mt-4 text-slate text-lg">Pick a medication, then how often it ships. Longer plans lock in a lower monthly price.</p>
            <p className="mt-8 text-sm font-semibold text-navy">Medication</p>
            <div className="mt-3 grid sm:grid-cols-2 gap-3">
              {options.map((p) => {
                const active = peptide === p.slug;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setPeptide(p.slug)}
                    className={`group text-left rounded-2xl border bg-white overflow-hidden flex items-center h-[76px] transition-all ${
                      active ? "border-blue ring-2 ring-blue/20" : "border-line hover:border-blue/40"
                    }`}
                  >
                    <span className="relative w-[72px] h-full shrink-0 overflow-hidden bg-gradient-to-br from-[#E3EDFF] to-[#F7F1EA]">
                      <VialImg slug={p.slug} className="absolute left-1/2 top-1/2 w-[56px] -translate-x-1/2 -translate-y-[42%]" sizes="56px" />
                    </span>
                    <span className="flex-1 min-w-0 px-4">
                      <span className="block font-medium text-navy truncate">{p.name}</span>
                      <span className="block text-xs text-slate truncate">
                        {p.route} · from {usd(monthly(p, 12))}/mo
                      </span>
                    </span>
                    <span
                      className={`mr-4 w-5 h-5 rounded-full border-2 shrink-0 ${
                        active ? "border-blue bg-blue shadow-[inset_0_0_0_3px_white]" : "border-line"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            {med && (
              <>
                <p className="mt-8 text-sm font-semibold text-navy">Shipping plan</p>
                <p className="text-xs text-slate mt-0.5">Each month includes 4 weeks of medication.</p>
                <div className="mt-3 space-y-3">
                  {PLAN_MONTHS.map((m) => {
                    const active = months === m;
                    const badge = PLAN_BADGE[m];
                    const save = savings(med, m);
                    return (
                      <div key={m} className={`rounded-2xl overflow-hidden ${badge ? (m === 12 ? "bg-[#0b8a3e]" : "bg-navy") : ""}`}>
                        {badge && <p className="text-center text-xs font-semibold text-white py-1.5">{badge}</p>}
                        <button
                          type="button"
                          onClick={() => setMonths(m)}
                          className={`w-full text-left rounded-2xl bg-white border-2 px-5 py-4 transition-colors ${
                            active ? "border-blue" : "border-transparent ring-1 ring-line hover:ring-blue/40"
                          }`}
                        >
                          <span className="flex items-start justify-between gap-4">
                            <span className="flex items-start gap-3">
                              <span
                                className={`mt-1 w-5 h-5 rounded-full border-2 shrink-0 ${
                                  active ? "border-blue bg-blue shadow-[inset_0_0_0_3px_white]" : "border-line"
                                }`}
                              />
                              <span>
                                <span className="block text-lg font-semibold text-navy">{m} month plan</span>
                                {save > 0 && (
                                  <span className="inline-block mt-1 rounded-full bg-[#E8F5EC] text-[#0b8a3e] text-xs font-semibold px-2 py-0.5">
                                    You save {usd(save)}
                                  </span>
                                )}
                              </span>
                            </span>
                            <span className="text-right">
                              <span className="block text-xl font-bold text-blue">
                                {usd(monthly(med, m))}
                                <span className="text-sm font-medium">/mo</span>
                              </span>
                              {m > 1 && <span className="block text-xs text-slate line-through">{usd(med.price)}/mo</span>}
                            </span>
                          </span>
                          {active && (
                            <span className="block mt-4 pt-4 border-t border-line">
                              <span className="block text-xs text-slate mb-2">Plan breakdown</span>
                              <span className="grid gap-1.5 text-sm">
                                {[
                                  "Free physician evaluation, 100% online",
                                  `Billed ${usd(monthly(med, m) * m)} ${m > 1 ? `every ${m} months` : "monthly"}, equal to ${usd(monthly(med, m))}/mo`,
                                  "Free expedited shipping",
                                  "Check-ins and messaging with your care team",
                                ].map((x) => (
                                  <span key={x} className="flex items-center gap-2">
                                    <Icon name="check" className="w-4 h-4 text-blue shrink-0" />
                                    {x}
                                  </span>
                                ))}
                              </span>
                            </span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h1 className="display text-4xl md:text-6xl">
              A little <em>about you.</em>
            </h1>
            <p className="mt-4 text-slate text-lg">We use this to match you with a physician licensed in your state.</p>
            <form className="mt-8 grid sm:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
              <label className="block">
                <span className="text-sm font-medium">First name</span>
                <input className="field mt-1.5" value={form.first} onChange={(e) => setForm({ ...form, first: e.target.value })} placeholder="Alex" />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input className="field mt-1.5" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
              </label>
              <label className="block">
                <span className="text-sm font-medium">State</span>
                <select className="field mt-1.5" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })}>
                  <option value="">Select</option>
                  {states.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium">Date of birth</span>
                <input className="field mt-1.5" type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
              </label>
              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-medium">Sex assigned at birth</legend>
                <div className="mt-1.5 flex gap-2">
                  {["Female", "Male", "Prefer to say later"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setForm({ ...form, sex: s })}
                      className={`rounded-full px-4 py-2 text-sm border ${form.sex === s ? "bg-navy text-white border-navy" : "bg-white border-line"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
            </form>
            <p className="mt-4 text-xs text-slate">
              Protected by HIPAA-compliant encryption. By continuing you agree to our{" "}
              <Link href="/legal/telehealth-consent" className="link">
                telehealth consent
              </Link>{" "}
              and{" "}
              <Link href="/legal/privacy" className="link">
                privacy policy
              </Link>
              .
            </p>
          </div>
        )}

        {step === 4 && t && med && (
          <div>
            <h1 className="display text-4xl md:text-6xl">
              Ready for <em>physician review.</em>
            </h1>
            <div className="mt-8 rounded-3xl bg-white border border-line p-6 space-y-3 text-[15px]">
              <Row k="Goal" v={t.name} />
              <Row k="Focus" v={goal} />
              <Row k="Medication" v={med.name} />
              <Row k="Plan" v={`${monthsLabel(months)} · ${usd(monthly(med, months))}/mo`} />
              <Row k="Name" v={form.first} />
              <Row k="Email" v={form.email} />
              <Row k="State" v={form.state} />
            </div>
            <p className="mt-4 text-sm text-slate">
              Nothing is charged today. A licensed physician reviews your full medical questionnaire first. If you qualify,
              your {monthsLabel(months)} plan is billed at {usd(monthly(med, months) * months)}
              {months > 1 ? ` and renews every ${months} months` : " and renews monthly"}. Cancel anytime. If a physician
              decides treatment isn&apos;t right for you, you pay nothing.
            </p>
          </div>
        )}

        <div className="mt-10 flex items-center gap-3">
          {step > 0 && (
            <button type="button" onClick={back} className="btn btn-ghost">
              Back
            </button>
          )}
          {step < stepsList.length - 1 ? (
            <button type="button" onClick={next} disabled={!canContinue} className="btn btn-primary disabled:opacity-40 disabled:cursor-not-allowed">
              Continue
              <Icon name="arrow" className="w-4 h-4" />
            </button>
          ) : (
            <button type="button" onClick={() => setDone(true)} className="btn btn-primary btn-lg">
              Submit for review
              <Icon name="arrow" className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <aside className="lg:col-span-5">
        <div className="sticky top-24 rounded-4xl bg-white shadow-soft p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Your plan</p>
              <p className="display text-3xl mt-2">{med ? med.name : t ? t.name : "Choose a goal"}</p>
              {(med || t) && (
                <p className="text-sm text-slate mt-1">{med ? `${med.route} · ${monthsLabel(months)} plan` : t?.short}</p>
              )}
            </div>
            <div className="w-16 shrink-0">
              <VialImg slug={med ? med.slug : t ? t.peptides[0] : "bpc-157"} className="w-full" sizes="64px" />
            </div>
          </div>
          <ul className="mt-6 space-y-2.5 text-sm">
            {included.map((x) => (
              <li key={x} className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-blue" />
                {x}
              </li>
            ))}
          </ul>
          {med ? (
            <div className="mt-6 pt-6 border-t border-line space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate">
                  {med.name} ({monthsLabel(months)})
                </span>
                <span className="font-medium">{usd(monthly(med, months) * months)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate">Shipping</span>
                <span className="font-medium">Free</span>
              </div>
              <div className="flex justify-between items-baseline pt-2">
                <span className="font-semibold">Total if approved</span>
                <span className="display text-3xl">
                  {savings(med, months) > 0 && (
                    <span className="text-base text-slate line-through mr-2 font-normal">{usd(med.price * months)}</span>
                  )}
                  {usd(monthly(med, months) * months)}
                </span>
              </div>
              {savings(med, months) > 0 && (
                <p className="rounded-xl bg-[#E8F5EC] text-[#0b8a3e] text-center font-medium py-2">
                  You save {usd(savings(med, months))} with this plan
                </p>
              )}
            </div>
          ) : (
            t && (
            <div className="mt-6 pt-6 border-t border-line flex items-baseline justify-between">
              <span className="text-sm text-slate">From</span>
              <span className="display text-4xl">
                ${t.priceFrom}
                <span className="text-lg text-slate">/mo</span>
              </span>
            </div>
            )
          )}
        </div>
      </aside>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-line last:border-0 pb-3 last:pb-0">
      <span className="text-slate">{k}</span>
      <span className="font-medium text-right">{v || "—"}</span>
    </div>
  );
}
