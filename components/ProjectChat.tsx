"use client";

import Link from "next/link";
import { Bot, MessageCircle, Minus, Send, X } from "lucide-react";
import { useState } from "react";

const questions = [
  {
    question: "What can we help you build?",
    options: ["A website", "Custom software / SaaS", "A mobile app", "Something else"],
  },
  {
    question: "Where are you in the process?",
    options: ["I have an idea", "I need design and development", "I have an existing product", "I need ongoing support"],
  },
  {
    question: "When are you hoping to launch?",
    options: ["Within 1 month", "1–3 months", "3+ months", "I'm still exploring"],
  },
];

export default function ProjectChat() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  function choose(answer: string) {
    const nextAnswers = [...answers, answer];
    setAnswers(nextAnswers);
    setStep((current) => current + 1);
  }

  function restart() {
    setStep(0);
    setAnswers([]);
  }

  const complete = step === questions.length;

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      {open && (
        <section
          aria-label="Project assistant"
          className="mb-3 w-[min(360px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_24px_60px_-24px_rgba(11,15,30,0.35)]"
        >
          <header className="flex items-center justify-between bg-ink px-5 py-4 text-paper">
            <div className="flex items-center gap-2.5">
              <Bot size={19} className="text-teal-soft" />
              <div>
                <p className="text-sm font-medium">Project assistant</p>
                <p className="text-xs text-paper/55">A few quick questions</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-paper/70 transition-colors hover:bg-white/10 hover:text-paper"
              aria-label="Minimize project assistant"
            >
              <Minus size={19} />
            </button>
          </header>

          <div className="p-5">
            {!complete ? (
              <>
                <p className="font-display text-xl leading-snug text-ink">
                  {questions[step].question}
                </p>
                <p className="mt-2 text-xs text-slate-copy">Question {step + 1} of {questions.length}</p>
                <div className="mt-5 grid gap-2">
                  {questions[step].options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(option)}
                      className="rounded-xl border border-ink/10 px-4 py-3 text-left text-sm text-ink transition-colors hover:border-violet hover:bg-violet/5"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div>
                <p className="font-display text-xl text-ink">Thanks — that’s helpful.</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-copy">
                  We can help you turn this into a practical plan. Send us a few project details and we’ll reply within one working day.
                </p>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary mt-5 w-full"
                >
                  Continue to contact form
                  <Send size={15} />
                </Link>
                <button
                  type="button"
                  onClick={restart}
                  className="mt-3 w-full text-center text-xs text-slate-copy underline underline-offset-2 hover:text-ink"
                >
                  Start over
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="ml-auto flex h-14 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-violet-dark"
        aria-label={open ? "Close project assistant" : "Open project assistant"}
        aria-expanded={open}
      >
        {open ? <X size={19} /> : <MessageCircle size={19} />}
        <span>{open ? "Close" : "Ask about a project"}</span>
      </button>
    </div>
  );
}
