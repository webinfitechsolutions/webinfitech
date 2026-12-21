import type { Metadata } from "next";
import { ArrowRight, Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Webinfitech Solutions about your website, software, or mobile app project. We usually reply within one working day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="grid gap-14 md:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            Let's talk about what you're building.
          </h1>
          <p className="mt-5 max-w-sm text-slate-copy">
            Fill in a few details and we'll come back with next steps — no
            sales call required to get a first answer.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-3">
              <Mail size={18} className="mt-0.5 text-violet" />
              <div>
                <p className="text-sm font-medium text-ink">Email</p>
                <a href={`mailto:${site.email}`} className="text-sm text-slate-copy hover:text-ink">
                  {site.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 text-violet" />
              <div>
                <p className="text-sm font-medium text-ink">Phone</p>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="text-sm text-slate-copy hover:text-ink"
                >
                  {site.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 text-violet" />
              <div>
                <p className="text-sm font-medium text-ink">Studio</p>
                <p className="text-sm text-slate-copy">{site.location}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 text-violet" />
              <div>
                <p className="text-sm font-medium text-ink">Response time</p>
                <p className="text-sm text-slate-copy">Under 4 hours, most working days</p>
              </div>
            </li>
          </ul>

          <div className="mt-10 rounded-2xl border border-violet/20 bg-violet/5 p-6">
            <p className="eyebrow">What happens next</p>
            <ol className="mt-5 space-y-4">
              {[
                ["01", "15-minute discovery call", "We learn about your goals, users, and constraints."],
                ["02", "Scope & estimate", "You receive a clear recommendation, timeline, and price."],
                ["03", "Kickoff", "Once approved, we set the plan and get the project moving."],
              ].map(([number, title, description], index) => (
                <li key={number} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet text-[10px] font-mono text-white">
                    {number}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">{title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-copy">{description}</p>
                  </div>
                  {index < 2 && <ArrowRight className="ml-auto mt-1 hidden text-violet/50 md:block" size={15} />}
                </li>
              ))}
            </ol>
            <p className="mt-5 flex items-center gap-2 text-xs text-slate-copy">
              <Check size={14} className="text-teal-dark" /> No obligation and no hard sell.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-ink/10 bg-white p-7 md:p-10">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
