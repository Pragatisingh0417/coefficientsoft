import Link from "next/link";
import { createPageMetadata } from "../data/seo";

export const metadata = createPageMetadata({
  title: "Terms & Conditions | CoefficientSoft",
  description:
    "Draft website-use and service-enquiry terms for CoefficientSoft. Review with qualified counsel before publication.",
  path: "/terms-and-conditions",
});

const sections = [
  {
    title: "Website use",
    body: "You may use this website to learn about CoefficientSoft and submit genuine enquiries. Do not misuse the website, interfere with its operation, or submit unlawful or misleading material.",
  },
  {
    title: "Enquiries and proposals",
    body: "A website enquiry is a request to discuss possible work. It is not an accepted proposal, commitment to deliver, or guarantee that a particular service is available. Any proposal, scope, schedule, fees, payment terms, and responsibilities should be recorded in a separate agreement accepted by both parties.",
  },
  {
    title: "Intellectual property",
    body: "Unless a page says otherwise, website text, design, and materials are provided for general information. Ownership and permitted use of deliverables, client materials, and third-party assets should be set out in the applicable project agreement.",
  },
  {
    title: "Third-party services",
    body: "The website may link to or use third-party services. Their availability and terms are controlled by their respective providers. Confirm any provider-specific terms relevant to a project separately.",
  },
  {
    title: "Information and availability",
    body: "Website content is general information and may be updated. Service descriptions do not replace a project-specific assessment or agreement.",
  },
  {
    title: "Liability and applicable law",
    body: "Any liability terms, dispute process, and applicable law must be drafted to match the business's actual operating arrangements and reviewed by qualified counsel. This draft does not state a specific warranty, refund promise, or legal limitation.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="mx-auto w-full max-w-[1000px] px-5 py-16 sm:px-8 md:py-24">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
        WEBSITE INFORMATION
      </span>
      <h1 className="mb-4 mt-4 text-[clamp(38px,6vw,68px)] leading-[1.03] tracking-[-0.06em]">
        Terms &amp; Conditions
      </h1>
      <p className="mb-10 border border-amber-200/20 bg-amber-200/[0.04] p-4 text-[13px] leading-[1.75] text-[#e2d7b8]">
        Initial draft only. Review and adapt this page to the company&apos;s
        actual practices and applicable Indian legal requirements with
        qualified counsel before publication.
      </p>
      <p className="max-w-[800px] text-[15px] leading-[1.9] text-[#c2c9d7]">
        These draft terms describe general use of the CoefficientSoft website.
        An individual signed agreement should govern any project engagement.
      </p>
      <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {sections.map(({ title, body }) => (
          <section className="py-6" key={title}>
            <h2 className="mb-2 text-[19px] font-semibold">{title}</h2>
            <p className="mb-0 text-[14px] leading-[1.85] text-muted">{body}</p>
          </section>
        ))}
      </div>
      <Link
        className="mt-8 inline-flex min-h-11 items-center border border-white/15 px-4 text-[13px] font-semibold text-[#d5e8ff] hover:border-[#53d7ff]/45"
        href="/contact"
      >
        Contact us
      </Link>
    </main>
  );
}