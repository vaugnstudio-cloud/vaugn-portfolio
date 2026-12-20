// The VA monogram from the business card (December 2026). Same geometry:
// a thick V stroke, a thin shared stroke, a thick A leg and a short bar.
const k = 30;
const T = 21;
const t = 6.5;
const ov = 2.5;
const Yb = 100 + ov;
const Ya = -ov;
const L1 = (y: number) => (k * y) / 100;
const L2 = (y: number) => T + (k * y) / 100;
const Vbx = L1(Yb);
const L4 = (y: number) => Vbx + (k * (Yb - y)) / 100;
const L3 = (y: number) => L4(y) - t;
const Apx = L3(Ya);
const L6 = (y: number) => Apx + (k * (y - Ya)) / 100;
const L5 = (y: number) => L6(y) - T;

function meet(f: (y: number) => number, g: (y: number) => number) {
  let lo = -10;
  let hi = 110;
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2;
    if ((f(lo) - g(lo)) * (f(m) - g(m)) <= 0) hi = m;
    else lo = m;
  }
  return lo;
}

const yC1 = meet(L2, L3);
const yC2 = meet(L4, L5);
const BODY: [number, number][] = [
  [0, 0],
  [T, 0],
  [L2(yC1), yC1],
  [Apx, Ya],
  [L6(100), 100],
  [L5(100), 100],
  [L4(yC2), yC2],
  [Vbx, Yb],
];
const b0 = 65.5;
const b1 = 65.5 + t * 1.3;
const BAR: [number, number][] = [
  [L4(b0) - 0.3, b0],
  [L5(b0) + 0.3, b0],
  [L5(b1) + 0.3, b1],
  [L4(b1) - 0.3, b1],
];
const pts = (a: [number, number][]) => a.map((p) => p.map((v) => v.toFixed(2)).join(",")).join(" ");

export const MONO_W = L6(100);
export const MONO_H = Yb - Ya;
export const MONO_BODY = pts(BODY);
export const MONO_BAR = pts(BAR);
const VIEWBOX = `0 ${Ya} ${MONO_W.toFixed(2)} ${MONO_H.toFixed(2)}`;

export default function Monogram({
  className = "",
  bar = "var(--color-cobalt)",
  outline = false,
}: {
  className?: string;
  bar?: string;
  outline?: boolean;
}) {
  return (
    <svg viewBox={VIEWBOX} className={className} aria-hidden focusable="false">
      {outline ? (
        <>
          <polygon points={MONO_BODY} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="miter" />
          <polygon points={MONO_BAR} fill="none" stroke="currentColor" strokeWidth="1.4" />
        </>
      ) : (
        <>
          <polygon points={MONO_BODY} fill="currentColor" />
          <polygon points={MONO_BAR} fill={bar} />
        </>
      )}
    </svg>
  );
}

/** Tone on tone pattern of outlined monograms, as on the card's dark face. */
export function MonogramPattern({ className = "" }: { className?: string }) {
  const cw = 120;
  const ch = 150;
  const mh = 78;
  const mw = (mh * MONO_W) / MONO_H;
  const s = mh / MONO_H;
  return (
    <svg className={className} aria-hidden focusable="false" width="100%" height="100%">
      <defs>
        <pattern id="va-pattern" width={cw} height={ch} patternUnits="userSpaceOnUse">
          <g
            transform={`translate(${(cw - mw) / 2} ${(ch - mh) / 2 - Ya * s}) scale(${s})`}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.3 / s}
          >
            <polygon points={MONO_BODY} strokeLinejoin="miter" />
            <polygon points={MONO_BAR} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#va-pattern)" />
    </svg>
  );
}
