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
      <section className="bg-ink py-20 text-paper">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
              One senior team, seven ways to help you ship.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-paper/70">
              Pick a single service or lean on us end to end — from the first
              wireframe to the pipeline that deploys it.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.04}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid gap-6 rounded-2xl border border-ink/10 bg-white p-8 transition-colors hover:border-violet/40 md:grid-cols-[80px_1fr_auto] md:items-center"
              >
                <span className="font-mono text-sm text-violet">{s.index}</span>
                <div>
                  <h2 className="font-display text-2xl">{s.name}</h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-copy">
                    {s.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-paper-dim px-2.5 py-1 font-mono text-[11px] text-slate-copy"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 justify-self-start text-sm font-medium text-ink md:justify-self-end">
                  Details
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
