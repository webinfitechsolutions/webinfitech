import Reveal from "@/components/Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section className="container-x py-24">
      <Reveal>
        <p className="eyebrow">Client signal</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight md:text-4xl">
          Trusted by teams who needed it done right.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-7">
              <blockquote className="flex-1 font-display text-lg italic leading-relaxed text-ink/90">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-ink/10 pt-4">
                <p className="text-sm font-medium text-ink">{t.name}</p>
                <p className="text-xs text-slate-copy">{t.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
