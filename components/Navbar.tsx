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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-200 ${
        scrolled
          ? "border-slate-200 bg-white/95 shadow-[0_2px_16px_-6px_rgba(15,23,42,0.08)] backdrop-blur-md"
          : "border-slate-100 bg-white"
      }`}
    >
      <nav
        className="container-x flex h-[74px] items-center justify-between gap-6"
        aria-label="Primary"
      >
        <Link
          href="/"
          className="shrink-0 transition-opacity hover:opacity-85"
          aria-label="Webinfitech Solutions home"
        >
          <Logo className="w-[144px] sm:w-[158px]" />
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
                      className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-brand-rule transition-transform duration-200 origin-left ${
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink transition-colors hover:border-brand-teal hover:text-brand-teal-dark md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container-x py-4">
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
                      className={`flex items-center justify-between py-3.5 text-[15px] font-semibold transition-colors ${
                        active ? "text-brand-teal-dark" : "text-ink hover:text-brand-teal-dark"
                      }`}
                    >
                      {item.label}
                      <ArrowRight size={15} className="text-slate-400" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pb-2">
              <Link href="/contact" className="btn-primary w-full py-3">
                Get a quote
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
