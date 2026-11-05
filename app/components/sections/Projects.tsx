import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectGrid from "./ProjectGrid";
import { projects } from "../../data/projects";

export default function Projects() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section id="work" className="border-y border-white/10 bg-[linear-gradient(135deg,#0c0d1c,#101020_54%,#0a0b18)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div
          className="mb-9 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-11"
          data-reveal
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
              SELECTED WORK
            </span>
            <h2 className="mb-0 mt-4 text-[clamp(38px,5vw,62px)] leading-[1.06] tracking-[-0.055em]">
              A preview of
              <br />
              <span className="text-[#909ab1]">what we can build.</span>
            </h2>
          </div>
          <p className="mb-1 max-w-[370px] text-[14px] leading-[1.9] text-muted">
            Explore digital experience and product concepts. These clearly
            labelled demonstrations are not client case studies.
          </p>
        </div>
        <ProjectGrid items={featuredProjects} />
        <div className="mt-8 flex justify-center">
          <Link
            className="inline-flex min-h-11 items-center gap-2 border border-white/15 px-4 text-[13px] font-semibold text-[#d5e8ff] transition hover:border-[#53d7ff]/45 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
            href="/portfolio"
          >
            View all projects <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
