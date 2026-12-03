import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import Vial from "@/components/Vial";
import Reveal from "@/components/Reveal";
import GoalQuiz from "@/components/GoalQuiz";
import Accordion from "@/components/Accordion";
import TrustStrip from "@/components/TrustStrip";
import PeptideCard from "@/components/PeptideCard";
import CTA from "@/components/CTA";
import { Container, Section } from "@/components/Section";
import { clinicians, faqs, peptides, steps, stories, treatments, u } from "@/lib/content";

const weightLoss = treatments.find((t) => t.slug === "weight-loss")!;
const recovery = treatments.find((t) => t.slug === "recovery")!;
const gh = treatments.find((t) => t.slug === "growth-hormone")!;
const longevity = treatments.find((t) => t.slug === "longevity")!;
const smallTiles = treatments.filter((t) => !["weight-loss", "recovery"].includes(t.slug));

const tileVial: Record<string, { name: string; color: string }> = {
  "growth-hormone": { name: "Sermorelin", color: "#0062CC" },
  longevity: { name: "NAD+", color: "#0EA5E9" },
  "sexual-health": { name: "PT-141", color: "#2563EB" },
  "skin-hair": { name: "GHK-Cu", color: "#0891B2" },
  "sleep-stress": { name: "Selank", color: "#4F46E5" },
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero-glow">
        <Container className="pt-10 md:pt-16 pb-6">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue" />
                Physician-prescribed peptide therapy
              </p>
              <h1 className="display text-[2.9rem] leading-[0.98] sm:text-6xl md:text-7xl lg:text-[5.5rem] max-w-4xl">
                Peptide therapy, <em className="underline-accent">prescribed.</em>
              </h1>
              <p className="mt-6 text-lg md:text-2xl text-navy/80 max-w-2xl leading-snug">
                Precision protocols for weight loss, recovery, performance and longevity. Designed by licensed
                physicians, compounded by licensed U.S. pharmacies, delivered to your door.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/get-started" className="btn btn-primary btn-lg">
                  Find my protocol
                  <Icon name="arrow" className="w-4 h-4" />
                </Link>
                <Link href="/how-it-works" className="btn btn-outline btn-lg">
                  How it works
                </Link>
              </div>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
                <div className="flex items-center gap-3 rounded-full bg-white shadow-soft pl-2 pr-5 py-2 w-fit">
                  <div className="flex -space-x-2">
                    {clinicians.slice(0, 3).map((c) => (
                      <span key={c.role} className="relative w-9 h-9 rounded-full ring-2 ring-white overflow-hidden">
                        <Image src={c.image} alt="" fill sizes="36px" className="object-cover" />
                      </span>
                    ))}
                  </div>
                  <div className="text-xs leading-tight">
                    <p className="font-semibold uppercase tracking-wide text-navy">Designed by</p>
                    <p className="font-semibold uppercase tracking-wide text-navy">licensed physicians</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-medium text-navy lg:justify-end">
                  {["503A compounding pharmacies", "Third-party tested", "Free cold-chain shipping"].map((t) => (
                    <span key={t} className="rounded-full bg-white/70 border border-line px-3 py-1.5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Two big cards */}
          <div className="mt-10 md:mt-14 grid md:grid-cols-2 gap-4">
            {[weightLoss, recovery].map((t, i) => (
              <Reveal key={t.slug} delay={i * 80}>
                <Link
                  href={`/treatments/${t.slug}`}
                  className="group relative block aspect-[4/5] sm:aspect-[5/4] md:aspect-[4/3] rounded-4xl overflow-hidden"
                >
                  <Image
                    src={t.image}
                    alt={t.imageAlt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex items-end justify-between gap-4">
                    <div>
                      <p className="eyebrow !text-white/70 mb-2">{t.short}</p>
                      <h2 className="display text-4xl md:text-5xl text-white">{t.name === "Weight loss" ? "Lose weight" : "Recover faster"}</h2>
                    </div>
                    <span className="w-12 h-12 rounded-full bg-white text-navy flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-1">
                      <Icon name="arrow" className="w-5 h-5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Five tiles */}
          <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {smallTiles.map((t, i) => (
              <Reveal key={t.slug} delay={i * 60}>
                <Link
                  href={`/treatments/${t.slug}`}
                  className="group card h-full p-5 flex flex-col justify-between min-h-[160px] hover:bg-sky transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="display text-2xl leading-tight">{t.name}</h3>
                    <div className="w-12 shrink-0 -mt-1 -mr-1 transition-transform group-hover:-translate-y-1">
                      <Vial name={tileVial[t.slug].name} color={tileVial[t.slug].color} className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="text-sm text-slate mt-6">{t.short}</p>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Insider strip */}
          <Reveal className="mt-4">
            <div className="rounded-3xl bg-gradient-to-r from-sky to-sky-3 px-6 py-5 flex flex-col md:flex-row md:items-center gap-4">
              <p className="display text-2xl shrink-0">New peptides</p>
              <div className="flex-1 rounded-full bg-white/80 border border-white px-5 py-3 text-sm text-navy">
                Get first access as our physicians add new protocols.{" "}
                <Link href="/contact" className="link font-medium">
                  Join the insiders list →
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 md:mt-12">
            <TrustStrip />
          </div>
        </Container>
      </section>

      {/* WEIGHT LOSS FEATURE */}
      <Section className="!pb-4">
        <Reveal>
          <div className="relative rounded-4xl overflow-hidden bg-sand min-h-[520px] grid lg:grid-cols-2">
            <div className="relative order-2 lg:order-1 min-h-[360px] lg:min-h-0">
              <Image
                src={u("1507003211169-0a1dd7228f2d", 1400)}
                alt="Smiling man after a workout"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-sand/40 hidden lg:block" />
            </div>
            <div className="order-1 lg:order-2 p-8 md:p-14 flex flex-col justify-center">
              <p className="eyebrow mb-4">{weightLoss.eyebrow}</p>
              <h2 className="display text-4xl md:text-6xl">
                <em>Lose weight.</em>
                <br />
                Curb cravings.
                <br />
                Boost metabolism.
              </h2>
              <p className="mt-6 text-lg text-navy/80 max-w-md">
                GLP-1 and GIP weight loss guided by science, grounded in care. Compounded semaglutide and tirzepatide,
                dosed by your physician.
              </p>
              <div className="mt-8">
                <Link href="/treatments/weight-loss" className="btn btn-primary">
                  See my options
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <Reveal>
            <GoalQuiz title="What's your weight loss goal?" options={weightLoss.goals} treatment="weight-loss" tone="sand" />
          </Reveal>
          <Reveal delay={80}>
            <div className="card h-full p-6 md:p-7 flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="display text-2xl md:text-[1.75rem] leading-tight">Compounded GLP-1s</h3>
                  <p className="text-sm text-slate mt-2">Custom-formulated to your dose</p>
                  <p className="mt-4 text-sm">
                    <span className="font-semibold text-blue">Semaglutide</span>
                    <br />
                    <Link href="/treatments/weight-loss" className="link">
                      From ${weightLoss.priceFrom}/mo →
                    </Link>
                  </p>
                  <p className="mt-4 text-sm">
                    <span className="font-semibold text-blue">Tirzepatide</span>
                    <br />
                    <Link href="/treatments/weight-loss" className="link">
                      From $299/mo →
                    </Link>
                  </p>
                </div>
                <div className="flex -space-x-6 shrink-0">
                  <Vial name="Semaglutide" color="#007EFF" className="w-20" />
                  <Vial name="Tirzepatide" color="#0A3D8F" className="w-20 translate-y-4" />
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="card card-sky h-full p-6 md:p-7 flex flex-col">
              <h3 className="display text-2xl md:text-[1.75rem] leading-tight">Clinically proven weight loss</h3>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {weightLoss.highlights.slice(0, 2).map((h) => (
                  <div key={h.stat}>
                    <p className="display text-5xl text-blue">
                      <span className="text-3xl align-top">↓</span>
                      {h.stat}
                    </p>
                    <p className="text-sm mt-2 text-navy/80">{h.label}</p>
                    <p className="text-xs text-slate mt-1">{h.note}</p>
                  </div>
                ))}
              </div>
              <p className="mt-auto pt-6 text-xs text-slate">
                Results from published clinical trials of the active ingredient. Individual results vary. Compounded
                medications are not FDA-approved.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* RECOVERY FEATURE */}
      <Section className="!pb-4">
        <Reveal>
          <div className="relative rounded-4xl overflow-hidden bg-sky min-h-[520px] grid lg:grid-cols-2">
            <div className="p-8 md:p-14 flex flex-col justify-center">
              <p className="eyebrow mb-4">{recovery.eyebrow}</p>
              <h2 className="display text-4xl md:text-6xl">
                Next-generation <em>recovery</em> medicine.
              </h2>
              <p className="mt-6 text-lg text-navy/80 max-w-md">
                It&apos;s not just rest. BPC-157 and TB-500 are prescribed to support tendon, ligament, joint and gut
                repair, so you can get back faster.
              </p>
              <div className="mt-8">
                <Link href="/treatments/recovery" className="btn btn-primary">
                  See my options
                </Link>
              </div>
            </div>
            <div className="relative min-h-[360px] lg:min-h-0">
              <Image
                src={u("1546483875-ad9014c88eba", 1400)}
                alt="Woman training in a gym"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <Reveal>
            <div className="card card-sky h-full p-6 md:p-7">
              <h3 className="display text-2xl md:text-[1.75rem] leading-tight">Treatment formats that fit your life</h3>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Injectable", "Oral capsule", "Nasal spray", "Topical"].map((f) => (
                  <span key={f} className="rounded-full bg-white px-4 py-2 text-sm font-medium">
                    {f}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex items-end gap-2">
                <Vial name="BPC-157" color="#1C6AE0" className="w-24" />
                <Vial name="TB-500" color="#2F7DE1" className="w-20" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card h-full p-6 md:p-7 flex flex-col">
              <h3 className="display text-2xl md:text-[1.75rem] leading-tight">Make recovery your new normal</h3>
              <p className="display text-6xl text-blue mt-6">4 to 8 wk</p>
              <p className="text-sm text-navy/80 mt-2">typical targeted recovery cycle</p>
              <div className="mt-auto pt-6 flex items-end justify-between text-xs text-slate font-mono">
                <span>wk 0</span>
                <span>wk 2</span>
                <span>wk 4</span>
                <span>wk 8</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-blue" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <GoalQuiz title="Why do you want to recover faster?" options={recovery.goals} treatment="recovery" tone="mist" />
          </Reveal>
        </div>
      </Section>

      {/* GH + LONGEVITY */}
      <Section className="!pb-4">
        <Reveal>
          <div className="relative rounded-4xl overflow-hidden bg-gradient-to-br from-sky-2 to-sky-3 min-h-[520px] grid lg:grid-cols-2">
            <div className="relative order-2 lg:order-1 min-h-[360px] lg:min-h-0">
              <Image
                src={u("1552674605-db6ffd4facb5", 1400)}
                alt="Runners at sunrise"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2 p-8 md:p-14 flex flex-col justify-center">
              <p className="eyebrow mb-4">Performance & longevity</p>
              <h2 className="display text-4xl md:text-6xl">
                The new way to <em>build, sleep and age</em> better.
              </h2>
              <p className="mt-6 text-lg text-navy/80 max-w-md">
                Growth hormone secretagogues and NAD+ protocols that work with your biology, prescribed and monitored by
                your physician with optional lab tracking.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/treatments/growth-hormone" className="btn btn-primary">
                  Growth hormone peptides
                </Link>
                <Link href="/treatments/longevity" className="btn btn-white">
                  Longevity
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <Reveal>
            <GoalQuiz title="How would peptides best help you?" options={gh.goals} treatment="growth-hormone" tone="sky" />
          </Reveal>
          <Reveal delay={80}>
            <div className="card h-full p-6 md:p-7 flex flex-col">
              <h3 className="display text-2xl md:text-[1.75rem] leading-tight">Sermorelin & CJC / Ipamorelin</h3>
              <p className="text-sm text-slate mt-2">Nightly, works with your natural GH pulse.</p>
              <div className="my-6 flex justify-center">
                <Vial name="CJC / Ipa" sub="Nightly" color="#3B82F6" className="w-28 rotate-12" />
              </div>
              <Link href="/treatments/growth-hormone" className="link text-sm mt-auto">
                From ${gh.priceFrom}/mo →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="card card-sand h-full p-6 md:p-7 flex flex-col">
              <h3 className="display text-2xl md:text-[1.75rem] leading-tight">NAD+ and the longevity stack</h3>
              <ul className="mt-6 space-y-3">
                {longevity.highlights.map((h) => (
                  <li key={h.stat} className="flex gap-3 text-sm">
                    <span className="font-mono text-blue font-medium shrink-0 w-24">{h.stat}</span>
                    <span className="text-navy/80">{h.label}</span>
                  </li>
                ))}
              </ul>
              <Link href="/treatments/longevity" className="btn btn-navy btn-sm w-fit mt-8">
                Learn more
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section id="how">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow mb-4">How it works</p>
          <h2 className="display text-4xl md:text-6xl">
            From intake to <em>your door</em> in days.
          </h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="card h-full p-6 md:p-7 flex flex-col">
                <p className="font-mono text-blue text-sm">{s.n}</p>
                <h3 className="display text-2xl md:text-3xl mt-6">{s.title}</h3>
                <p className="mt-3 text-slate text-[15px] leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 text-center">
          <Link href="/get-started" className="btn btn-primary btn-lg">
            Start my intake
            <Icon name="arrow" className="w-4 h-4" />
          </Link>
        </Reveal>
      </Section>

      {/* PEPTIDE RAIL */}
      <section className="py-16 md:py-24 bg-mist">
        <Container>
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-4">The formulary</p>
              <h2 className="display text-4xl md:text-6xl">
                16 peptides. <em>One</em> prescription.
              </h2>
            </div>
            <Link href="/peptides" className="btn btn-outline w-fit">
              Browse all peptides
            </Link>
          </Reveal>
        </Container>
        <div className="mt-10 overflow-x-auto no-scrollbar">
          <div className="flex gap-4 px-4 md:px-8 w-max mx-auto max-w-none">
            {peptides.slice(0, 10).map((p) => (
              <div key={p.slug} className="w-[280px] shrink-0">
                <PeptideCard p={p} compact />
              </div>
            ))}
            <Link
              href="/peptides"
              className="w-[200px] shrink-0 rounded-3xl bg-navy text-white p-6 flex flex-col justify-between hover:bg-ink"
            >
              <span className="display text-3xl">+6 more</span>
              <span className="flex items-center gap-2 text-sm font-medium">
                See all <Icon name="arrow" className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CLINICIANS */}
      <Section id="clinicians">
        <Reveal className="text-center max-w-3xl mx-auto">
          <p className="eyebrow mb-4">Clinical team</p>
          <h2 className="display text-4xl md:text-6xl">Designed by licensed physicians and pharmacists.</h2>
          <p className="mt-5 text-slate text-lg">
            Our medical team designs, tests and monitors every protocol offered at DirectPeptidesRx, so you get
            cutting-edge care backed by clinical evidence, not internet forums.
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {clinicians.map((c, i) => (
            <Reveal key={c.role} delay={i * 50}>
              <div>
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-mist">
                  <Image src={c.image} alt={c.role} fill sizes="(min-width: 1024px) 16vw, 50vw" className="object-cover" />
                </div>
                <p className="display text-xl mt-4">{c.role}</p>
                <p className="text-sm text-slate mt-1">{c.creds}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 grid md:grid-cols-3 gap-4">
          {[
            { icon: "shield", t: "State-licensed", d: "Every prescription is written by a physician licensed in your state." },
            { icon: "flask", t: "503A pharmacies", d: "Compounded by licensed U.S. pharmacies with third-party potency and sterility testing." },
            { icon: "lock", t: "Private by design", d: "HIPAA-compliant platform, discreet packaging and no insurance paperwork." },
          ].map((b) => (
            <div key={b.t} className="rounded-3xl border border-line p-6 flex gap-4">
              <span className="w-11 h-11 rounded-2xl bg-sky text-blue flex items-center justify-center shrink-0">
                <Icon name={b.icon} className="w-5 h-5" />
              </span>
              <div>
                <p className="font-semibold">{b.t}</p>
                <p className="text-sm text-slate mt-1">{b.d}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* STORIES */}
      <Section className="!pt-0">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4">Member stories</p>
            <h2 className="display text-4xl md:text-6xl">
              Real people. <em>Real protocols.</em>
            </h2>
          </div>
          <p className="text-sm text-slate max-w-xs">Individual results vary. Stories shared with permission.</p>
        </Reveal>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stories.map((s, i) => (
            <Reveal key={s.name} delay={i * 70}>
              <figure className="card h-full p-6 flex flex-col">
                <blockquote className="display text-xl leading-snug">&ldquo;{s.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto pt-6 flex items-center gap-3">
                  <span className="relative w-11 h-11 rounded-full overflow-hidden">
                    <Image src={s.image} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-medium">{s.name}</span>
                    <span className="block text-xs text-slate">{s.detail}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="!pt-0">
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-4">FAQ</p>
            <h2 className="display text-4xl md:text-5xl">
              Questions, <em>answered.</em>
            </h2>
            <p className="mt-5 text-slate">
              Can&apos;t find what you need?{" "}
              <Link href="/contact" className="link">
                Message our care team
              </Link>
              .
            </p>
          </Reveal>
          <Reveal className="lg:col-span-8">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Section>

      <CTA />

      {/* GUIDE + COMMUNITY */}
      <Section className="!pt-0">
        <div className="grid md:grid-cols-2 gap-4">
          <Reveal>
            <div className="card card-sky h-full p-8 md:p-12 text-center flex flex-col items-center">
              <h2 className="display text-4xl md:text-5xl">All your peptide questions, answered.</h2>
              <p className="mt-4 text-navy/80 max-w-md">
                Get the free Peptides 101 guide: how peptides work, which protocols fit which goals, and what to expect
                in your first 90 days.
              </p>
              <form className="mt-8 flex w-full max-w-sm gap-2" action="/contact" method="get">
                <input type="email" name="email" placeholder="Email" className="field" aria-label="Email" />
                <button type="submit" className="btn btn-primary whitespace-nowrap">
                  Get the guide
                </button>
              </form>
              <p className="mt-3 text-xs text-slate">
                By subscribing you agree to the{" "}
                <Link href="/legal/terms" className="link">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="/legal/privacy" className="link">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card card-sand h-full p-8 md:p-12 text-center flex flex-col items-center">
              <h2 className="display text-4xl md:text-5xl">Join the DirectPeptidesRx community.</h2>
              <p className="mt-4 text-navy/80 max-w-md">
                Compare progress, share what&apos;s working and get physician-vetted answers from people on the same
                protocols.
              </p>
              <Link href="/contact" className="btn btn-navy mt-8">
                Join the conversation
              </Link>
              <div className="mt-8 w-full max-w-sm space-y-2 text-left">
                {[
                  ["Week 6 on tirzepatide. Appetite is finally quiet and my labs look better than they have in years."],
                  ["Shoulder is 90% after the recovery cycle. My physician checked in twice without me asking."],
                ].map(([q], i) => (
                  <div key={i} className="rounded-2xl bg-white/80 px-4 py-3 text-sm text-navy/80">
                    {q}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
