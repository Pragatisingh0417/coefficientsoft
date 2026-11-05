import Link from "next/link";
import { ArrowUpRight, Compass, Layers3, Workflow } from "lucide-react";
import AssetFrame from "../layout/AssetFrame";
import PageBanner from "../layout/PageBanner";
import ProjectGrid from "./ProjectGrid";
import { projects } from "../../data/projects";
import type { DivisionService } from "../../data/division-services";

type DivisionExperienceProps = {
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  services: DivisionService[];
  projectCategories: string[];
  process: Array<{ title: string; description: string }>;
};

export default function DivisionExperience({
  name,
  eyebrow,
  title,
  description,
  services,
  projectCategories,
  process,
}: DivisionExperienceProps) {
  const divisionProjects = projects.filter((project) =>
    projectCategories.includes(project.category)
  );

  return (
    <div>
      <PageBanner
        eyebrow={eyebrow}
        title={title}
        description={description}
        variant="services"
        action={{ label: "Discuss a project", href: "/contact" }}
        secondaryAction={{ label: "View selected work", href: "/portfolio" }}
      />
      <main>
        <section
          className={`mx-auto grid w-full max-w-[1200px] gap-8 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16 ${
            name === "Technology"
              ? "relative isolate overflow-hidden py-12 md:py-16"
              : "py-16 md:py-24"
          }`}
        >
          {name === "Technology" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_15%,rgba(8,127,255,0.11),transparent_35%),linear-gradient(120deg,rgba(17,21,36,0.56),transparent_70%)]"
            />
          )}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
              {name.toUpperCase()}
            </span>
            <h2 className="mb-0 mt-4 text-[clamp(34px,4.7vw,56px)] leading-[1.07] tracking-[-0.055em]">
              Practical work, shaped around your goals.
            </h2>
          </div>
          <div className="md:pt-3">
            <p className="mb-5 text-[15px] leading-[1.9] text-[#c2c9d7]">
              We start by understanding your audience, current workflow, and
              constraints. Then we agree on a focused scope and a useful way to
              move forward.
            </p>
            {name === "Growth & Creative" && (
              <p className="mb-0 text-[15px] leading-[1.9] text-[#c2c9d7]">
                Strategy and creative production work together here: the plan
                informs the content, campaigns, and visual assets made for your
                channels.
              </p>
            )}
          </div>
          {name === "Technology" && (
            <ol
              aria-label="How we approach technology projects"
              className="m-0 grid list-none gap-2 p-0 sm:grid-cols-3 md:col-span-2 md:mt-2"
            >
              {[
                {
                  title: "Understand the work",
                  detail: "People, tools, and friction points",
                  icon: Compass,
                },
                {
                  title: "Shape the solution",
                  detail: "A focused scope and practical plan",
                  icon: Layers3,
                },
                {
                  title: "Build with clarity",
                  detail: "Connected, reviewable progress",
                  icon: Workflow,
                },
              ].map(({ title: stepTitle, detail: stepDetail, icon: Icon }, index) => (
                <li
                  className="flex min-h-[88px] items-center gap-4 border border-white/10 bg-[#0b0c19]/75 px-4 py-4 sm:px-5"
                  key={stepTitle}
                >
                  <span className="grid size-10 shrink-0 place-items-center border border-[#53d7ff]/25 bg-[#53d7ff]/[0.06] text-[#7bdfff]">
                    <Icon aria-hidden="true" size={18} strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0">
                    <span className="mb-1 block text-[9px] font-bold tracking-[0.16em] text-[#53d7ff]">
                      0{index + 1} / TECHNOLOGY
                    </span>
                    <span className="block text-[13px] font-semibold text-[#e7edf5]">
                      {stepTitle}
                    </span>
                    <span className="mt-1 block text-[11px] leading-[1.5] text-muted">
                      {stepDetail}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section
          aria-labelledby="division-service-heading"
          className="border-y border-white/10 bg-[#0b0c19]/55 py-20 md:py-28"
          id={`${name === "Technology" ? "technology" : "growth"}-services`}
        >
          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
            <div className="mb-10 max-w-[760px] md:mb-14">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
                HOW WE CAN HELP
              </span>
              <h2
                className="mb-0 mt-4 text-[clamp(35px,5vw,58px)] leading-[1.06] tracking-[-0.055em]"
                id="division-service-heading"
              >
                {name} services
              </h2>
            </div>
            <div className="space-y-12 md:space-y-16">
              {services.map(({ id, title: serviceTitle, detail, icon: Icon, image }, index) => (
                <article
                  className="grid items-center gap-6 md:grid-cols-2 md:gap-12 lg:gap-16"
                  id={id}
                  key={id}
                  data-reveal
                >
                  <AssetFrame
                    asset={image}
                    className={`aspect-[16/10] w-full border border-white/10 bg-[#101020] ${
                      index % 2 === 1 ? "md:order-2" : ""
                    }`}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    fallback={
                      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_45%_45%,rgba(8,127,255,0.2),transparent_58%),#101020]">
                        <Icon className="text-[#8bdcff]" size={38} aria-hidden="true" />
                      </div>
                    }
                  />
                  <div className={index % 2 === 1 ? "md:order-1" : ""}>
                    <span className="mb-4 grid size-11 place-items-center border border-[#53d7ff]/30 text-[#77dcff]">
                      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <h3 className="mb-3 text-[clamp(25px,3vw,36px)] leading-[1.12] tracking-[-0.045em]">
                      {serviceTitle}
                    </h3>
                    <p className="mb-5 max-w-[500px] text-[14px] leading-[1.9] text-muted">
                      {detail}
                    </p>
                    <Link
                      className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-[#d5e8ff] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                      href="/contact"
                    >
                      Enquire about {serviceTitle}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="division-process-heading"
          className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 md:py-28"
        >
          <div className="mb-9 max-w-[720px]">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
              OUR PROCESS
            </span>
            <h2
              className="mb-0 mt-4 text-[clamp(35px,5vw,58px)] leading-[1.06] tracking-[-0.055em]"
              id="division-process-heading"
            >
              A clear path through the work.
            </h2>
          </div>
          <ol className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(({ title: stepTitle, description: stepDescription }, index) => (
              <li
                className="min-h-[190px] border border-white/10 bg-[#0b0c19]/65 p-5"
                key={stepTitle}
              >
                <span className="text-[11px] font-semibold tracking-[0.12em] text-[#53d7ff]">
                  0{index + 1}
                </span>
                <h3 className="mb-2 mt-5 text-[18px] font-semibold">{stepTitle}</h3>
                <p className="mb-0 text-[13px] leading-[1.75] text-muted">
                  {stepDescription}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-white/10 bg-[#0b0c19]/55 py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
            <div className="mb-9">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
                PROJECT EXAMPLES
              </span>
              <h2 className="mb-0 mt-4 text-[clamp(35px,5vw,58px)] leading-[1.06] tracking-[-0.055em]">
                Relevant demonstrations
              </h2>
              <p className="mb-0 mt-4 max-w-[650px] text-[13px] leading-[1.8] text-muted">
                These are illustrative demonstrations, not client projects or
                claims of delivered results.
              </p>
            </div>
            <ProjectGrid items={divisionProjects} />
          </div>
        </section>
      </main>
    </div>
  );
}
