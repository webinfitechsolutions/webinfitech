"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { nav } from "@/lib/content";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close automatically when viewport grows to desktop (prevents stuck scroll lock)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Lock page scroll while mobile drawer is open, always restore on close/unmount
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
          open
            ? "border-slate-200 bg-white"
            : scrolled
            ? "border-slate-200 bg-white/95 shadow-[0_2px_16px_-6px_rgba(15,23,42,0.08)] backdrop-blur-md"
            : "border-slate-100 bg-white"
        }`}
      >
        <nav
          className="container-x flex h-[74px] items-center justify-between gap-4"
          aria-label="Primary"
        >
          <Link
            href="/"
            onClick={closeMenu}
            className="shrink-0 transition-opacity hover:opacity-85"
            aria-label="Webinfitech Solutions home"
          >
            <Logo className="w-[140px] sm:w-[158px]" />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-7">
              {nav.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href !== "/#process" && pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`relative py-2 text-[14px] font-medium transition-colors ${
                        active
                          ? "text-brand-teal-dark"
                          : "text-slate-600 hover:text-ink"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left rounded-full bg-brand-rule transition-transform duration-200 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/contact"
              className="btn-primary shrink-0 px-5 py-2.5 text-[13.5px]"
            >
              Get a quote
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className="relative z-50 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink transition-colors hover:border-brand-teal hover:text-brand-teal-dark md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </nav>

        {/* Smooth overlay mobile menu (never shifts page layout or clips in landscape) */}
        {open && (
          <div
            id="mobile-menu"
            className="absolute left-0 right-0 top-full z-50 max-h-[calc(100dvh-74px)] overflow-y-auto border-b border-slate-200 bg-white shadow-float md:hidden"
          >
            <div className="container-x py-4 pb-6">
              <ul className="divide-y divide-slate-100">
                {nav.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : item.href !== "/#process" && pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className={`flex min-h-[48px] items-center justify-between py-3 text-[15px] font-semibold transition-colors ${
                          active
                            ? "text-brand-teal-dark"
                            : "text-ink hover:text-brand-teal-dark"
                        }`}
                      >
                        {item.label}
                        <ArrowRight
                          size={16}
                          className="text-slate-400"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5">
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="btn-primary min-h-[48px] w-full py-3.5 text-[15px]"
                >
                  Get a quote
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Full-viewport backdrop sits OUTSIDE <header> so backdrop-blur never traps fixed positioning */}
      {open && (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="fixed inset-0 top-[74px] z-40 bg-ink/40 backdrop-blur-[2px] md:hidden"
        />
      )}
    </>
  );
}
