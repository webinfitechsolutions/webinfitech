import Reveal from "@/components/Reveal";
import CircuitDivider from "@/components/CircuitDivider";
import { processSteps } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 bg-paper-dim py-24">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">How we work</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight md:text-4xl">
            From idea to a product people actually use.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-4">
          {processSteps.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08}>
              <p className="font-display text-4xl text-violet/30">{p.step}</p>
              <h3 className="mt-4 font-display text-xl">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-copy">
                {p.description}
              </p>
            </Reveal>
          ))}
        </div>

        <CircuitDivider className="mt-16" />
      </div>
    </section>
  );
}
