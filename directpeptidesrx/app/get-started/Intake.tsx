"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Icon from "@/components/Icon";
import Vial from "@/components/Vial";
import { treatments } from "@/lib/content";

const states = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC",
];

export default function Intake() {
  const params = useSearchParams();
  const initialTreatment = params.get("treatment") ?? "";
  const initialGoal = params.get("goal") ?? "";
  const [step, setStep] = useState(0);
  const [treatment, setTreatment] = useState(initialTreatment);
  const [goal, setGoal] = useState(initialGoal);
  const [form, setForm] = useState({ first: "", email: "", state: "", dob: "", sex: "" });
  const [done, setDone] = useState(false);

  const t = useMemo(() => treatments.find((x) => x.slug === treatment), [treatment]);
  const stepsList = ["Goal", "Focus", "About you", "Review"];

  const next = () => setStep((s) => Math.min(s + 1, stepsList.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const canContinue =
    step === 0 ? !!treatment : step === 1 ? !!goal : step === 2 ? !!form.first && !!form.email && !!form.state && !!form.dob : true;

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
          live, with a link to complete your medical questionnaire.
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

        {step === 2 && (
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

        {step === 3 && t && (
          <div>
            <h1 className="display text-4xl md:text-6xl">
              Ready for <em>physician review.</em>
            </h1>
            <div className="mt-8 rounded-3xl bg-white border border-line p-6 space-y-3 text-[15px]">
              <Row k="Goal" v={t.name} />
              <Row k="Focus" v={goal} />
              <Row k="Name" v={form.first} />
              <Row k="Email" v={form.email} />
              <Row k="State" v={form.state} />
            </div>
            <p className="mt-4 text-sm text-slate">
              Next: a licensed physician reviews your full medical questionnaire. If you qualify, your protocol ships
              within days. If not, you pay nothing for medication.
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
              <p className="display text-3xl mt-2">{t ? t.name : "Choose a goal"}</p>
              {t && <p className="text-sm text-slate mt-1">{t.short}</p>}
            </div>
            <div className="w-16 shrink-0">
              <Vial name={t ? t.short.split(",")[0].split(" & ")[0] : "Rx"} color="#007EFF" className="w-full" />
            </div>
          </div>
          <ul className="mt-6 space-y-2.5 text-sm">
            {["Licensed physician review", "Medication & supplies", "Free cold-chain shipping", "Unlimited care-team messaging", "No membership fee, cancel anytime"].map((x) => (
              <li key={x} className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-blue" />
                {x}
              </li>
            ))}
          </ul>
          {t && (
            <div className="mt-6 pt-6 border-t border-line flex items-baseline justify-between">
              <span className="text-sm text-slate">From</span>
              <span className="display text-4xl">
                ${t.priceFrom}
                <span className="text-lg text-slate">/mo</span>
              </span>
            </div>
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
