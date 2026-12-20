import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import Portrait from "@/components/Portrait";
import CTABand from "@/components/CTABand";
import {
  CV_URL,
  CV_FILENAME,
  LINKEDIN_URL,
  HIRING_FACTS,
  PORTRAIT_SRC,
} from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vaugn Almeida is a Senior Graphic Designer at Your SocialChef, an Australian marketing agency. Campaign, social and marketing design, remote from the Philippines.",
  alternates: { canonical: "/about" },
};

const HOW = [
  {
    title: "I read the brief against the brand first",
    body: "Before I open a file I check the brief against the client's brand file and the work already approved. If they disagree, I write the question down and settle it before designing.",
  },
  {
    title: "One composition, every format",
    body: "I design the first layout so its key content sits in a shared safe area. Square, vertical and Google sizes then come from the same file without cutting the dish or the headline.",
  },
  {
    title: "Files the next person can open",
    body: "Layered files with live text, named layers and print ready exports. A date or a price change should take minutes, for me or for anyone else on the team.",
  },
  {
    title: "Checked before it leaves",
    body: "Every piece goes through the same six checks, mine included. Copy and offer details are read against the brief word for word.",
  },
] as const;

const EXPERIENCE = [
  {
    period: "Sep 2026 to now",
    title: "Senior Graphic Designer",
    org: "Your SocialChef, Australia (remote)",
    body: "Campaign sets for client brands, plus creative review of the design team's work before it reaches clients. I built the team's safe zone templates and the six point check.",
  },
  {
    period: "Feb 2023 to Sep 2026",
    title: "Brand and Web Designer",
    org: "Your SocialChef, Australia (remote)",
    body: "Social graphics, ad creative, menus, print files and web page designs across 20+ client accounts over the period. Mostly restaurants and hospitality venues, plus healthcare and retail clients.",
  },
  {
    period: "Feb 2021 to Dec 2022",
    title: "Brand Designer",
    org: "Lucia's Kitchen and Pomodoro Pizza, Greater Manila Area",
    body: "Created the visual identities for two food brands and applied them across menus, packaging, signage and social media.",
  },
] as const;

const ALSO = [
  "Freelance: the MedSync clinic website in 2025. Design, copy and Framer build.",
  "Creative Designer, part time, ACEF Enterprises, a US healthcare billing company, 2024 to 2025. Brochures, banners and social graphics.",
  "Revenue Cycle Management Specialist, ChrisNGrace Inc., US healthcare billing, 2023 to 2025. This is where my healthcare knowledge comes from.",
] as const;

const TOOLS = [
  ["Design", "Photoshop, Illustrator, InDesign, Figma, Canva"],
  ["Motion and video", "After Effects, Premiere Pro, CapCut"],
  ["Web", "Figma for page design, Framer for builds, Webflow, HTML and CSS"],
  ["Print", "Print ready PDF, CMYK, bleed and crop marks"],
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-[1240px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <p className="eyebrow">About</p>
        <h1 className="display mt-3 max-w-4xl text-5xl text-ink sm:text-6xl">
          I design for many brands at once, and I check the work before it
          ships.
        </h1>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-ink2 lg:col-span-7">
            <p>
              I am Vaugn Jasper Almeida, a Senior Graphic Designer based in
              the Greater Manila Area, Philippines. I have worked remotely for
              an Australian agency since 2023.
            </p>
            <p>
              At Your SocialChef I design for restaurants, cafes and
              hospitality venues, and for a few healthcare and retail clients.
              One brief usually needs many pieces: feed posts, stories, Google
              and paid social ad graphics, posters, menus, an email graphic and
              sometimes an animated story or a web page. I design the set so
              every piece looks like it came from that client&apos;s own
              designer.
            </p>
            <p>
              In September 2026 I was promoted to Senior Graphic Designer.
              Since then I also review the design team&apos;s work before it
              reaches clients. I check copy and offer details against the
              brief, layout, readability, cropping, safe zones and brand
              consistency, and I write correction notes or make the fixes
              myself.
            </p>
            <p>
              Outside the agency I designed, wrote and built a website for
              MedSync, a psychiatry clinic in California. I also spent over
              two years in US healthcare billing, so I know how clinics and
              billing teams talk.
            </p>
            <p>
              I use AI tools for some production steps, such as extending a
              photo to fit a new ratio, retouching and some motion. Every
              result is checked against the client&apos;s real photos and
              finished by hand. The design decisions are mine.
            </p>
            <div className="mt-2 flex flex-wrap gap-3 text-base">
              <a
                href={CV_URL}
                download={CV_FILENAME}
                className="rounded-full bg-ink px-6 py-3 font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
              >
                Download CV
              </a>
              <Link
                href="/resume"
                className="rounded-full border border-ink/70 px-6 py-3 font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
              >
                Read my resume
              </Link>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-ink/70 px-6 py-3 font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5">
            {PORTRAIT_SRC && <Portrait className="mb-6 max-w-sm" />}
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {HIRING_FACTS.map((f) => (
                <div key={f.label} className="bg-surface px-6 py-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">{f.label}</dt>
                  <dd className="mt-1.5 leading-snug text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        {/* How I work */}
        <div className="mt-20 border-t border-ink/80 pt-8">
          <FadeIn>
            <h2 className="display text-4xl text-ink sm:text-5xl">How I work</h2>
          </FadeIn>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {HOW.map((h, i) => (
              <li key={h.title} className="bg-surface p-6 sm:p-8">
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-ink2">{h.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Experience */}
        <div className="mt-20 border-t border-ink/80 pt-8">
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-4xl text-ink sm:text-5xl">Experience</h2>
              <Link href="/resume" className="text-sm text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                Full resume →
              </Link>
            </div>
          </FadeIn>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {EXPERIENCE.map((e) => (
              <div key={e.title} className="grid gap-3 bg-surface p-6 sm:grid-cols-[190px_1fr] sm:p-8">
                <p className="font-mono text-xs uppercase tracking-wider text-dim">{e.period}</p>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{e.title}</h3>
                  <p className="mt-1 text-ink">{e.org}</p>
                  <p className="mt-3 max-w-[62ch] leading-relaxed text-ink2">{e.body}</p>
                </div>
              </div>
            ))}
          </div>
          <ul className="mt-6 grid max-w-3xl gap-2 text-[15px] leading-relaxed text-ink2">
            {ALSO.map((a) => (
              <li key={a} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.62em] h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        {/* Tools and training */}
        <div className="mt-20 border-t border-ink/80 pt-8">
          <FadeIn>
            <h2 className="display text-4xl text-ink sm:text-5xl">Tools and training</h2>
          </FadeIn>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {TOOLS.map(([k, v]) => (
              <div key={k} className="bg-surface p-6">
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2 leading-relaxed text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-ink2">
            Bachelor of Science in Industrial Engineering, Polytechnic
            University of the Philippines, 2020. Social Media Certification
            from HubSpot Academy. Courses completed: Google UX Design, a
            graphic design masterclass on Udemy, HTML, CSS and JavaScript on
            Coursera, and AI Fundamentals on DataCamp.
          </p>
        </div>
      </section>

      <CTABand />
    </>
  );
}
