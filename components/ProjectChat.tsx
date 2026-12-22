"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle, RotateCcw, X } from "lucide-react";
import { useState } from "react";

const questions = [
  {
    question: "What are you looking to build?",
    options: [
      "A business website",
      "Custom software / SaaS",
      "A mobile app (iOS & Android)",
      "E-commerce storefront",
    ],
  },
  {
    question: "Where are you right now?",
    options: [
      "Starting from an idea",
      "Need design + development",
      "Improving an existing product",
      "Looking for ongoing support",
    ],
  },
  {
    question: "Target launch window?",
    options: [
      "Within 4 weeks",
      "1–3 months",
      "3+ months",
      "Just exploring scope",
    ],
  },
];

export default function ProjectChat() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  function choose(answer: string) {
    setAnswers((prev) => [...prev, answer]);
    setStep((current) => current + 1);
  }

  function restart() {
    setStep(0);
    setAnswers([]);
  }

  const complete = step === questions.length;
  const query = new URLSearchParams();
  if (answers[0]) query.set("project", answers[0]);
  if (answers[1]) query.set("stage", answers[1]);
  if (answers[2]) query.set("timeline", answers[2]);
  const contactHref = complete ? `/contact?${query.toString()}` : "/contact";

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Project brief helper"
            className="mb-3 w-[min(350px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-float"
          >
            <header className="flex items-center justify-between bg-brand-gradient px-5 py-4 text-white">
              <div>
                <p className="font-display text-sm font-bold">Quick project brief</p>
                <p className="text-xs text-white/80">
                  {complete ? "Ready to send" : `Step ${step + 1} of ${questions.length}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25"
                aria-label="Close project brief helper"
              >
                <X size={16} />
              </button>
            </header>

            <div className="h-1 w-full bg-slate-100">
              <div
                className="h-full bg-brand-rule transition-all duration-300"
                style={{ width: `${(step / questions.length) * 100}%` }}
              />
            </div>

            <div className="p-5">
              {!complete ? (
                <>
                  <p className="font-display text-lg font-bold text-ink">
                    {questions[step].question}
                  </p>
                  <div className="mt-4 grid gap-2">
                    {questions[step].options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => choose(option)}
                        className="group flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-sm font-medium text-ink transition-all hover:border-brand-teal hover:bg-brand-teal-soft hover:text-brand-teal-deep"
                      >
                        <span>{option}</span>
                        <ArrowRight
                          size={14}
                          className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-teal-dark"
                        />
                      </button>
                    ))}
                  </div>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setStep((s) => s - 1);
                        setAnswers((a) => a.slice(0, -1));
                      }}
                      className="mt-4 text-xs font-semibold text-slate-500 hover:text-ink"
                    >
                      ← Back
                    </button>
                  )}
                </>
              ) : (
                <div>
                  <p className="font-display text-lg font-bold text-ink">
                    Your brief is ready
                  </p>
                  <dl className="mt-3 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="font-medium text-slate-500">Build</dt>
                      <dd className="text-right font-semibold text-ink">{answers[0]}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-medium text-slate-500">Stage</dt>
                      <dd className="text-right font-semibold text-ink">{answers[1]}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-medium text-slate-500">Timeline</dt>
                      <dd className="text-right font-semibold text-ink">{answers[2]}</dd>
                    </div>
                  </dl>
                  <Link
                    href={contactHref}
                    onClick={() => setOpen(false)}
                    className="btn-primary mt-5 w-full"
                  >
                    Continue to contact form
                    <ArrowRight size={15} />
                  </Link>
                  <button
                    type="button"
                    onClick={restart}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-xs font-medium text-slate-500 hover:text-ink"
                  >
                    <RotateCcw size={12} />
                    Start over
                  </button>
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="ml-auto flex h-12 items-center gap-2 rounded-full bg-brand-gradient px-5 text-sm font-semibold text-white shadow-float transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
        aria-label={open ? "Close project brief helper" : "Open project brief helper"}
        aria-expanded={open}
      >
        {open ? <X size={17} /> : <MessageCircle size={17} />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask about a project"}</span>
      </button>
    </div>
  );
}
