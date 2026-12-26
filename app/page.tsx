import Industries from "./components/sections/Industries";
import ImageStorySection from "./components/sections/ImageStorySection";
import Contact from "./components/sections/Contact";
import DivisionLanding from "./components/sections/DivisionLanding";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import Testimonials from "./components/sections/Testimonials";
import { Code2, Compass, PanelsTopLeft, Rocket, Search } from "lucide-react";
import { siteImages } from "./data/site-images";

const processSteps = [
  {
    title: "Discovery",
    description:
      "We map the current workflow, the friction points, and the outcomes the product needs to enable.",
    deliverable: "Workflow map",
    icon: Search,
  },
  {
    title: "Strategy",
    description:
      "We agree on scope, priorities, technical direction, and a realistic path through the work.",
    deliverable: "Scope & roadmap",
    icon: Compass,
  },
  {
    title: "Design",
    description:
      "We make the key journeys and product decisions clear before they become expensive to change.",
    deliverable: "Journey & screen plans",
    icon: PanelsTopLeft,
  },
  {
    title: "Development",
    description:
      "We build in manageable steps, keeping the system understandable and the feedback loop open.",
    deliverable: "Working increments",
    icon: Code2,
  },
  {
    title: "Launch & Support",
    description:
      "We prepare the agreed work for release, monitor it, and discuss ongoing support.",
    deliverable: "Release & handover",
    icon: Rocket,
  },
];

export default function Home() {
  return (
    <main className="home-three-page">
      <Hero />
      <DivisionLanding />
      <Services />
      <ImageStorySection
        description="We connect discovery, product thinking, engineering, and clear communication so every next decision is tied to a useful business outcome."
        eyebrow="HOW WE WORK"
        items={[
          {
            title: "Understand the work",
            description:
              "Begin with the people, workflow, constraints, and current friction.",
            image: siteImages.aboutCollaboration,
          },
          {
            title: "Shape a practical path",
            description:
              "Agree on scope, priorities, architecture, and a realistic sequence.",
            image: siteImages.careersLearning,
          },
          {
            title: "Build and improve",
            description:
              "Develop in reviewable steps, test the important journeys, and refine.",
            image: siteImages.growthDigitalMarketing,
          },
        ]}
        link={{ label: "Explore our services", href: "/services" }}
        title="Useful digital work starts with clear thinking."
        variant="split"
      />
      <Industries />
      <Projects />
      <section className="border-y border-white/10 bg-transparent py-20 md:py-28" id="why-coefficientsoft">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div data-reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">WHY COEFFICIENTSOFT</span>
            <h2 className="mb-4 mt-5 text-[clamp(37px,4.6vw,58px)] leading-[1.04] tracking-[-0.06em]">
              Thoughtful work.
              <br />
              <span className="text-[#909ab1]">Clear collaboration.</span>
            </h2>
            <p className="max-w-[430px] text-[14px] leading-[1.85] text-muted">
              We connect engineering and creative thinking to solve defined
              business needs, communicate decisions, and leave room for what comes next.
            </p>
          </div>
          <ul className="m-0 border-t border-white/10 p-0">
            {[
              ["Technology-driven approach", "Choose tools and architecture to suit the job, not the trend."],
              ["Creative thinking", "Bring useful ideas and clear communication into the experience."],
              ["Business-focused solutions", "Keep scope tied to practical goals and day-to-day workflows."],
              ["Transparent communication", "Share progress, decisions, and trade-offs throughout the work."],
              ["Scalable development", "Build maintainable foundations that can be extended as needs change."],
              ["Long-term support", "Discuss ongoing maintenance and improvements as part of delivery planning."],
            ].map(([title, description], index) => (
              <li className="grid min-h-[86px] grid-cols-[38px_1fr] gap-3 border-b border-white/10 py-4 sm:grid-cols-[48px_1fr] sm:gap-4" key={title} data-reveal>
                <span className="pt-1 text-[11px] text-[#6e7a8d]">0{index + 1}</span>
                <div>
                  <h3 className="mb-1 text-[17px] font-medium tracking-[-0.02em]">{title}</h3>
                  <p className="mb-0 text-[13px] leading-[1.7] text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="home-process" className="border-b border-white/10 bg-transparent py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="mb-9 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-11" data-reveal>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff55c7]">OUR WORKING PROCESS</span>
              <h2 className="mb-0 mt-4 text-[clamp(38px,5vw,62px)] leading-[1.06] tracking-[-0.055em]">
                From first questions
                <br />
                <span className="text-[#909ab1]">to considered delivery.</span>
              </h2>
            </div>
            <p className="mb-1 max-w-[355px] text-[14px] leading-[1.9] text-muted">
              A straightforward sequence keeps the work grounded in real needs,
              visible decisions, and practical milestones.
            </p>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute bottom-10 left-[19px] top-10 w-px bg-gradient-to-b from-[#53d7ff]/60 via-blue/35 to-[#ff28b9]/35 sm:hidden" />
            <div aria-hidden="true" className="pointer-events-none absolute left-[8%] right-[8%] top-8 hidden h-px bg-gradient-to-r from-[#53d7ff]/35 via-blue/70 to-[#ff28b9]/55 2xl:block" />
            <ol className="relative m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
              {processSteps.map(({ title, description, deliverable, icon: Icon }) => (
                <li className="group relative min-h-[250px] border border-white/[0.12] bg-[#090b17]/95 px-5 py-5 transition-colors hover:border-[#53d7ff]/45 hover:bg-[#0c1020] max-sm:ml-8" key={title} data-reveal>
                  <div className="relative z-10 mb-5 flex min-w-0 items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#53d7ff]/45 bg-[#101020] text-[#72dfff] shadow-[0_0_24px_rgba(8,127,255,0.16)]">
                      <Icon aria-hidden="true" size={19} strokeWidth={1.7} />
                    </span>
                    <h3 className="home-process-step-title mb-0 min-w-0 font-semibold leading-tight tracking-[-0.04em]">{title}</h3>
                  </div>
                  <p className="mb-5 text-[13px] leading-[1.75] text-muted">{description}</p>
                  <div className="border-t border-white/10 pt-3">
                    <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.15em] text-[#53d7ff]">TYPICAL OUTPUT</span>
                    <span className="text-[12px] font-medium text-[#d9e3f0]">{deliverable}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <Testimonials />
      <Contact />
    </main>
  );
}
