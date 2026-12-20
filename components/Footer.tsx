import Link from "next/link";
import Monogram from "@/components/Monogram";
import {
  EMAIL,
  mailto,
  LINKEDIN_URL,
  LINKEDIN_LABEL,
  CV_URL,
  CV_FILENAME,
  AVAILABILITY,
  JOB_TITLE,
  TAGLINE,
} from "@/data/site";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Monogram className="h-12 w-auto text-ink" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink2">
              Vaugn Almeida. {JOB_TITLE}. {TAGLINE}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              {AVAILABILITY}
            </span>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
            <p className="eyebrow mb-2">Site</p>
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} className="text-ink2 transition-colors hover:text-ink">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2 text-sm">
            <p className="eyebrow mb-2">Contact</p>
            <a href={mailto()} className="text-ink2 transition-colors hover:text-ink">
              {EMAIL}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink2 transition-colors hover:text-ink"
            >
              {LINKEDIN_LABEL}
            </a>
            <a href={CV_URL} download={CV_FILENAME} className="text-ink2 transition-colors hover:text-ink">
              CV (PDF)
            </a>
          </div>
        </div>

        <p className="mt-12 border-t border-line pt-6 text-xs leading-relaxed text-dim">
          © {new Date().getFullYear()} Vaugn Jasper Almeida. Agency work is
          credited to Your SocialChef. Client brands, logos and photography
          belong to their owners.
        </p>
      </div>
    </footer>
  );
}
