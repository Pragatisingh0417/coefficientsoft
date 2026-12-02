import DivisionExperience from "../components/sections/DivisionExperience";
import { createPageMetadata } from "../data/seo";
import { growthServices } from "../data/division-services";

export const metadata = createPageMetadata({
  title: "Digital Marketing & Creative Services | CoefficientSoft",
  description:
    "Digital marketing, SEO, Google and Meta advertising, social media, video production, branding, content, and lead-generation support.",
  path: "/growth",
});

export default function GrowthPage() {
  return (
    <DivisionExperience
      name="Growth & Creative"
      eyebrow="GROWTH & CREATIVE"
      title="Build visibility. Connect with customers. Grow with intent."
      description="We bring marketing strategy and creative production together to help businesses communicate clearly, reach relevant audiences, and make the next step easier."
      services={growthServices}
      projectCategories={["Digital Marketing", "Branding & Creative"]}
      process={[
        {
          title: "Understand",
          description: "Learn about your brand, audience, offer, and current channels.",
        },
        {
          title: "Set direction",
          description: "Agree on priorities, content themes, and campaign scope.",
        },
        {
          title: "Create & activate",
          description: "Produce the agreed creative and prepare channel activity.",
        },
        {
          title: "Review & refine",
          description: "Review agreed indicators and identify practical next steps.",
        },
      ]}
    />
  );
}