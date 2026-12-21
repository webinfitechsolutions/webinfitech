import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function CTASection() {
  return (
    <section className="container-x py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-14 text-paper sm:px-10 md:px-16 md:py-20">
          <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(246,244,239,0.075)_1px,transparent_1px),linear-gradient(90deg,rgba(246,244,239,0.075)_1px,transparent_1px)] [background-size:42px_42px]" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet/30 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-12 h-72 w-72 rounded-full bg-teal/20 blur-[100px]" />
          <div className="relative grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <p className="eyebrow">A clearer path to launch</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.02] md:text-6xl">
                Bring the hard problem. We&apos;ll bring the plan.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/70 md:text-lg">
                Tell us what you&apos;re building and where it&apos;s getting stuck. You&apos;ll get a practical recommendation, a real timeline, and no vague promises.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-xs text-paper/65">
                <span className="rounded-full border border-paper/15 bg-paper/5 px-3 py-2">Scope before code</span>
                <span className="rounded-full border border-paper/15 bg-paper/5 px-3 py-2">Reply within one working day</span>
              </div>
            </div>
            <div className="rounded-2xl border border-paper/15 bg-paper/[0.07] p-6 backdrop-blur-sm md:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-soft">Start with a conversation</p>
              <p className="mt-4 font-display text-2xl leading-tight">No sales maze. Just the next useful step.</p>
              <Link href="/contact" className="btn-primary mt-7 w-full bg-paper text-ink hover:bg-teal-soft">
                Start a project
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
