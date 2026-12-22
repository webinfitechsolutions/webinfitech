import { CheckCircle2, XCircle } from "lucide-react";
import Reveal from "@/components/Reveal";

const before = [
  "Handed off between junior developers mid-project",
  "Scope quietly grows until the invoice does too",
  "\"We'll document it later\" — which never happens",
  "Support after launch means starting from scratch",
];

const after = [
  "One senior engineer from kickoff through launch",
  "Fixed scope agreed and quoted before code begins",
  "Clean architecture and handover docs included",
  "Defined support SLA with under 4-hour response",
];

export default function WhyUs() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-kicker-indigo">Why Choose Us</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              The difference shows up after the first invoice.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
              <p className="inline-flex items-center gap-2 rounded-md bg-slate-200/80 px-3 py-1 text-xs font-semibold text-slate-700">
                Typical Agency Experience
              </p>
              <ul className="mt-6 space-y-4">
                {before.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-600 sm:text-[15px]">
                    <XCircle
                      size={18}
                      className="mt-0.5 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="spot-card spot-card--dark h-full overflow-hidden rounded-xl border border-brand-teal/40 bg-ink text-white shadow-card-hover">
              <div className="h-1.5 w-full bg-brand-rule" aria-hidden="true" />
              <div className="p-7 sm:p-9">
                <p className="inline-flex items-center gap-2 rounded-md bg-brand-teal/20 px-3 py-1 text-xs font-semibold text-teal-soft">
                  Working with Webinfitech Solutions
                </p>
                <ul className="mt-6 space-y-4">
                  {after.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-white sm:text-[15px]">
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-brand-teal-bright"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
