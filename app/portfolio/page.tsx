import PageBanner from "../components/layout/PageBanner";
import ProjectGrid from "../components/sections/ProjectGrid";
import { createPageMetadata } from "../data/seo";
import { projects } from "../data/projects";

export const metadata = createPageMetadata({
  title: "Portfolio & Demonstration Projects | CoefficientSoft",
  description:
    "Explore CoefficientSoft's digital product, software, website, and creative demonstrations. Project examples are labelled clearly and are not client case studies.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <div>
      <PageBanner
        eyebrow="PORTFOLIO"
        title="Selected work and demonstrations."
        description="Explore digital experiences, software concepts, and creative directions. Demonstration entries are labelled clearly and are not presented as client work."
        variant="services"
        action={{ label: "Discuss a project", href: "/contact" }}
        secondaryAction={{ label: "Explore our divisions", href: "/technology" }}
      />
      <main className="mx-auto w-full max-w-[1320px] px-5 py-16 sm:px-8 md:py-24">
        <div className="mb-8 max-w-[760px]">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
            PROJECT LIBRARY
          </span>
          <h2 className="mb-3 mt-4 text-[clamp(34px,4.5vw,52px)] leading-[1.08] tracking-[-0.05em]">
            Concepts across disciplines.
          </h2>
          <p className="mb-0 text-[14px] leading-[1.8] text-muted">
            The project list is maintained in one data file. We will add
            approved client work when its details and imagery are available.
          </p>
        </div>
        <ProjectGrid items={projects} showFilters />
      </main>
    </div>
  );
}