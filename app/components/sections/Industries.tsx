import {
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  Store,
  UsersRound,
} from "lucide-react";

const industries = [
  {
    title: "Education & Coaching",
    description: "Learning platforms, enrolment journeys, and helpful digital resources.",
    examples: ["Learning portals", "Enrolment flows"],
    icon: GraduationCap,
  },
  {
    title: "Healthcare",
    description: "Clear digital experiences for healthcare teams and the people they serve.",
    examples: ["Patient journeys", "Practice websites"],
    icon: HeartPulse,
  },
  {
    title: "E-commerce & Retail",
    description: "Commerce experiences and connected tools for products and retail.",
    examples: ["Online storefronts", "Product discovery"],
    icon: Store,
  },
  {
    title: "Real Estate",
    description: "Property discovery, enquiry flows, and tools for real-estate teams.",
    examples: ["Property listings", "Lead capture"],
    icon: Building2,
  },
  {
    title: "Manufacturing",
    description: "Business software and workflows for operationally focused teams.",
    examples: ["Operations tools", "Workflow systems"],
    icon: BriefcaseBusiness,
  },
  {
    title: "Professional Services",
    description: "Websites and systems that make service journeys easier to navigate.",
    examples: ["Service websites", "Client portals"],
    icon: UsersRound,
  },
  {
    title: "Startups & Small Businesses",
    description: "Right-sized digital products and growth support shaped around your stage.",
    examples: ["MVP products", "Growth campaigns"],
    icon: ShoppingBag,
  },
];

export default function Industries() {
  return (
    <section
      aria-labelledby="industries-title"
      className="border-y border-white/10 bg-[#0b0c19]/60 py-20 md:py-28"
      id="industries"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="mb-10 max-w-[730px] md:mb-14">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
            INDUSTRIES WE SERVE
          </span>
          <h2
            className="mb-0 mt-4 text-[clamp(35px,5vw,58px)] leading-[1.06] tracking-[-0.055em]"
            id="industries-title"
          >
            Different contexts.
            <br />
            <span className="text-[#909ab1]">Thoughtful solutions.</span>
          </h2>
          <p className="mb-0 mt-5 max-w-[620px] text-[14px] leading-[1.85] text-muted">
            We adapt the work to the people, workflows, and requirements of each
            organization rather than assuming one approach fits every industry.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map(({ title, description, examples, icon: Icon }, index) => (
            <article
              className="group min-h-[205px] border border-white/[0.12] bg-[#090b17]/95 p-5 transition duration-200 hover:-translate-y-1 hover:border-[#53d7ff]/40 hover:bg-[#0c1020]"
              key={title}
              data-reveal
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-lg border border-[#53d7ff]/20 bg-[linear-gradient(145deg,rgba(8,127,255,0.16),rgba(255,40,185,0.08))]">
                  <Icon
                    className="text-[#70dfff]"
                    size={21}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[10px] font-semibold tracking-[0.14em] text-[#76849b]">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mb-2 text-[16px] font-semibold">{title}</h3>
              <p className="mb-3 text-[12px] leading-[1.7] text-muted">
                {description}
              </p>
              <ul aria-label={`Examples for ${title}`} className="m-0 flex flex-wrap gap-1.5 p-0">
                {examples.map((example) => (
                  <li className="list-none border border-white/10 px-2 py-1 text-[10px] text-[#b9c5d6]" key={example}>
                    {example}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}