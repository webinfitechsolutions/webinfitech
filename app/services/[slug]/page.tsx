import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/sections/CTASection";
import { services } from "@/lib/content";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F2F9F9] to-white py-14 md:py-20">
        <div className="container-x">
          <Reveal>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-brand-teal-dark"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to all services
            </Link>
            <div className="mt-6">
              <span className="section-kicker-indigo">
                Service {service.index} · {service.timeline}
              </span>
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              {service.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {service.summary}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-dim py-16 md:py-20">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-8">
              <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-card sm:p-10">
                <h2 className="font-display text-2xl font-bold text-ink">
                  Overview
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <h2 className="mt-10 font-display text-2xl font-bold text-ink">
                  What&apos;s included
                </h2>
                <ul className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 px-5 py-3.5 text-sm font-medium text-ink"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-brand-teal"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <h2 className="mt-10 font-display text-2xl font-bold text-ink">
                  Good fit for
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.goodFor.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-4">
              <aside className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card lg:sticky lg:top-28">
                <div className="h-1.5 w-full bg-brand-rule" aria-hidden="true" />
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                    Typical timeline
                  </p>
                  <p className="mt-1.5 font-display text-3xl font-extrabold text-ink tabular-nums">
                    {service.timeline}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                      Core technology
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {service.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-brand-indigo-soft px-2.5 py-1 text-xs font-semibold text-brand-indigo-dark"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/contact?project=${encodeURIComponent(service.name)}`}
                    className="btn-primary mt-8 w-full py-3.5"
                  >
                    Discuss your project
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </aside>
            </Reveal>
          </div>

          <div className="mt-16">
            <h2 className="font-display text-xl font-bold text-ink">
              Other services
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {otherServices.map((s, idx) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className={`card-clean border-t-[3px] p-6 ${
                    idx % 2 === 0 ? "border-t-brand-teal" : "border-t-brand-indigo"
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-slate-400">
                    {s.index}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{s.short}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="pt-20">
        <CTASection />
      </div>
    </>
  );
}
