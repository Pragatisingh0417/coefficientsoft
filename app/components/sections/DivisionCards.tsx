import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteImages } from "../../data/site-images";
import AssetFrame from "../layout/AssetFrame";

const divisions = [
  {
    title: "Technology",
    description: "Build digital products and business solutions.",
    services: [
      "Software Development",
      "SaaS Products",
      "Website Development",
      "E-commerce Development",
      "Mobile Applications",
      "AI & Business Automation",
      "Custom Software & Integrations",
    ],
    href: "/technology",
    image: siteImages.servicesWebsite,
    imageSizes: "(max-width: 640px) 100vw, 50vw",
    cta: "Explore Technology",
  },
  {
    title: "Growth & Creative",
    description: "Build visibility, attract customers and grow brands.",
    services: [
      "Digital Marketing",
      "SEO",
      "Google & Meta Advertising",
      "Social Media Management",
      "Reels & Video Production",
      "Branding & Graphic Design",
      "Content Creation",
      "Lead Generation",
    ],
    href: "/growth",
    image: siteImages.aboutCollaboration,
    imageSizes: "(max-width: 640px) 100vw, 50vw",
    cta: "Explore Growth & Creative",
  },
];

export default function DivisionCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {divisions.map(
        ({ title, description, services, href, image, imageSizes, cta }) => (
          <article
            className="group min-w-0 rounded-xl"
            key={title}
          >
            <Link
              aria-label={cta}
              className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
              href={href}
            >
              <AssetFrame
                asset={image}
                className="aspect-[1.24] rounded-xl border border-white/10 bg-[#101020] transition duration-300 group-hover:border-white/30"
                sizes={imageSizes}
                fallback={
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_45%_45%,rgba(8,127,255,0.28),transparent_58%),linear-gradient(140deg,#14172c,#0b0d19_70%)]" />
                }
              />
            </Link>
            <div className="pt-3">
              <h3 className="mb-1 text-[17px] font-semibold tracking-[-0.025em] transition-colors group-hover:text-[#c5e7ff]">
                {title}
              </h3>
              <p className="mb-3 text-[13px] leading-[1.6] text-[#c7c7c7]">
                {description}
              </p>
              <ul className="mb-4 grid grid-cols-1 gap-x-4 gap-y-1.5 text-[14px] leading-[1.6] text-[#c7c7c7] min-[420px]:grid-cols-2">
                {services.map((service) => (
                  <li className="flex items-start gap-2" key={service}>
                    <span
                      aria-hidden="true"
                      className="mt-[7px] size-1 shrink-0 rounded-full bg-[#53d7ff]"
                    />
                    {service}
                  </li>
                ))}
              </ul>
              <Link
                className="inline-flex min-h-10 items-center gap-2 text-[14px] font-semibold text-[#d5e8ff] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                href={href}
              >
                {cta} <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        )
      )}
    </div>
  );
}