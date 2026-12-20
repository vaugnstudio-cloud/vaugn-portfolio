import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import MotionSection from "@/components/MotionSection";
import CTABand from "@/components/CTABand";
import Monogram from "@/components/Monogram";
import PosterRing, { type RingItem } from "@/components/PosterRing";
import PosterWall, { type WallItem } from "@/components/PosterWall";
import RevealText from "@/components/RevealText";
import WorkTile from "@/components/WorkTile";
import { featuredProjects } from "@/data/projects";
import { CV_URL, CV_FILENAME, HIRING_FACTS, JOB_TITLE, STATS } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/* The ring around the name: twelve posters from six clients. */
const RING: RingItem[] = [
  { src: "/images/junk-xmas/sleigh.jpg", alt: "JUNK" },
  { src: "/images/cnc-dec/hotcakes.jpg", alt: "Coffee N Chaos" },
  { src: "/images/victorias/new-year-2027.jpg", alt: "Victoria's Pizza" },
  { src: "/images/augellos-xmas/table-waiting.jpg", alt: "Augello's" },
  { src: "/images/junk-xmas/stamp.jpg", alt: "JUNK" },
  { src: "/images/cnc-dec/new-year.jpg", alt: "Coffee N Chaos" },
  { src: "/images/victorias/slice-tree.jpg", alt: "Victoria's Pizza" },
  { src: "/images/gcco-xmas/a1-poster.jpg", alt: "General Chicken Co." },
  { src: "/images/junk-xmas/food-tree.jpg", alt: "JUNK" },
  { src: "/images/augellos-xmas/festive-break.jpg", alt: "Augello's" },
  { src: "/images/junk-xmas/phone-plate.jpg", alt: "JUNK" },
  { src: "/images/victorias/bauble.jpg", alt: "Victoria's Pizza" },
];

const WALL: [WallItem[], WallItem[]] = [
  [
    { src: "/images/junk-xmas/polaroid-tree.jpg", client: "JUNK", piece: "Tree of photos", href: "/work/junk-christmas" },
    { src: "/images/cnc-dec/christmas.jpg", client: "Coffee N Chaos", piece: "Tree of light", href: "/work/coffee-n-chaos" },
    { src: "/images/victorias/closed-open.jpg", client: "Victoria's", piece: "Holiday hours", href: "/work/victorias-pizza" },
    { src: "/images/augellos-xmas/bring-everyone.jpg", client: "Augello's", piece: "Holiday poster", href: "/work/augellos-christmas" },
    { src: "/images/gcco-xmas/merry-christmas.jpg", client: "GCCo", piece: "Merry Christmas", href: "/work/gcco-christmas" },
    { src: "/images/recent/oliveto-wreath.jpg", client: "Cafe Oliveto", piece: "Pizza wreath", href: "/work/your-socialchef" },
    { src: "/images/junk-xmas/calendar.jpg", client: "JUNK", piece: "Opening days", href: "/work/junk-christmas" },
    { src: "/images/cnc-dec/chat.jpg", client: "Coffee N Chaos", piece: "Brunch chat", href: "/work/coffee-n-chaos" },
    { src: "/images/the-hill/lh-poster-1.jpg", client: "The Hill", piece: "Lunch campaign", href: "/work/the-hill" },
    { src: "/images/recent/kumars-navratri.jpg", client: "Kumar's", piece: "Navratri", href: "/work/your-socialchef" },
  ],
  [
    { src: "/images/junk-xmas/light-tree.jpg", client: "JUNK", piece: "Tree of light", href: "/work/junk-christmas" },
    { src: "/images/augellos-xmas/new-year.jpg", client: "Augello's", piece: "New Year", href: "/work/augellos-christmas" },
    { src: "/images/gcco-xmas/new-year.jpg", client: "GCCo", piece: "New Year", href: "/work/gcco-christmas" },
    { src: "/images/recent/oliveto-clock.jpg", client: "Cafe Oliveto", piece: "Pizza clock", href: "/work/your-socialchef" },
    { src: "/images/junk-xmas/sketch.jpg", client: "JUNK", piece: "Sketch to photo", href: "/work/junk-christmas" },
    { src: "/images/victorias/bauble.jpg", client: "Victoria's", piece: "Pizza bauble", href: "/work/victorias-pizza" },
    { src: "/images/recent/sincero-christmas.jpg", client: "Sincero", piece: "Christmas tables", href: "/work/your-socialchef" },
    { src: "/images/junk-xmas/paper-tree.jpg", client: "JUNK", piece: "Paper cut tree", href: "/work/junk-christmas" },
    { src: "/images/gcco-xmas/best-of-gcco.jpg", client: "GCCo", piece: "Best of GCCo", href: "/work/gcco-christmas" },
    { src: "/images/cnc/vertical-poster.jpg", client: "Coffee N Chaos", piece: "Free coffee week", href: "/work/your-socialchef" },
  ],
];

