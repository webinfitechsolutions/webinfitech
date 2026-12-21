import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/content";

export default function ServicesPreview() {
  return (
    <section className="container-x py-24">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">What we build</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight md:text-4xl">
              Everything a growing product needs, under one senior team.
            </h2>
          </div>
          <Link
            href="/services"
            className="link-underline flex items-center gap-1.5 pb-1 text-sm font-medium text-ink"
          >
            View all services
            <ArrowRight size={15} />
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.05}>
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-7 transition-all hover:-translate-y-1 hover:border-violet/40 hover:shadow-[0_18px_40px_-20px_rgba(108,92,231,0.35)]"
            >
              <span className="font-mono text-xs text-violet">{s.index}</span>
              <h3 className="mt-4 font-display text-xl">{s.name}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-copy">
                {s.short}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                Learn more
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
