"use client";

import { useEffect, useState } from "react";

type Line = { prompt?: boolean; text: string; tone?: "default" | "teal" | "violet" | "muted" };

const LINES: Line[] = [
  { prompt: true, text: "webinfitech deploy --project orchard-retail" },
  { text: "Building production bundle...", tone: "muted" },
  { text: "✓ Type check passed", tone: "teal" },
  { text: "✓ 0 accessibility violations", tone: "teal" },
  { text: "✓ Lighthouse performance: 98", tone: "teal" },
  { prompt: true, text: "Deployed to orchard-retail.webinfitech.io" },
  { text: "Live in 41s", tone: "violet" },
];

export default function Terminal() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= LINES.length) return;
    const delay = LINES[visible].prompt ? 550 : 420;
    const t = setTimeout(() => setVisible((v) => v + 1), delay);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0E1224] shadow-2xl shadow-violet/10">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E24B4A]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#EF9F27]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#1D9E75]" />
        <span className="ml-3 font-mono text-[11px] text-white/40">webinfitech — zsh</span>
      </div>
      <div className="min-h-[220px] px-4 py-4 font-mono text-[12.5px] leading-relaxed">
        {LINES.slice(0, visible).map((line, i) => (
          <p
            key={i}
            className={
              line.tone === "teal"
                ? "text-teal-soft"
                : line.tone === "violet"
                ? "text-violet-soft"
                : line.tone === "muted"
                ? "text-white/40"
                : "text-white/85"
            }
          >
            {line.prompt && <span className="text-teal-soft">➜ </span>}
            {line.text}
          </p>
        ))}
        {visible < LINES.length && (
          <span className="inline-block h-3.5 w-1.5 animate-blink bg-white/60 align-middle" />
        )}
      </div>
    </div>
  );
}
