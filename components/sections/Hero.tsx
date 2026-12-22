"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { projects, stats } from "@/lib/content";

const highlights = [
  "Senior-led engineering",
  "Fixed upfront quote",
  "Post-launch support",
];

const iconList = [Eye, Wallet, Layers, Sparkles];

export default function Hero() {
  const featured = projects[0]; // Lumiere Eye
  const others = projects.slice(1, 4);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#EFF8F8] via-[#F7F6FC]/70 to-white">
      <div
        aria-hidden="true"
        className="bg-subtle-dots pointer-events-none absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]"
      />

      <div className="container-x relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 columns */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-teal/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-teal-dark shadow-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-brand-teal" aria-hidden="true" />
              <span className="truncate">Trusted Software Partner · Ahmedabad</span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2rem,5.2vw,3.55rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:mt-6">
              We build{" "}
              <span className="text-brand-gradient">
                fast, reliable software
              </span>{" "}
              your customers love using.
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
              Webinfitech Solutions designs and develops modern websites, SaaS
              platforms, e-commerce stores, and mobile apps—delivered directly by
              senior engineers with honest timelines and clear pricing.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/contact"
                className="btn-primary min-h-[48px] w-full px-7 py-3.5 text-[15px] sm:w-auto"
              >
                Get a free consultation
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="btn-secondary min-h-[48px] w-full px-7 py-3.5 text-[15px] sm:w-auto"
              >
                Explore live work
              </Link>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-medium text-slate-700 sm:mt-8 sm:gap-x-6 sm:text-sm">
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

          {/* Right 5 columns — Featured Lumiere Eye spotlight + quick launches */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="spot-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card-hover">
              {/* Featured Top Card — Lumiere Eye */}
              <a
                href={featured.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative block overflow-hidden p-5 text-white sm:p-6"
                style={{
                  background:
                    "linear-gradient(135deg, #0D5663 0%, #25A4A1 55%, #6351C7 100%)",
                }}
              >
                <Eye
                  aria-hidden="true"
                  size={112}
                  strokeWidth={1.1}
                  className="pointer-events-none absolute -bottom-6 -right-3 text-white/15 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    Featured Launch
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/90 group-hover:text-white">
                    Open live
                    <ExternalLink size={13} aria-hidden="true" />
                  </span>
                </div>
                <div className="relative mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/80">
                    {featured.sector}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-[26px]">
                    {featured.title}
                  </h2>
                  <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/90 sm:text-[13px]">
                    {featured.summary}
                  </p>
                </div>
              </a>

              {/* Next 3 quick live links */}
              <ul className="divide-y divide-slate-100">
                {others.map((project, idx) => {
                  const Icon = iconList[(idx + 1) % iconList.length];
                  const isTeal = idx % 2 === 1;
                  return (
                    <li key={project.slug}>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50 sm:px-6"
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            isTeal
                              ? "bg-brand-teal-soft text-brand-teal-dark"
                              : "bg-brand-indigo-soft text-brand-indigo-dark"
                          }`}
                        >
                          <Icon size={17} aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-ink transition-colors group-hover:text-brand-teal-dark">
                            {project.title}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {project.sector}
                          </p>
                        </div>
                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-indigo"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3 text-xs sm:px-6">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                  <ShieldCheck size={14} className="shrink-0 text-brand-indigo" aria-hidden="true" />
                  100% live &amp; verified builds
                </span>
                <Link
                  href="/work"
                  className="font-semibold text-brand-indigo-dark hover:text-brand-teal-dark"
                >
                  View all 6 →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Crisp responsive 4-column KPI bar */}
        <div className="mt-10 grid grid-cols-2 divide-x divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card sm:mt-14 md:grid-cols-4 md:divide-y-0">
          {stats.map((item, i) => (
            <div key={item.label} className="px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    i % 2 === 0 ? "bg-brand-teal" : "bg-brand-indigo"
                  }`}
                  aria-hidden="true"
                />
                <p className="font-display text-xl font-extrabold text-ink tabular-nums sm:text-3xl">
                  {item.value}
                </p>
              </div>
              <p className="mt-1 text-[11px] font-medium leading-snug text-slate-500 sm:text-[13px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