const FORMATS = ["Posters", "Stories", "Google ads", "Print", "Motion", "Web pages", "Pop ups", "Carousels"];

const pad = (n: number) => String(n).padStart(2, "0");

const SKILLS: { title: string; body: string; proof: string; href: string }[] = [
  {
    title: "Campaign and social",
    body: "Feed posts, stories and carousels, each idea built from the client's own food, type and colour.",
    proof: "JUNK: ten Christmas ideas",
    href: "/work/junk-christmas",
  },
  {
    title: "Print",
    body: "Posters and window decals delivered as CMYK files with bleed and crop marks, checked before they go to the printer.",
    proof: "General Chicken Co.: shopfront set",
    href: "/work/gcco-christmas",
  },
  {
    title: "Motion",
    body: "Animated stories and short reels made from the approved static designs.",
    proof: "Augello's: five animated stories",
    href: "/work/augellos-christmas",
  },
  {
    title: "Ads and web",
    body: "Google and LinkedIn graphics in every ratio, website pop ups, and page layouts in Figma or Framer.",
    proof: "MedSync: live website",
    href: "/work/medsync",
  },
];

const CHECKS = [
  ["Safe zones", "Type and logos stay clear of platform buttons in every format."],
  ["Real food", "The dish in the artwork matches the client's own shoot."],
  ["Motion", "No added steam or smoke on plated food. Checked frame by frame."],
  ["Copy and offer", "Prices, dates and venue match the brief word for word."],
  ["Brand", "The client's own type, colour and logo placement."],
  ["Delivery", "The file on the shared drive is the corrected file."],
] as const;

