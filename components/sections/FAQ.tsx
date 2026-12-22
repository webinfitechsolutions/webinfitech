"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import { faqs, site } from "@/lib/content";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="section-kicker-indigo">FAQ</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Clear answers about pricing, timelines, ownership, and who
              actually writes your code.
            </p>
            <div className="mt-7 rounded-xl border border-slate-200 bg-brand-soft p-5">
              <p className="text-sm font-bold text-ink">
                Have a different question?
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Email us at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-brand-teal-dark hover:underline"
                >
                  {site.email}
                </a>{" "}
                and a senior engineer will reply.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo-dark hover:text-brand-teal-dark"
              >
                Go to contact page
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="space-y-3 lg:col-span-7">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen
                    ? "border-brand-teal/50 bg-brand-teal-soft/40 border-l-4 border-l-brand-teal"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-bold text-ink sm:text-[17px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-brand-teal-dark"
                        : "text-slate-400"
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
