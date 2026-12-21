"use client";

import Link from "next/link";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import Terminal from "@/components/Terminal";

const proofPoints = ["Senior-led delivery", "Weekly working demos", "Support after launch"];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute -left-32 -top-32 h-[580px] w-[580px] rounded-full bg-violet/25 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 top-40 h-[460px] w-[460px] rounded-full bg-teal/20 blur-[130px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,1240px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-paper/25 to-transparent" />
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(246,244,239,0.075)_1px,transparent_1px),linear-gradient(90deg,rgba(246,244,239,0.075)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />

      <div className="container-x relative grid gap-14 py-16 md:py-24 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.16em] text-paper/75 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-teal shadow-[0_0_14px_#00C2A8]" />
            Web / Software / Mobile
          </div>
          <h1 className="mt-7 max-w-3xl font-display text-5xl leading-[0.97] tracking-[-0.045em] sm:text-6xl md:text-7xl">
            Make your next
            <span className="block italic text-violet-soft">build the one</span>
            that lasts.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/70 sm:text-lg">
            Webinfitech Solutions designs and engineers websites, custom software, and
            mobile products for startups and teams who need something built
            right the first time, not rebuilt six months later.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn-primary bg-paper text-ink shadow-[0_14px_34px_-14px_rgba(0,194,168,0.65)] hover:bg-teal-soft">
              Start a project
              <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/25 px-6 py-3 text-sm font-medium text-paper transition-colors hover:border-teal hover:bg-paper/10"
            >
              Explore our work
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-3 text-xs text-paper/65 sm:gap-x-7">
            {proofPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check size={14} className="text-teal-soft" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-x-9 gap-y-5 border-t border-paper/15 pt-7 sm:gap-x-12">
            {[
              ["60+", "products shipped"],
              ["4.9/5", "average client rating"],
              ["< 4 hrs", "support response"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-2xl text-paper">{value}</p>
                <p className="mt-1 text-xs text-paper/50">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[540px] lg:ml-auto lg:mr-0"
        >
          <div className="absolute -inset-5 rounded-[2rem] border border-paper/10 bg-paper/[0.035] backdrop-blur-sm" />
          <div className="absolute -right-3 -top-4 hidden rounded-full border border-teal/30 bg-ink/90 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-teal-soft shadow-xl sm:flex sm:items-center sm:gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            Live delivery
          </div>
          <div className="relative p-3 sm:p-5">
            <Terminal />
          </div>
          <div className="relative mx-3 mb-3 flex items-center gap-3 rounded-2xl border border-paper/10 bg-ink/85 px-4 py-3.5 shadow-xl backdrop-blur-md sm:mx-5 sm:mb-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal-soft">
              <ShieldCheck size={18} />
            </span>
            <div>
              <p className="text-sm font-medium text-paper">Built to hand over cleanly</p>
              <p className="mt-0.5 text-xs text-paper/55">Documented systems. Clear ownership. Real support.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
