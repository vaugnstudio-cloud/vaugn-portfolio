import Image from "next/image";
import Link from "next/link";

export interface WallItem {
  src: string;
  client: string;
  piece: string;
  href: string;
}

function Row({ items, reverse = false, time }: { items: WallItem[]; reverse?: boolean; time: string }) {
  const track = (hidden: boolean) => (
    <ul className="marquee-track gap-4 pr-4 sm:gap-5 sm:pr-5" aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <li key={it.src} className="w-[44vw] flex-none sm:w-56 lg:w-64">
          <Link
            href={it.href}
            tabIndex={hidden ? -1 : undefined}
            className="group block"
            aria-label={`${it.client}: ${it.piece}`}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-raised">
              <Image
                src={it.src}
                alt={hidden ? "" : `${it.client} poster: ${it.piece}`}
                fill
                sizes="(max-width: 640px) 44vw, 256px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <p className="mt-2 flex justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-dim">
              <span className="text-ink2">{it.client}</span>
              <span className="truncate">{it.piece}</span>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className="marquee"
      data-reverse={reverse ? "" : undefined}
      style={{ "--marquee-time": time } as React.CSSProperties}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}

/* Two rows of posters drifting in opposite directions. Hover or focus pauses
   a row; every poster links to the case it comes from. */
export default function PosterWall({ rows }: { rows: [WallItem[], WallItem[]] }) {
  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <Row items={rows[0]} time="70s" />
      <Row items={rows[1]} reverse time="80s" />
    </div>
  );
}
