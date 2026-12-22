import Link from "next/link";
import {
  ArrowRight,
  CloudCog,
  Code2,
  Globe,
  Headphones,
  PenTool,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/content";

const serviceIcons = [
  Globe,
  Code2,
  Smartphone,
  ShoppingBag,
  CloudCog,
  PenTool,
  Headphones,
];

export default function ServicesPreview() {
  const coreServices = services.slice(0, 6);
  const supportService = services[6];
  const SupportIcon = serviceIcons[6];

  return (
    <section className="bg-paper-dim py-20 md:py-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="section-kicker">What We Build</span>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold text-ink sm:text-4xl">
                End-to-end engineering, under one senior team.
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo-dark transition-colors hover:text-brand-teal-dark"
            >
              View all services
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Balanced 3×2 grid — zero orphan cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((s, i) => {
            const Icon = serviceIcons[i];
            const isTeal = i % 2 === 0;
            return (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link
                  href={`/services/${s.slug}`}
                  data-cursor="View"
                  className={`spot-card card-clean group flex h-full flex-col border-t-[3px] p-7 ${
                    isTeal ? "border-t-brand-teal" : "border-t-brand-indigo"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                        isTeal
                          ? "bg-brand-teal-soft text-brand-teal-dark"
                          : "bg-brand-indigo-soft text-brand-indigo-dark"
                      }`}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-400">
                      {s.index}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-ink transition-colors group-hover:text-brand-teal-dark">
                    {s.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {s.summary}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="font-medium text-slate-500">
                      Timeline: {s.timeline}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isTeal ? "text-brand-teal-dark" : "text-brand-indigo-dark"
                      }`}
                    >
                      Details
                      <ArrowRight
                        size={13}
                        className="transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Full-width 7th service retainer banner — crisp classic agency layout */}
        <Reveal delay={0.12}>
          <Link
            href={`/services/${supportService.slug}`}
            data-cursor="Explore"
            className="spot-card spot-card--dark group mt-6 flex flex-col justify-between gap-6 rounded-xl bg-ink p-7 text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-float md:flex-row md:items-center md:p-8"
          >
            <div className="flex items-start gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-teal/20 text-brand-teal-bright">
                <SupportIcon size={22} aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-xl font-bold text-white">
                    {supportService.name}
                  </h3>
                  <span className="rounded-md bg-brand-indigo/30 px-2 py-0.5 text-[11px] font-semibold text-violet-soft">
                    Monthly Retainer
                  </span>
                </div>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-300">
                  {supportService.summary}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors group-hover:bg-brand-teal-soft group-hover:text-brand-teal-deep">
              See SLA details
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
