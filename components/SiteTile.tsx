import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Website } from "@/data/websites";

/* One website on the Work page: the site's own colour as the wall, the page
   in a browser frame and the phone screen beside it. Where a long capture
   exists, the page scrolls inside the frame on hover (or slowly by itself on
   touch screens). The credit sits under the wall on every tile. */
export default function SiteTile({
  site,
  n,
  feature = false,
}: {
  site: Website;
  n: number;
  feature?: boolean;
}) {
  const VIEW = 10 / 16; // the frame's height over its width
  const ratio = site.desktop.h / site.desktop.w;
  const long = ratio > 1;
  // How far the page travels, as a share of its own height.
  const pan = long ? `-${((1 - VIEW / ratio) * 100).toFixed(2)}%` : "0%";
  const linked = Boolean(site.href || site.url);

  const wallClass = `site-wall relative block overflow-hidden rounded-xl aspect-[4/5] sm:aspect-[5/4] ${
    feature ? "lg:aspect-[2.3/1]" : ""
  }`;
  const wallStyle = { backgroundColor: site.bg, color: site.fg } as CSSProperties;

  const inner: ReactNode = (
    <>
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 sm:p-7">
        <h3
          className={`display ${
            feature
              ? "text-[clamp(1.7rem,3vw,2.6rem)] lg:text-[clamp(4rem,7vw,7.5rem)] lg:leading-[0.84] lg:tracking-[-0.055em]"
              : "text-[clamp(1.7rem,3vw,2.6rem)]"
          }`}
        >
          {site.name}
        </h3>
        {linked && (
          <span
            aria-hidden
            className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-black/25 text-lg backdrop-blur transition-transform duration-300 group-hover:rotate-45"
          >
            ↗
          </span>
        )}
      </div>

      {feature && (
        <div className="absolute bottom-0 left-0 hidden max-w-[30%] p-7 lg:block">
          <p className="display text-3xl leading-[1.05]">Designed, written and built by me in Framer.</p>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0f2a3a] px-5 py-2.5 text-sm font-medium text-white">
            Open the project <span aria-hidden>→</span>
          </span>
        </div>
      )}

      <div
        aria-hidden
        className={`absolute left-[6%] right-[6%] top-[22%] sm:right-[15%] sm:top-[23%] ${
          feature ? "lg:left-[45%] lg:right-[4%] lg:top-[11%]" : ""
        }`}
      >
        <div className="overflow-hidden rounded-lg shadow-[0_24px_60px_rgb(0_0_0/0.32)]">
          <div className="flex h-7 items-center gap-1.5 bg-[#161614] px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-white/45" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/45" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/45" />
            <span className="ml-2 truncate font-mono text-[10px] tracking-[0.04em] text-white/70">{site.host}</span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-white">
            <div className={long ? "site-page" : "absolute inset-0"} style={{ "--pan": pan } as CSSProperties}>
              <Image
                src={site.desktop.src}
                alt=""
                width={site.desktop.w}
                height={site.desktop.h}
                sizes={feature ? "(max-width: 1024px) 90vw, 700px" : "(max-width: 640px) 90vw, (max-width: 1024px) 80vw, 560px"}
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className={`absolute bottom-[5%] right-[5%] w-[25%] overflow-hidden rounded-[14px] border-[3px] border-[#161614] shadow-[0_18px_40px_rgb(0_0_0/0.4)] transition-transform duration-700 group-hover:-translate-y-2 sm:w-[17%] ${
          feature ? "lg:bottom-[7%] lg:left-[36%] lg:right-auto lg:w-[11.5%]" : ""
        }`}
      >
        <div className="relative aspect-[390/844]">
          <Image src={site.phone} alt="" fill sizes="(max-width: 640px) 26vw, 170px" className="object-cover object-top" />
        </div>
      </div>
    </>
  );

  const label = `${site.name}: ${site.what} ${site.credit}`;

  return (
    <article className="site group">
      {site.href ? (
        <Link href={site.href} aria-label={`${label} Open the project.`} className={wallClass} style={wallStyle}>
          {inner}
        </Link>
      ) : site.url ? (
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} Opens the live site in a new tab.`}
          className={wallClass}
          style={wallStyle}
        >
          {inner}
        </a>
      ) : (
        <div className={wallClass} style={wallStyle}>
          {inner}
        </div>
      )}

      <div className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
            <span className="text-accent">({String(n).padStart(2, "0")})</span>
            <span className="mx-2">/</span>
            {site.relation}
          </p>
          <p className="mt-2 text-ink">
            {site.what} <span className="text-ink2">{site.credit}</span>
          </p>
          <p className="mt-1 text-[15px] text-ink2">
            {site.client}
            {site.year ? `, ${site.year}` : ""}
          </p>
          {site.note && <p className="mt-1 text-[15px] text-dim">{site.note}</p>}
        </div>
        {site.href ? (
          <Link
            href={site.href}
            className="inline-flex w-fit items-center gap-2 border-b border-line pb-0.5 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Open the project <span aria-hidden>→</span>
          </Link>
        ) : site.url ? (
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 border-b border-line pb-0.5 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Visit the live site <span aria-hidden>↗</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
