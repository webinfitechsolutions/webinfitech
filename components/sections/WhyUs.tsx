import { Check, X } from "lucide-react";
import Reveal from "@/components/Reveal";

const before = [
  "Handed off between junior devs mid-project",
  "Scope quietly grows until the invoice does too",
  "\"We'll document it later\" — never happens",
  "Support after launch means starting from zero",
];

const after = [
  "One senior engineer, kickoff to launch",
  "Fixed scope agreed and quoted up front",
  "Documentation shipped with the handover",
  "A support retainer with a real response time",
];

export default function WhyUs() {
  return (
    <section className="container-x py-24">
      <Reveal>
        <p className="eyebrow">Why Webinfitech Solutions</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight md:text-4xl">
          The difference shows up after the first invoice.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-2xl border border-ink/10 bg-white p-8">
            <p className="font-mono text-xs uppercase tracking-wide text-slate-copy/60">
              The usual agency experience
            </p>
            <ul className="mt-6 space-y-4">
              {before.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-copy">
                  <X size={16} className="mt-0.5 shrink-0 text-slate-copy/40" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="h-full rounded-2xl border border-teal/30 bg-ink p-8 text-paper">
            <p className="font-mono text-xs uppercase tracking-wide text-teal-soft">
              Working with Webinfitech Solutions
            </p>
            <ul className="mt-6 space-y-4">
              {after.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-paper/85">
                  <Check size={16} className="mt-0.5 shrink-0 text-teal-soft" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
