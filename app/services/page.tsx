import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/sections/CTASection";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, custom software, SaaS, mobile apps, e-commerce, cloud/DevOps, and product design services from Webinfitech Solutions.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F2F9F9] to-white py-14 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="section-kicker">Our Services</span>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              One senior team, seven focused ways to ship.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Pick a single service or work with us end to end—from wireframes
              and architecture to production deployment and ongoing support.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-dim py-16 md:py-20">
        <div className="container-x space-y-4">
          {services.map((s, i) => {
            const isTeal = i % 2 === 0;
            return (
              <Reveal key={s.slug} delay={i * 0.03}>
                <Link
                  href={`/services/${s.slug}`}
                  data-cursor="View"
                  className={`card-clean group grid gap-5 border-l-4 p-7 sm:p-8 lg:grid-cols-[72px_1fr_200px_auto] lg:items-center ${
                    isTeal ? "border-l-brand-teal" : "border-l-brand-indigo"
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-lg font-mono text-sm font-bold ${
                      isTeal
                        ? "bg-brand-teal-soft text-brand-teal-dark"
                        : "bg-brand-indigo-soft text-brand-indigo-dark"
                    }`}
                  >
                    {s.index}
                  </span>

                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink transition-colors group-hover:text-brand-teal-dark">
                      {s.name}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                      {s.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {s.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:text-right">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                      Timeline
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-ink tabular-nums">
                      {s.timeline}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo-dark transition-colors group-hover:text-brand-teal-dark">
                    Details
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <div className="pt-20">
        <CTASection />
      </div>
    </>
  );
}
