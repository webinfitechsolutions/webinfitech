"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { projects, stats } from "@/lib/content";

const highlights = [
  "Senior-led engineering team",
  "Fixed scope quoted upfront",
  "Support after launch day",
];

const iconMap = [Globe, Layers, Code2, Smartphone];

export default function Hero() {
  const quickProjects = projects.slice(0, 4);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#F2F9F9] via-[#F7F6FC]/60 to-white">
      <div
        aria-hidden="true"
        className="bg-subtle-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]"
      />

      <div className="container-x relative pt-12 pb-14 md:pt-16 md:pb-20 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 columns */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-brand-teal/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-teal-dark shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-teal" aria-hidden="true" />
              Software Development Studio · Ahmedabad
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[56px]">
              We build reliable{" "}
              <span className="text-brand-gradient">
                websites, SaaS &amp; mobile apps
              </span>{" "}
              that grow with you.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Webinfitech Solutions helps startups and established businesses
              turn ideas into fast, maintainable production software—without
              agency bloat or mid-project handoffs.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/contact" className="btn-primary px-7 py-3.5 text-[15px]">
                Start your project
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/work" className="btn-secondary px-7 py-3.5 text-[15px]">
                View our work
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-slate-700">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-brand-teal"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right 5 columns — Clean live directory card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="spot-card overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card-hover">
              {/* Top logo color bar */}
              <div className="h-1.5 w-full bg-brand-rule" aria-hidden="true" />

              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <div>
                  <h2 className="font-display text-base font-bold text-ink">
                    Recent Live Launches
                  </h2>
                  <p className="text-xs text-slate-500">
                    Click any product to inspect live
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-teal-soft px-2.5 py-1 text-[11px] font-semibold text-brand-teal-dark">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
                  Online
                </span>
              </div>

              <ul className="divide-y divide-slate-100">
                {quickProjects.map((project, idx) => {
                  const Icon = iconMap[idx % iconMap.length];
                  const isTeal = idx % 2 === 0;
                  return (
                    <li key={project.slug}>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="Open"
                        className="group flex items-center gap-3.5 px-6 py-4 transition-colors hover:bg-slate-50"
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                            isTeal
                              ? "bg-brand-teal-soft text-brand-teal-dark"
                              : "bg-brand-indigo-soft text-brand-indigo-dark"
                          }`}
                        >
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-ink transition-colors group-hover:text-brand-teal-dark">
                            {project.title}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {project.sector} · {project.liveUrl.replace("https://", "").replace("/", "")}
                          </p>
                        </div>
                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-indigo"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-3.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                  <ShieldCheck size={14} className="text-brand-indigo" aria-hidden="true" />
                  Production-tested codebases
                </span>
                <Link
                  href="/work"
                  className="font-semibold text-brand-indigo-dark hover:text-brand-teal-dark"
                >
                  All 6 sites →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Crisp 4-column stats bar */}
        <div className="mt-12 grid grid-cols-2 divide-x divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card md:mt-16 md:grid-cols-4 md:divide-y-0">
          {stats.map((item, i) => (
            <div key={item.label} className="px-6 py-5 sm:px-7">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    i % 2 === 0 ? "bg-brand-teal" : "bg-brand-indigo"
                  }`}
                  aria-hidden="true"
                />
                <p className="font-display text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
                  {item.value}
                </p>
              </div>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-[13px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
