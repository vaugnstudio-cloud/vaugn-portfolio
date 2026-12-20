import Link from "next/link";
import { EMAIL, mailto, CV_URL, CV_FILENAME } from "@/data/site";
import CopyEmail from "@/components/CopyEmail";
import { MonogramPattern } from "@/components/Monogram";

// Closing band, used at the end of most pages: the dark face of the business
// card at full width. The monogram pattern, one very large line, one ask.
export default function CTABand({
  heading = "Hiring a senior designer?",
  body = "Send me the role or the brief. My CV is one click away, and I can walk you through any project here on a call.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-bg">
      <MonogramPattern className="pointer-events-none absolute inset-0 text-[#262622]" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <p className="eyebrow text-accent">{heading}</p>
        <h2 className="mega mt-5 text-[clamp(4rem,15vw,14rem)] text-ink">
          <a href={mailto("Hello from your portfolio")} className="transition-colors hover:text-accent">
            Let&apos;s talk<span className="text-accent">.</span>
          </a>
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink2">{body}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={mailto("Hello from your portfolio")}
            className="rounded-full bg-cobalt px-6 py-3 font-medium text-white transition-colors hover:bg-ink hover:text-bg"
          >
            Email me
          </a>
          <a
            href={CV_URL}
            download={CV_FILENAME}
            className="rounded-full border border-ink/60 bg-bg px-6 py-3 font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
          >
            Download CV
          </a>
          <Link
            href="/contact"
            className="rounded-full border border-ink/60 bg-bg px-6 py-3 font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
          >
            Book a call
          </Link>
          <span className="px-2 text-ink2">{EMAIL}</span>
          <CopyEmail />
        </div>
      </div>
    </section>
  );
}