export default function HomePage() {
  return (
    <>
      {/* ═══ First screen: the name, inside a turning ring of the work ═══ */}
      <section className="relative overflow-clip">
        <div className="relative h-[67svh] min-h-[480px] max-h-[720px]">
          <PosterRing items={RING}>
            <h1 className="mega text-center text-[clamp(4.2rem,19vw,17.5rem)] text-ink sm:whitespace-nowrap sm:text-[clamp(4rem,12.6vw,15rem)]">
              Vaugn <br className="sm:hidden" />
              Almeida<span className="text-accent">.</span>
            </h1>
          </PosterRing>

        </div>

        <div className="relative z-10 px-5 pb-12 pt-6 text-center sm:px-8 sm:pb-14 sm:pt-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {JOB_TITLE}
              <span className="mx-2 text-dim">/</span>
              <span className="text-ink2">Remote from the Philippines</span>
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-lg leading-snug text-ink sm:text-xl">
              I design the campaigns restaurants post, print and run as ads.
              Posters, stories, Google graphics, print and motion, for the
              clients of an Australian marketing agency.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#work"
                className="rounded-full bg-ink px-6 py-3 font-medium text-bg transition-colors hover:bg-accent"
              >
                See the work
              </Link>
              <a
                href={CV_URL}
                download={CV_FILENAME}
                className="rounded-full border border-ink/60 px-6 py-3 font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
              >
                Download CV
              </a>
            </div>
        </div>
      </section>

      {/* ═══ The facts a hiring reader scans for ═══ */}
      <section className="border-y border-line">
        <dl className="mx-auto grid max-w-[1400px] gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {HIRING_FACTS.map((f) => (
            <div key={f.label} className="bg-bg px-5 py-6 sm:px-8">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{f.label}</dt>
              <dd className="mt-2 text-[15px] leading-snug text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ═══ Statement ═══ */}
      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
        <RevealText
          className="display text-[clamp(1.9rem,4.6vw,4.2rem)] leading-[1.04] text-ink"
          text="One brief in, every format out. I take a restaurant's own food, type and colour and turn them into an idea people stop for. Then I make it work as a post, a story, a Google graphic, a print file and a few seconds of motion."
        />
      </section>

      {/* ═══ Formats band ═══ */}
      <div className="marquee bg-cobalt py-4 text-white" style={{ "--marquee-time": "40s" } as React.CSSProperties}>
        {[false, true].map((hidden) => (
          <ul key={String(hidden)} className="marquee-track" aria-hidden={hidden || undefined}>
            {FORMATS.map((f) => (
              <li key={f} className="flex items-center whitespace-nowrap">
                <span className="display px-6 text-2xl sm:px-8 sm:text-4xl">{f}</span>
                <Monogram className="h-5 w-auto text-white sm:h-7" bar="#0d0d0c" />
              </li>
            ))}
          </ul>
        ))}
      </div>

      {/* ═══ Selected work ═══ */}
      <section id="work" className="scroll-mt-16">
        <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-20 sm:px-8 lg:pb-28 lg:pt-28">
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <h2 className="mega text-[clamp(3.4rem,11.5vw,11rem)] text-ink">
                Selected work<span className="text-accent">.</span>
              </h2>
              <p className="max-w-sm pb-2 text-ink2 lg:pb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  ({pad(featuredProjects.length)}) projects
                </span>
                <br />
                Each one has the brief, the decisions I made and exactly what
                I delivered.
              </p>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-14">
            {featuredProjects.map((p, i) => (
              <FadeIn key={p.id}>
                <WorkTile project={p} priority={i < 2} />
                <p className="mt-3 flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.1em] text-dim">
                  <span>
                    <span className="text-accent">{pad(i + 1)}</span>
                    <span className="mx-2">/</span>
                    {p.client}
                  </span>
                  <span className="flex-none">{p.year}</span>
                </p>
              </FadeIn>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              href="/work"
              className="rounded-full border border-ink/60 px-6 py-3 font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
            >
              All projects, with the briefs <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ The poster wall ═══ */}
      <section className="border-t border-line py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <FadeIn>
            <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
              <h2 className="display text-5xl text-ink sm:text-7xl lg:col-span-7">The wall.</h2>
              <p className="max-w-md text-ink2 lg:col-span-5">
                Twenty posters from late 2026, for nine clients.
                Hover to stop a row. Each one opens the project it belongs to.
              </p>
            </div>
          </FadeIn>
        </div>
        <div className="mt-12">
          <PosterWall rows={WALL} />
        </div>
      </section>

      {/* ═══ What I do, each with proof ═══ */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-28">
          <FadeIn>
            <h2 className="display text-5xl text-ink sm:text-7xl">What I do.</h2>
          </FadeIn>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((s, i) => (
              <li key={s.title}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-xl bg-raised p-6 transition-colors hover:bg-cobalt sm:p-7"
                >
                  <span className="font-mono text-xs text-accent group-hover:text-white">{pad(i + 1)}</span>
                  <h3 className="display mt-16 text-3xl text-ink">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ink2 group-hover:text-white/85">{s.body}</p>
                  <span className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
                    {s.proof} <span aria-hidden>↗</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══ Creative review: the senior part of the job ═══ */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-5">
              <p className="eyebrow text-accent">Creative review</p>
              <h2 className="display mt-4 text-5xl text-ink sm:text-6xl">
                Six checks before a client sees anything.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-ink2">
                Since my promotion in 2026 I review the design team&apos;s
                work as well as my own. I built a template for each format and
                one list of checks, so a review note is short and never a
                matter of taste.
              </p>
              <Link
                href="/work/your-socialchef"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-ink/60 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
              >
                See the templates and checks <span aria-hidden>→</span>
              </Link>
            </FadeIn>
            <FadeIn className="lg:col-span-7">
              <ol className="border-t border-line">
                {CHECKS.map(([title, body], i) => (
                  <li key={title} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-b border-line py-5 sm:grid-cols-[5rem_14rem_1fr]">
                    <span className="display text-4xl text-accent sm:text-5xl">{pad(i + 1)}</span>
                    <span className="display text-2xl text-ink">{title}</span>
                    <span className="col-start-2 mt-1 leading-relaxed text-ink2 sm:col-start-3 sm:mt-0">{body}</span>
                  </li>
                ))}
              </ol>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══ Motion ═══ */}
      <section id="motion" className="scroll-mt-16 border-t border-line bg-surface">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-28">
          <FadeIn>
            <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
              <h2 className="display text-5xl text-ink sm:text-7xl lg:col-span-7">Motion.</h2>
              <p className="max-w-md text-ink2 lg:col-span-5">
                Animated stories and reels for client venues. Tap one to play.
                They play without sound here, because the music is licensed
                for the client&apos;s own channels.
              </p>
            </div>
          </FadeIn>
          <div className="mt-12">
            <MotionSection />
          </div>
        </div>
      </section>

      {/* ═══ About, short ═══ */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-7">
              <p className="eyebrow text-accent">About</p>
              <h2 className="display mt-4 text-5xl text-ink sm:text-6xl">
                A senior designer who also checks the work.
              </h2>
              <div className="mt-6 flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-ink2">
                <p>
                  I joined Your SocialChef in February 2023 as a Brand and Web
                  Designer and was promoted to Senior Graphic Designer in
                  September 2026.
                </p>
                <p>
                  I work best where there are many brands, many formats and
                  short deadlines, and the work still has to be right the
                  first time.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="rounded-full border border-ink/60 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
                >
                  More about me
                </Link>
                <Link
                  href="/resume"
                  className="rounded-full border border-ink/60 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
                >
                  Read my resume
                </Link>
              </div>
            </FadeIn>
            <FadeIn className="lg:col-span-5">
              <dl className="grid grid-cols-2 gap-4">
                {STATS.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse justify-end rounded-xl bg-surface p-6">
                    <dt className="mt-2 text-sm leading-snug text-ink2">{s.label}</dt>
                    <dd className="display text-5xl text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
