import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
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
    <section className="border-b border-slate-200 bg-gradient-to-b from-[#F2F9F9] via-white to-paper-dim py-14 md:py-20">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <span className="section-kicker">Contact Us</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              Let&apos;s talk about your project.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share a few details and we&apos;ll come back with a clear next
              step—no sales gauntlet required to get a straight answer.
            </p>

            <div className="mt-8 space-y-3">
              {[
                { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, teal: true },
                { Icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}`, teal: false },
                { Icon: MapPin, label: "Location", value: site.location, teal: true },
                { Icon: Clock, label: "Response Time", value: "Under 4 hours, most working days", teal: false },
              ].map(({ Icon, label, value, href, teal }) => (
                <div
                  key={label}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      teal
                        ? "bg-brand-teal-soft text-brand-teal-dark"
                        : "bg-brand-indigo-soft text-brand-indigo-dark"
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="break-all text-sm font-semibold text-ink transition-colors hover:text-brand-teal-dark sm:break-normal"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-ink">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-indigo-dark">
                What happens next
              </p>
              <ol className="mt-4 space-y-3">
                {[
                  ["01", "Brief review", "A senior engineer reads your message directly."],
                  ["02", "15-min call", "We align on goals, timeline, and constraints."],
                  ["03", "Fixed quote", "Clear deliverables and schedule before kickoff."],
                ].map(([num, title, desc], idx) => (
                  <li key={num} className="flex items-start gap-3">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-white ${
                        idx % 2 === 0 ? "bg-brand-teal" : "bg-brand-indigo"
                      }`}
                    >
                      {num}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">{title}</p>
                      <p className="text-xs text-slate-500">{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card-hover">
              <div className="h-1.5 w-full bg-brand-rule" aria-hidden="true" />
              <div className="p-6 sm:p-9 lg:p-10">
                <h2 className="font-display text-2xl font-bold text-ink">
                  Send us a message
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Fill out the form below and we&apos;ll get back to you shortly.
                </p>
                <div className="mt-6">
                  <Suspense
                    fallback={
                      <div className="py-12 text-center text-sm text-slate-400">
                        Loading form...
                      </div>
                    }
                  >
                    <ContactForm />
                  </Suspense>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
