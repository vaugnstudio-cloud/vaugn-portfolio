"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export interface RingItem {
  src: string;
  alt: string;
}

/* A slow ring of client posters turning around the name. The ring and the
   name share one 3D scene (see .ring-* in globals.css), so posters pass in
   front of the letters and behind them. Decorative: the same work is linked
   in the grid below, so the ring is hidden from screen readers. */
export default function PosterRing({
  items,
  children,
}: {
  items: RingItem[];
  children: React.ReactNode;
}) {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const cards = Array.from(ring.querySelectorAll<HTMLElement>(".ring-card"));
    const n = cards.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 14;
    let raf = 0;
    let last = performance.now();
    let running = false;

    const paint = () => {
      ring.style.setProperty("--spin", `${angle.toFixed(2)}deg`);
      for (let i = 0; i < n; i++) {
        const a = (((i * 360) / n + angle) * Math.PI) / 180;
        // 1 at the front of the ring, 0 at the back: the back half sits in shade.
        const front = (Math.cos(a) + 1) / 2;
        cards[i].style.filter = `brightness(${(0.34 + 0.66 * front).toFixed(3)})`;
        cards[i].toggleAttribute("data-back", front < 0.5);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      angle = (angle + dt * 0.0055) % 360; // about one turn a minute
      paint();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    paint();
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? start() : stop())),
      { threshold: 0.05 },
    );
    io.observe(ring.parentElement ?? ring);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <div className="ring-stage absolute inset-0">
      <div className="ring-scene absolute inset-0">
        <div ref={ringRef} className="ring" aria-hidden>
          {items.map((it, i) => (
            <div
              key={it.src}
              className="ring-card"
              style={{ "--a": `${(i * 360) / items.length}deg` } as React.CSSProperties}
            >
              <Image
                src={it.src}
                alt=""
                fill
                priority={i < 3}
                loading={i < 3 ? undefined : "eager"}
                sizes="(max-width: 640px) 27vw, 205px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="ring-name pointer-events-none absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      </div>
    </div>
  );
}
