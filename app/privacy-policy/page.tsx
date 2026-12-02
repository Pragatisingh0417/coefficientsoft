import { createPageMetadata } from "../data/seo";
import { siteConfig } from "../data/site-config";

export const metadata = createPageMetadata({
  title: "Privacy Policy | CoefficientSoft",
  description:
    "Draft privacy information for enquiries submitted through the CoefficientSoft website. Review and confirm operational details before publication.",
  path: "/privacy-policy",
});

const sections = [
  {
    title: "Information you provide",
    body: "When you submit a project, callback, internship, or career-guidance form, the information may include your name, email address, optional phone number, company or education details, service interest, and the message or materials you choose to provide.",
  },
  {
    title: "How information is used",
    body: "Information is used to review and respond to your enquiry, follow up on a request you made, and administer the relevant application or guidance request. It should not be used for unrelated marketing without an appropriate basis and any required consent.",
  },
  {
    title: "Storage and service providers",
    body: "The website's enquiry endpoints can send submissions through Resend when the required server-side credentials and recipient settings are configured. Confirm the provider configuration, access controls, and handling practices before accepting live submissions.",
  },
  {
    title: "Cookies and analytics",
    body: "No analytics provider is configured in the current application code. If analytics, advertising pixels, or other non-essential tracking are added, this policy and any consent experience should be updated before they are enabled.",
  },
  {
    title: "Retention and security",
    body: "The business should document how enquiry records are stored, who can access them, and when they are deleted. No specific retention period or security certification is asserted in this draft.",
  },
  {
    title: "Your questions",
    body: "Confirm that enquiry delivery is configured and monitored before directing privacy questions to the contact form. Publish a monitored privacy contact address before launch if a dedicated address is required.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-[1000px] px-5 py-16 sm:px-8 md:py-24">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
        WEBSITE INFORMATION
      </span>
      <h1 className="mb-4 mt-4 text-[clamp(38px,6vw,68px)] leading-[1.03] tracking-[-0.06em]">
        Privacy Policy
      </h1>
      <p className="mb-10 border border-amber-200/20 bg-amber-200/[0.04] p-4 text-[13px] leading-[1.75] text-[#e2d7b8]">
        Draft for business and legal review. Confirm the actual data handling,
        service providers, contact details, and applicable Indian legal
        requirements before publication.
      </p>
      <p className="max-w-[800px] text-[15px] leading-[1.9] text-[#c2c9d7]">
        This draft describes information that may be processed when you use the
        CoefficientSoft website and its forms. It must be checked against the
        company&apos;s actual operating practices before it is treated as final.
      </p>
      <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {sections.map(({ title, body }) => (
          <section className="py-6" key={title}>
            <h2 className="mb-2 text-[19px] font-semibold">{title}</h2>
            <p className="mb-0 text-[14px] leading-[1.85] text-muted">{body}</p>
          </section>
        ))}
      </div>
      <p className="mt-8 text-[13px] leading-[1.8] text-muted">
        {siteConfig.contactEmail ? (
          <>
            Current configured contact:{" "}
            <a className="underline underline-offset-4" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </>
        ) : (
          <>
            A privacy email address has not been configured. Configure and test
            enquiry delivery or publish a monitored privacy contact before
            launch.
          </>
        )}
      </p>
    </main>
  );
}