import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { Container } from "@/components/Section";

export const metadata: Metadata = { title: "Contact", description: "Reach the DirectPeptidesRx care team." };

export default function Contact() {
  return (
    <section className="hero-glow">
      <Container className="pt-10 md:pt-16 pb-24">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Contact</p>
            <h1 className="display text-5xl md:text-6xl">
              We&apos;re here, <em>7 days a week.</em>
            </h1>
            <p className="mt-5 text-slate text-lg">
              Existing members can message their care team directly from their account. Everyone else, say hello below.
            </p>
            <ul className="mt-8 space-y-4 text-[15px]">
              <li className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-white shadow-soft text-blue flex items-center justify-center">
                  <Icon name="mail" />
                </span>
                <a href="mailto:care@directpeptidesrx.com" className="hover:text-blue">
                  care@directpeptidesrx.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-white shadow-soft text-blue flex items-center justify-center">
                  <Icon name="phone" />
                </span>
                <span>Text or call: (555) 555-0100</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-white shadow-soft text-blue flex items-center justify-center">
                  <Icon name="chat" />
                </span>
                <span>Average response time under 2 hours</span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <form className="rounded-4xl bg-white shadow-soft p-6 md:p-10 grid sm:grid-cols-2 gap-4" action="#" method="post">
              <label className="block">
                <span className="text-sm font-medium">Name</span>
                <input className="field mt-1.5" name="name" placeholder="Your name" />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input className="field mt-1.5" type="email" name="email" placeholder="you@email.com" />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-medium">Topic</span>
                <select className="field mt-1.5" name="topic" defaultValue="general">
                  <option value="general">General question</option>
                  <option value="member">I&apos;m a member</option>
                  <option value="press">Press</option>
                  <option value="partners">Partnerships</option>
                  <option value="careers">Careers</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-medium">Message</span>
                <textarea className="field mt-1.5 min-h-[140px]" name="message" placeholder="How can we help?" />
              </label>
              <div className="sm:col-span-2 flex items-center justify-between gap-4 flex-wrap">
                <p className="text-xs text-slate max-w-sm">Please don&apos;t include medical details here. Members: use secure messaging in your account.</p>
                <button type="submit" className="btn btn-primary">
                  Send message
                  <Icon name="arrow" className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
