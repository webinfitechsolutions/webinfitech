import Reveal from "@/components/Reveal";
import { processSteps } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 border-y border-slate-200 bg-paper-dim py-20 md:py-24">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-kicker">How We Work</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              A straightforward 4-step delivery process.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              No confusing jargon or disappearing developers—you see working
              progress every single week.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Desktop horizontal connecting brand line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-7 hidden h-[3px] rounded-full bg-brand-rule opacity-35 lg:block"
          />

          {processSteps.map((p, i) => {
            const isTeal = i % 2 === 0;
            return (
              <Reveal key={p.step} delay={i * 0.05}>
                <div className="card-clean relative flex h-full flex-col p-6">
                  <div
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-lg font-display text-lg font-extrabold text-white shadow-sm ${
                      isTeal ? "bg-brand-teal" : "bg-brand-indigo"
                    }`}
                  >
                    {p.step}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {p.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
