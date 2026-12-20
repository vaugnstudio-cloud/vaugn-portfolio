import type { Metadata } from "next";
import Link from "next/link";
import cv from "@/data/cv.json";
import { CV_URL, CV_FILENAME, EMAIL, mailto, LINKEDIN_URL, LINKEDIN_LABEL } from "@/data/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Vaugn Jasper Almeida, Senior Graphic Designer. Work experience, projects, skills and education, with a PDF download.",
  alternates: { canonical: "/resume" },
};

// The same facts as the PDF: both read data/cv.json.
const v = cv.VERSIONS.cv;

type Entry = { role: string; org: string; dates: string; note?: string; bullets: string[] };

function Job({ e }: { e: Entry }) {
  return (
    <div className="grid gap-2 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[190px_1fr] sm:gap-6">
      <p className="font-mono text-xs uppercase tracking-wider text-dim sm:pt-1.5">{e.dates}</p>
      <div>
        <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{e.role}</h3>
        <p className="mt-1 text-ink">{e.org}</p>
        {e.note && <p className="mt-1 text-[15px] text-dim">{e.note}</p>}
        <ul className="mt-4 grid max-w-[68ch] gap-2.5">
          {e.bullets.map((b) => (
            <li key={b} className="flex gap-3 leading-relaxed text-ink2">
              <span aria-hidden className="mt-[0.68em] h-1.5 w-1.5 flex-none rounded-full bg-accent" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14 border-t border-ink/80 pt-6">
      <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <article className="mx-auto max-w-[980px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
      <p className="eyebrow">Resume</p>
      <h1 className="display mt-3 text-5xl text-ink sm:text-6xl">{cv.NAME}</h1>
      <p className="mt-3 text-xl font-medium text-accent">{v.headline.replace(" | ", ". ")}</p>
      <p className="mt-3 text-ink2">
        {cv.CONTACT.place} · Remote ·{" "}
        <a href={mailto()} className="underline decoration-line underline-offset-4 hover:text-ink">
          {EMAIL}
        </a>{" "}
        ·{" "}
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-line underline-offset-4 hover:text-ink"
        >
          {LINKEDIN_LABEL}
        </a>
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={CV_URL}
          download={CV_FILENAME}
          className="rounded-full bg-ink px-6 py-3 font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
        >
          Download CV (PDF)
        </a>
        <Link
          href="/work"
          className="rounded-full border border-ink/70 px-6 py-3 font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
        >
          See the work
        </Link>
      </div>

      <Section title="Summary">
        <p className="max-w-[68ch] text-lg leading-relaxed text-ink2">{v.summary}</p>
      </Section>

      <Section title="Work experience">
        {(cv.EXPERIENCE as Entry[]).map((e) => (
          <Job key={e.role} e={e} />
        ))}
      </Section>

      <Section title="Projects">
        {(cv.PROJECTS as Entry[]).map((e) => (
          <Job key={e.role} e={e} />
        ))}
      </Section>

      <Section title="Skills">
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {v.skills.map(([k, t]) => (
            <div key={k} className="bg-surface p-6">
              <dt className="eyebrow">{k}</dt>
              <dd className="mt-2 leading-relaxed text-ink2">{t}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Additional experience">
        <ul className="grid max-w-[68ch] gap-3">
          {cv.ADDITIONAL.map((t) => (
            <li key={t} className="leading-relaxed text-ink2">{t}</li>
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <ul className="grid max-w-[68ch] gap-3">
          {cv.EDUCATION.map((t) => (
            <li key={t} className="leading-relaxed text-ink2">{t}</li>
          ))}
        </ul>
      </Section>

      <Section title="Certifications and training">
        <ul className="grid max-w-[68ch] gap-3">
          {cv.CERTS.map((t) => (
            <li key={t} className="leading-relaxed text-ink2">{t}</li>
          ))}
        </ul>
      </Section>
    </article>
  );
}
