"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Monogram from "@/components/Monogram";
import { CV_URL, CV_FILENAME, EMAIL, mailto } from "@/data/site";

// Four links, in the order a hiring reader needs them. The number beside
// Work is the count of published projects (PUBLISHED_IDS in data/projects).
const LINKS: { href: string; label: string; count?: string }[] = [
  { href: "/work", label: "Work", count: "08" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // While the phone menu is open: Esc closes it and the page behind it
  // does not scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto grid h-16 max-w-[1400px] grid-cols-[1fr_auto] items-center px-5 font-mono text-[12px] uppercase tracking-[0.14em] sm:px-8 md:grid-cols-[1fr_auto_1fr]"
      >
        <Link href="/" className="flex items-center gap-3 text-ink" onClick={() => setOpen(false)}>
          <Monogram className="h-6 w-auto" />
          <span>Vaugn Almeida</span>
        </Link>

        <div className="hidden items-center gap-9 text-ink2 md:flex">
          {LINKS.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`transition-colors hover:text-ink ${active ? "text-ink" : ""}`}
              >
                {l.label}
                {l.count && <span className="text-accent"> ({l.count})</span>}
                {active && (
                  <span aria-hidden className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2.5">
          <a
            href={CV_URL}
            download={CV_FILENAME}
            className="hidden rounded-full bg-ink px-4 py-2.5 text-bg transition-colors hover:bg-accent md:inline-block"
          >
            Download CV
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink md:hidden"
          >
            <span aria-hidden className="text-lg leading-none">
              {open ? "×" : "≡"}
            </span>
          </button>
        </div>
      </nav>

      {/* Positioned against the header: its backdrop filter would trap a
          fixed panel inside the 64px bar. */}
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg md:hidden"
        >
          <div className="mx-auto flex max-w-[1240px] flex-col px-5 pb-8 pt-2">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              aria-current={pathname === "/" ? "page" : undefined}
              className="display border-b border-line py-4 text-5xl normal-case tracking-tight text-ink"
            >
              Home
            </Link>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                className="display border-b border-line py-4 text-5xl normal-case tracking-tight text-ink"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={CV_URL}
              download={CV_FILENAME}
              onClick={() => setOpen(false)}
              className="mt-6 rounded-full bg-ink px-5 py-3.5 text-center font-sans text-base font-medium normal-case tracking-normal text-bg"
            >
              Download CV
            </a>
            <a
              href={mailto("Hello from your portfolio")}
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full border border-ink/60 px-5 py-3.5 text-center font-sans text-base font-medium normal-case tracking-normal text-ink"
            >
              {EMAIL}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
