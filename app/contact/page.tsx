import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import {
  EMAIL,
  mailto,
  LINKEDIN_URL,
  LINKEDIN_LABEL,
  CAL_LINK,
  CV_URL,
  CV_FILENAME,
  AVAILABILITY,
  HIRING_FACTS,
  PORTFOLIO_PDF_URL,
} from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hiring a senior graphic, marketing or digital designer? Email Vaugn Almeida, download the CV or book a short call.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
      <p className="eyebrow">Contact</p>
      <h1 className="display mt-3 max-w-3xl text-5xl text-ink sm:text-6xl">
        Tell me about the role.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink2">
        Email is the fastest way to reach me. I read every message myself.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-2xl border border-ink/80 bg-surface p-7">
            <p className="eyebrow">Email</p>
            <a
              href={mailto("Hello from your portfolio")}
              className="mt-3 block break-all font-display text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-accent"
            >
              {EMAIL}
            </a>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <CopyEmail />
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink2 underline decoration-line underline-offset-4 hover:text-ink"
              >
                {LINKEDIN_LABEL}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-7">
            <p className="eyebrow">For hiring teams</p>
            <dl className="mt-4 grid gap-3 text-[15px]">
              {HIRING_FACTS.slice(0, 3).map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">{f.label}</dt>
                  <dd className="mt-1 leading-snug text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CV_URL}
                download={CV_FILENAME}
                className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
              >
                Download CV
              </a>
              <Link
                href="/resume"
                className="rounded-full border border-ink/70 px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
              >
                Read it online
              </Link>
            </div>
            <a
              href={PORTFOLIO_PDF_URL}
              download="Vaugn-Almeida-Portfolio.pdf"
              className="mt-4 inline-block text-sm text-ink2 underline decoration-line underline-offset-4 hover:text-ink"
            >
              Portfolio as a PDF, for upload forms (2.4 MB)
            </a>
          </div>

          {CAL_LINK && (
            <div className="rounded-2xl border border-line bg-surface p-7">
              <p className="eyebrow">Prefer to talk?</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
                Book a 15 minute intro call
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink2">
                Pick a time that suits you. The booking page shows it in your
                own time zone.
              </p>
              <a
                href={`https://cal.com/${CAL_LINK}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block rounded-full border border-ink/70 px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
              >
                Pick a time ↗
              </a>
            </div>
          )}

          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
            {AVAILABILITY}
          </p>
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">Or send a message</h2>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
