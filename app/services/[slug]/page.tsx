import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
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
      <section className="bg-ink py-20 text-paper">
        <div className="container-x">
          <Reveal>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm text-paper/60 hover:text-paper"
            >
              <ArrowLeft size={14} />
              All services
            </Link>
            <p className="eyebrow mt-6">{service.index} · {service.timeline}</p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
              {service.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-paper/70">{service.summary}</p>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="font-display text-2xl">Overview</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-copy">
              {service.description}
            </p>

            <h2 className="mt-12 font-display text-2xl">What's included</h2>
            <ul className="mt-5 space-y-3.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink/85">
                  <Check size={16} className="mt-0.5 shrink-0 text-teal" />
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-2xl">Good for</h2>
            <ul className="mt-5 space-y-2">
              {service.goodFor.map((item) => (
                <li key={item} className="text-sm text-slate-copy">
                  — {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-ink/10 bg-paper-dim p-7">
              <p className="eyebrow">Typical timeline</p>
              <p className="mt-2 font-display text-2xl">{service.timeline}</p>

              <p className="eyebrow mt-8">Tech we reach for</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white px-2.5 py-1 font-mono text-[11px] text-slate-copy"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link href="/contact" className="btn-primary mt-8 w-full">
                Discuss your project
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 border-t border-ink/10 pt-12">
          <p className="eyebrow">Other services</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-2xl border border-ink/10 bg-white p-6 transition-colors hover:border-violet/40"
              >
                <span className="font-mono text-xs text-violet">{s.index}</span>
                <h3 className="mt-3 font-display text-lg">{s.name}</h3>
                <p className="mt-2 text-sm text-slate-copy">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
