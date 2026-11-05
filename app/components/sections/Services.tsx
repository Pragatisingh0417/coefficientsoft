import ServiceDirectory from "./ServiceDirectory";
import { growthServices, technologyServices } from "../../data/division-services";

export default function Services() {
  return (
    <section className="relative isolate overflow-hidden py-20 md:py-28" id="services">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_42%,rgba(8,127,255,0.08),transparent_48%),radial-gradient(ellipse_at_82%_54%,rgba(139,46,255,0.07),transparent_45%)]" />
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="mb-9 max-w-[760px] md:mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
            OUR SERVICES
          </span>
          <h2 className="mb-0 mt-4 text-[clamp(38px,5vw,62px)] leading-[1.06] tracking-[-0.055em]">
            Two disciplines,
            <br />
            <span className="text-[#909ab1]">one connected team.</span>
          </h2>
          <p className="mb-0 mt-4 max-w-[600px] text-[14px] leading-[1.85] text-muted">
            Explore specific capabilities across technology and growth. Each
            engagement starts with the scope and context of your work.
          </p>
        </div>
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          <ServiceDirectory
            id="technology-service-directory"
            eyebrow="PRODUCTS & SYSTEMS"
            title="Technology"
            description="Digital products and business solutions shaped around real workflows."
            services={technologyServices}
            href="/technology"
          />
          <ServiceDirectory
            id="growth-service-directory"
            eyebrow="MARKETING & CREATIVE"
            title="Growth & Creative"
            description="Marketing strategy and creative production to help businesses connect with their audience."
            services={growthServices}
            href="/growth"
          />
        </div>
      </div>
    </section>
  );
}
