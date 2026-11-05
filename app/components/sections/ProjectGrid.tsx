"use client";

import Link from "next/link";
import { useState } from "react";
import { projectCategories, type Project } from "../../data/projects";
import AssetFrame from "../layout/AssetFrame";

export default function ProjectGrid({
  items,
  showFilters = false,
}: {
  items: Project[];
  showFilters?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const visibleProjects =
    !showFilters || activeCategory === "All Projects"
      ? items
      : items.filter((project) => project.category === activeCategory);

  return (
    <div>
      {showFilters && (
        <div
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
          role="group"
        >
          {projectCategories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={`min-h-10 border px-3 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue ${
                activeCategory === category
                  ? "border-[#53d7ff]/55 bg-[#53d7ff]/[0.08] text-white"
                  : "border-white/10 text-[#aeb8ca] hover:border-white/25 hover:text-white"
              }`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      )}
      {visibleProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              className="group min-w-0 border border-white/10 bg-[#0b0c19]/70 transition-colors hover:border-[#53d7ff]/35"
              key={project.id}
            >
              <Link
                className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                href={`/portfolio/${project.slug}`}
              >
                <AssetFrame
                  asset={project.thumbnail}
                  className="aspect-[16/10] border-b border-white/10 bg-[#101020]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  fallback={
                    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_45%_45%,rgba(8,127,255,0.2),transparent_58%),#101020]">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#c7d7e9]">
                        Demonstration project
                      </span>
                    </div>
                  }
                />
              </Link>
              <div className="p-5">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="border border-[#53d7ff]/25 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9bdcff]">
                    {project.projectType}
                  </span>
                  <span className="text-[11px] text-[#8d98aa]">
                    {project.category}
                  </span>
                </div>
                <h3 className="mb-2 text-[19px] font-semibold tracking-[-0.03em]">
                  <Link
                    className="transition-colors hover:text-[#bfe7ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                    href={`/portfolio/${project.slug}`}
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mb-4 text-[13px] leading-[1.75] text-muted">
                  {project.description}
                </p>
                <Link
                  className="inline-flex min-h-10 items-center text-[12px] font-semibold text-[#d5e8ff] transition-colors hover:text-white"
                  href={`/portfolio/${project.slug}`}
                >
                  View details <span aria-hidden="true" className="ml-2">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="border border-white/10 px-5 py-10 text-center text-[14px] text-muted">
          No projects are listed in this category yet.
        </p>
      )}
    </div>
  );
}