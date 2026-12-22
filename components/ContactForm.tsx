"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  budget: "Not sure yet",
  message: "",
};

const budgetOptions = [
  "Not sure yet",
  "Under ₹1.5L",
  "₹1.5L – ₹5L",
  "₹5L – ₹15L",
  "₹15L+",
];

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => {
    const project = searchParams.get("project");
    const stage = searchParams.get("stage");
    const timeline = searchParams.get("timeline");

    if (!prefilled && (project || stage || timeline)) {
      const lines: string[] = [];
      if (project) lines.push(`Looking to build: ${project}`);
      if (stage) lines.push(`Current stage: ${stage}`);
      if (timeline) lines.push(`Target timeline: ${timeline}`);
      lines.push("\nAdditional details: ");

      setForm((prev) => ({
        ...prev,
        message: prev.message || lines.join("\n"),
      }));
      setPrefilled(true);
    }
  }, [searchParams, prefilled]);

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Enter your name";
    if (!form.email.trim()) {
      next.email = "Enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Tell us a little more about the project (10+ characters)";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
      setForm(initialState);
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-brand-teal/30 bg-brand-teal-soft p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-teal text-white">
          <CheckCircle2 size={24} />
        </div>
        <p className="mt-5 font-display text-2xl font-bold text-ink">
          Message received
        </p>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
          Thanks for reaching out—we&apos;ll read through your brief and reply
          within one working day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-secondary mt-7"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-ink">
            Full name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="field-input"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-semibold text-ink">
            Work email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="field-input"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="company" className="text-sm font-semibold text-ink">
          Company <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="company"
          type="text"
          placeholder="Startup, brand, or organisation"
          value={form.company}
          onChange={(e) => update("company", e.target.value)}
          className="field-input"
        />
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-ink">
          Estimated budget
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {budgetOptions.map((option) => {
            const selected = form.budget === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => update("budget", option)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all ${
                  selected
                    ? "border-transparent bg-brand-gradient text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-brand-teal hover:bg-brand-teal-soft hover:text-brand-teal-deep"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-ink">
          Project details
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us what you're building, your timeline, and any links worth seeing."
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="field-input resize-y"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          No obligation. We usually respond within 4 hours.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary w-full px-7 py-3.5 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send message
              <ArrowRight size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
