"use client";

import { useEffect, useRef, useState } from "react";

type Ripple = { id: number; x: number; y: number };

export default function CustomCursor() {
  const auraRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduced.matches) return;

    setEnabled(true);

    let targetX = -400;
    let targetY = -400;
    let auraX = -400;
    let auraY = -400;
    let sparkX = -400;
    let sparkY = -400;
    let rafId = 0;

    const animate = () => {
      // Silky layered inertia: slow ambient aura + snappy tiny spark
      auraX += (targetX - auraX) * 0.08;
      auraY += (targetY - auraY) * 0.08;
      sparkX += (targetX - sparkX) * 0.28;
      sparkY += (targetY - sparkY) * 0.28;

      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%)`;
      }
      if (sparkRef.current) {
        sparkRef.current.style.transform = `translate3d(${sparkX}px, ${sparkY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const spotCard = target.closest(".spot-card") as HTMLElement | null;
      if (spotCard) {
        const rect = spotCard.getBoundingClientRect();
        spotCard.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        spotCard.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }

      const interactive = target.closest(
        "a, button, input, textarea, select, [role='button'], [role='tab']"
      );
      setHovering(Boolean(interactive));
    };

    const onClick = (e: MouseEvent) => {
      const id = ++nextId.current;
      const x = e.clientX;
      const y = e.clientY;
      setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };

    const onLeave = () => {
      setVisible(false);
      setHovering(false);
    };

    rafId = requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onClick);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onClick);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Soft ambient brand aurora glow gliding gently behind pointer */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9990] rounded-full will-change-transform"
        style={{
          width: hovering ? "300px" : "220px",
          height: hovering ? "300px" : "220px",
          opacity: visible ? (hovering ? 0.28 : 0.16) : 0,
          background:
            "radial-gradient(circle, rgba(37,164,161,0.55) 0%, rgba(121,103,212,0.4) 42%, transparent 72%)",
          filter: "blur(32px)",
          transition:
            "width 280ms cubic-bezier(0.22, 1, 0.36, 1), height 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease",
        }}
      />

      {/* Crisp subtle gradient trailing spark */}
      <div
        ref={sparkRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9995] rounded-full will-change-transform"
        style={{
          width: hovering ? "10px" : "6px",
          height: hovering ? "10px" : "6px",
          opacity: visible ? (hovering ? 0.9 : 0.65) : 0,
          background: "linear-gradient(135deg, #25A4A1 0%, #7967D4 100%)",
          boxShadow: hovering
            ? "0 0 16px rgba(37, 164, 161, 0.55)"
            : "0 0 8px rgba(121, 103, 212, 0.35)",
          transition: "width 180ms ease, height 180ms ease, opacity 180ms ease",
        }}
      />

      {/* Clean expanding Teal→Indigo ripple burst on click */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="cursor-ripple pointer-events-none fixed left-0 top-0 z-[9994] rounded-full"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
          }}
        />
      ))}
    </>
  );
}
