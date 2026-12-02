import DivisionExperience from "../components/sections/DivisionExperience";
import { createPageMetadata } from "../data/seo";
import { technologyServices } from "../data/division-services";

export const metadata = createPageMetadata({
  title: "Technology & Software Development | CoefficientSoft",
  description:
    "Website, e-commerce, SaaS, mobile, custom software, AI automation, CRM, and integration services shaped around your business needs.",
  path: "/technology",
});

export default function TechnologyPage() {
  return (
    <DivisionExperience
      name="Technology"
      eyebrow="TECHNOLOGY & SOFTWARE DEVELOPMENT"
      title="Technology that makes useful ideas work."
      description="We build digital products, business software, websites, and connected systems with a practical focus on the people and work behind them."
      services={technologyServices}
      projectCategories={["Websites", "E-commerce", "SaaS & Software", "Mobile Apps"]}
      process={[
        {
          title: "Discover",
          description: "Understand goals, users, workflows, and constraints.",
        },
        {
          title: "Plan",
          description: "Agree on scope, priorities, and a practical delivery path.",
        },
        {
          title: "Design & develop",
          description: "Build and test the solution in reviewable steps.",
        },
        {
          title: "Launch & support",
          description: "Prepare the agreed work for release and discuss ongoing needs.",
        },
      ]}
    />
  );
}