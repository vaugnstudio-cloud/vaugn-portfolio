"use client";

import { useEffect, useRef } from "react";

/* A statement that lights up word by word as it is scrolled through.
   Without JavaScript, or with reduced motion, every word is fully visible. */
export default function RevealText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("span[data-w]"));
    let raf = 0;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const startAt = vh * 0.9;
      const endAt = vh * 0.42;
      const p = clamp((startAt - r.top) / (startAt - endAt + r.height * 0.75));
      const lit = p * (words.length + 3);
      for (let i = 0; i < words.length; i++) {
        words[i].style.opacity = String(0.16 + 0.84 * clamp(lit - i));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w="" className="transition-opacity duration-200 ease-out">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
