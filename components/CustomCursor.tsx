"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressing, setPressing] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduced.matches) return;

    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const animate = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Update spotlight coordinates on nearest .spot-card
      const spotCard = target.closest(".spot-card") as HTMLElement | null;
      if (spotCard) {
        const rect = spotCard.getBoundingClientRect();
        spotCard.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        spotCard.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }

      const labeled = target.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target.closest("a, button, input, textarea, select, [role='button'], [role='tab']");

      if (labeled) {
        setLabel(labeled.getAttribute("data-cursor"));
        setHovering(true);
      } else if (interactive) {
        setLabel(null);
        setHovering(true);
      } else {
        setLabel(null);
        setHovering(false);
      }
    };

    const onDown = () => setPressing(true);
    const onUp = () => setPressing(false);
    const onLeave = () => {
      setVisible(false);
      setHovering(false);
      setLabel(null);
    };

    rafId = requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  const ringSize = label ? 64 : hovering ? 46 : 30;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="custom-cursor-ring flex items-center justify-center rounded-full"
        style={{
          width: `${pressing ? ringSize * 0.85 : ringSize}px`,
          height: `${pressing ? ringSize * 0.85 : ringSize}px`,
          opacity: visible ? 1 : 0,
          border: label
            ? "1.5px solid rgba(37, 164, 161, 0.85)"
            : hovering
            ? "1.5px solid rgba(121, 103, 212, 0.7)"
            : "1.5px solid rgba(37, 164, 161, 0.55)",
          background: label
            ? "linear-gradient(135deg, rgba(23,141,138,0.92), rgba(99,81,199,0.92))"
            : hovering
            ? "rgba(37, 164, 161, 0.10)"
            : "rgba(121, 103, 212, 0.03)",
          backdropFilter: label ? "blur(4px)" : undefined,
          transition:
            "width 200ms cubic-bezier(0.22, 1, 0.36, 1), height 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease, background 200ms ease, border-color 200ms ease",
        }}
      >
        {label && (
          <span className="select-none text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
            {label}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className="custom-cursor-dot rounded-full"
        style={{
          width: `${pressing ? 4 : 6}px`,
          height: `${pressing ? 4 : 6}px`,
          opacity: visible && !label ? 1 : 0,
          background: "linear-gradient(135deg, #25A4A1 0%, #7967D4 100%)",
          transition: "width 140ms ease, height 140ms ease, opacity 160ms ease",
        }}
      />
    </>
  );
}
