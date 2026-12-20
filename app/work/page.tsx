import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import MotionSection from "@/components/MotionSection";
import CTABand from "@/components/CTABand";
import WorkTile from "@/components/WorkTile";
import { publishedProjects, type Project } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Eight projects by Vaugn Almeida, Senior Graphic Designer: campaign, social, print, Google ad, motion and web page design for restaurant and service brands.",
  alternates: { canonical: "/work" },
};

const pad = (n: number) => String(n).padStart(2, "0");

const relation = (p: Project) =>
  p.provenance === "Client work"
    ? "Freelance, direct client"
    : p.provenance === "Employer work"
      ? "Employer, 2023 to now"
      : "Agency work, Your SocialChef";

/* One project per row: the title set very large on one side with the facts,
   the tile on the other. Rows alternate sides on desktop. */
function CaseRow({ project, n }: { project: Project; n: number }) {
  const href = `/work/${project.id}`;
  const flip = n % 2 === 0;
  return (
    <article className="border-t border-line pt-8 lg:pt-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`flex flex-col lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
            <span className="text-accent">({pad(n)})</span>
            <span className="mx-2">/</span>
            {relation(project)}
          </p>
          <h2 className="mega mt-5 text-[clamp(3rem,7.2vw,7rem)] text-ink">
            <Link href={href} className="transition-colors hover:text-accent">
              {project.title}
            </Link>
          </h2>
          <p className="display mt-6 max-w-xl text-2xl leading-[1.1] text-ink sm:text-3xl">{project.headline}</p>

          <div className="mt-8 border-l-4 border-cobalt pl-4">
            <p className="text-ink">{project.client}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">{project.year}</p>
          </div>

          <ul className="mt-8 grid gap-x-8 gap-y-1.5 text-[15px] text-ink2 sm:grid-cols-2 lg:mt-auto lg:pt-8">
            {project.deliverables.map((d) => (
              <li key={d} className="border-t border-line pt-1.5">
                {d}
              </li>
            ))}
          </ul>
          <Link
            href={href}
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
          >
            Open the project <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="lg:col-span-6">
          <WorkTile project={project} priority={n === 1} />
        </div>
      </div>
    </article>
  );
}

export default function WorkPage() {
  return (
    <>
      <section className="mx-auto max-w-[1400px] px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
        <h1 className="mega text-[clamp(4rem,15vw,15rem)] text-ink">
          Work<span className="text-accent">.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink2">
          Eight projects. Seven are from my work at Your SocialChef, an
          Australian marketing agency. One is a freelance website for a clinic
          in California. Each page gives the brief, the decisions and what I
          delivered, and says who else worked on it.
        </p>

        <div className="mt-16 flex flex-col gap-20 lg:gap-28">
          {publishedProjects.map((p, i) => (
            <FadeIn key={p.id}>
              <CaseRow project={p} n={i + 1} />
            </FadeIn>
          ))}
        </div>
      </section>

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

      <CTABand />
    </>
  );
}
