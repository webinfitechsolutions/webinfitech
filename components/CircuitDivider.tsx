"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CircuitDivider({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <svg
      ref={ref}
      viewBox="0 0 1200 60"
      className={`h-10 w-full ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="divider-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6C5CE7" />
          <stop offset="1" stopColor="#00C2A8" />
        </linearGradient>
      </defs>
      <motion.path
        d="M0 30 L360 30 L400 10 L440 50 L480 30 L1200 30"
        fill="none"
        stroke="url(#divider-grad)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />
      <circle cx="400" cy="10" r="3" fill="#6C5CE7" />
      <circle cx="440" cy="50" r="3" fill="#00C2A8" />
    </svg>
  );
}
