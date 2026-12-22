"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CircuitDivider({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const lineColor = tone === "dark" ? "bg-paper/15" : "bg-ink/10";
  const nodeLeft = tone === "dark" ? "bg-teal-soft" : "bg-teal";
  const nodeRight = tone === "dark" ? "bg-violet-soft" : "bg-violet";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`flex items-center gap-0 ${className}`}
    >
      <span
        className={`h-2 w-2 shrink-0 rounded-full transition-transform duration-500 ${nodeLeft} ${
          inView ? "scale-100" : "scale-0"
        }`}
      />
      <div className={`relative h-px flex-1 overflow-hidden ${lineColor}`}>
        <motion.span
          className="absolute inset-0 bg-brand-rule"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
        />
      </div>
      <span
        className={`h-2 w-2 shrink-0 rounded-full transition-transform delay-300 duration-500 ${nodeRight} ${
          inView ? "scale-100" : "scale-0"
        }`}
      />
    </div>
  );
}
