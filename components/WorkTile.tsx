import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

/* One project on the home and work pages: the client's own colour as the
   wall, three of its posters fanned on it (or the site, for a web project),
   the name top left and the kind of work bottom left. */
export default function WorkTile({
  project,
  priority = false,
  className = "",
}: {
  project: Project;
  priority?: boolean;
  className?: string;
}) {
  const t = project.tile!;
  const pos = ["l", "r", "c"] as const;
  // Draw order: left, right, then centre on top.
  const fan = t.fan ? [t.fan[0], t.fan[2], t.fan[1]] : [];
  return (
    <Link
      href={`/work/${project.id}`}
      aria-label={`${project.title}: ${project.headline}`}
      className={`tile group relative block aspect-[4/5] overflow-hidden rounded-xl ${className}`}
      style={{ backgroundColor: t.bg, color: t.fg }}
    >
      {t.fan && (
        <div className="fan" aria-hidden>
          {fan.map((src, i) => (
            <div key={src} className="fan-card" data-pos={pos[i]}>
              <Image
                src={src}
                alt=""
                fill
                priority={priority && i === 2}
                sizes="(max-width: 640px) 46vw, (max-width: 1024px) 24vw, 300px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {t.screen && (
        <div className="absolute inset-x-[7%] top-[24%]" aria-hidden>
          <div className="relative overflow-hidden rounded-lg shadow-[0_24px_60px_rgb(0_0_0/0.28)] transition-transform duration-700 group-hover:-translate-y-2">
            <div className="flex h-6 items-center gap-1.5 bg-[#0f2a3a] px-3">
              <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
            </div>
            <div className="relative aspect-[16/10]">
              <Image
                src={t.screen.desktop}
                alt=""
                fill
                sizes="(max-width: 640px) 86vw, 520px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="absolute -bottom-[26%] right-[4%] w-[24%] overflow-hidden rounded-xl border-4 border-[#0f2a3a] shadow-[0_18px_40px_rgb(0_0_0/0.35)] transition-transform duration-700 group-hover:-translate-y-3">
            <div className="relative aspect-[390/844]">
              <Image src={t.screen.phone} alt="" fill sizes="160px" className="object-cover object-top" />
            </div>
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 sm:p-7">
        <h3 className="display text-[clamp(1.5rem,2.6vw,2.4rem)]">{project.title}</h3>
        <span
          aria-hidden
          className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-black/25 text-lg backdrop-blur transition-transform duration-300 group-hover:rotate-45"
        >
          ↗
        </span>
      </div>

      <ul className="absolute inset-x-0 bottom-0 flex flex-wrap gap-1.5 p-5 sm:p-7">
        {project.category.slice(0, 3).map((c) => (
          <li
            key={c}
            className="rounded-full border border-current px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em]"
            style={{ color: t.chip }}
          >
            {c}
          </li>
        ))}
      </ul>
    </Link>
  );
}
