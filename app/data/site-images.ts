export type SiteImage = {
  src: string | null;
  filename: string;
  alt: string;
  aspectRatio: string;
};

export const siteImages = {
  homepageCrystal: {
    src: null,
    filename: "home/crystal-artwork.webp",
    alt: "A clean, faceted blue crystal artwork with no embedded text or interface",
    aspectRatio: "1 / 1",
  },
  servicesHeroArtwork: {
    src: "/images/hero/services-systems.svg",
    filename: "hero/services-systems.svg",
    alt: "Transparent illustration of connected software systems orbiting a central hub",
    aspectRatio: "16 / 9",
  },
  homepageNetwork: {
    src: null,
    filename: "home/network-background.webp",
    alt: "",
    aspectRatio: "16 / 9",
  },
  homepageTechnology: {
    src: null,
    filename: "about/liquid-sphere.webp",
    alt: "A blue liquid sphere representing an inventive, connected approach to engineering",
    aspectRatio: "16 / 9",
  },
  aboutSphere: {
    src: null,
    filename: "about/liquid-sphere.webp",
    alt: "A blue liquid sphere representing an inventive, connected approach to engineering",
    aspectRatio: "4 / 3",
  },
  homepageProduct: {
    src: "/images/projects/product-interface-capability.svg",
    filename: "projects/product-interface-capability.svg",
    alt: "Illustrative software interface with abstract charts and panels, without real business data",
    aspectRatio: "16 / 10",
  },
  homepageSystems: {
    src: "/images/services/custom-software-integrations.svg",
    filename: "services/custom-software-integrations.svg",
    alt: "Abstract illustration of software systems connected through a central integration",
    aspectRatio: "16 / 10",
  },
  homepageMobile: {
    src: "/images/services/mobile-app-interface.png",
    filename: "services/mobile-app-interface.png",
    alt: "Abstract mobile application interface illustration without user or performance data",
    aspectRatio: "4 / 3",
  },
  servicesMarketing: {
    src: "/images/projects/digital-campaign-concept.svg",
    filename: "projects/digital-campaign-concept.svg",
    alt: "Hand-designed speculative campaign concept with a clear message layout and original graphic artwork, not a client campaign",
    aspectRatio: "3 / 2",
  },
  campaignConcept: {
    src: "/images/projects/digital-campaign-concept.png",
    filename: "projects/digital-campaign-concept.png",
    alt: "Hand-designed speculative campaign concept with original graphic artwork, not a client campaign",
    aspectRatio: "16 / 10",
  },
  productPortfolioConcept: {
    src: "/images/projects/product-workspace-study.png",
    filename: "projects/product-workspace-study.png",
    alt: "Original product-design study with a warm editorial workspace, weekly planner, desktop mockup, and mobile screen",
    aspectRatio: "16 / 10",
  },
  systemsPortfolioConcept: {
    src: "/images/projects/Connected Business Systems.png",
    filename: "projects/Connected Business Systems.png",
    alt: "Original operations concept illustrating how a customer request connects to a shared business view and team action",
    aspectRatio: "16 / 10",
  },
  mobilePortfolioConcept: {
    src: "/images/projects/mobile-product-experience.png",
    filename: "projects/mobile-product-experience.png",
    alt: "Speculative mobile product concept displayed across a desktop presentation and smartphone mockup",
    aspectRatio: "16 / 10",
  },
  servicesSoftware: {
    src: "/images/services/saas-product-platform.jpg",
    filename: "services/saas-product-platform.jpg",
    alt: "Abstract SaaS platform interface illustration without customer data or performance metrics",
    aspectRatio: "3 / 2",
  },
  servicesWebsite: {
    src: "/images/careers/career-mentoring-session.jpg",
    filename: "careers/career-mentoring-session.jpg",
    alt: "Software developers reviewing code together at a computer",
    aspectRatio: "3 / 2",
  },
  servicesMobile: {
    src: "/images/services/mobile-app-interface.png",
    filename: "services/mobile-app-interface.png",
    alt: "Original mobile product design concept shown across a desktop presentation and smartphone mockup",
    aspectRatio: "3 / 2",
  },
  servicesIntegrations: {
    src: "/images/services/custom-software-integrations.svg",
    filename: "services/custom-software-integrations.svg",
    alt: "Abstract illustration of software systems connected through a central integration",
    aspectRatio: "3 / 2",
  },
  technologyCommerce: {
    src: "/images/services/commerce-storefront.png",
    filename: "services/commerce-storefront.png",
    alt: "Original boutique e-commerce storefront concept with a product-led hero, collection cards, and shopping navigation",
    aspectRatio: "16 / 10",
  },
  technologyAutomation: {
    src: "/images/services/automation-workflow.jpg",
    filename: "services/automation-workflow.jpg",
    alt: "Workflow diagram showing an incoming request, automated rules, human review, and a clear next action",
    aspectRatio: "16 / 10",
  },
  technologyCrm: {
    src: "/images/services/customer-systems.svg",
    filename: "services/customer-systems.svg",
    alt: "Business software concept showing a shared customer journey, customer record, and team activity",
    aspectRatio: "16 / 10",
  },
  technologyApi: {
    src: "/images/services/api-integrations-map.jpg",
    filename: "services/api-integrations-map.jpg",
    alt: "API integration diagram connecting a storefront and business tools through a central gateway",
    aspectRatio: "16 / 10",
  },
  technologyCustomSoftware: {
    src: "/images/services/custom-software-blueprint.svg",
    filename: "services/custom-software-blueprint.svg",
    alt: "Custom software blueprint connecting existing tools to a focused solution and a maintainable workflow",
    aspectRatio: "16 / 10",
  },
  servicesCounselling: {
    src: "/images/services/Career Counselling.jpg",
    filename: "services/Career Counselling.jpg",
    alt: "Illustration of two people discussing a career path beside a laptop",
    aspectRatio: "3 / 2",
  },
  aboutCollaboration: {
    src: "/images/about/team-collaboration.jpg",
    filename: "about/team-collaboration.jpg",
    alt: "A team collaborating around computers in a shared workspace",
    aspectRatio: "4 / 3",
  },
  careersLearning: {
    src: "/images/careers/career-mentoring-session.jpg",
    filename: "careers/career-mentoring-session.jpg",
    alt: "Illustration of software professionals collaborating around a laptop",
    aspectRatio: "4 / 3",
  },
  contactConversation: {
    src: "/images/contact/contact-connections.svg",
    filename: "contact/contact-connections.svg",
    alt: "Abstract blue network illustration representing a project conversation",
    aspectRatio: "4 / 3",
  },
  aboutHero: {
    src: "/images/hero/about-engineering.svg",
    filename: "hero/about-engineering.svg",
    alt: "Illustration of a software engineer working at a laptop, surrounded by floating interface panels",
    aspectRatio: "19 / 16",
  },
  careersHero: {
    src: "/images/hero/careers-growth.svg",
    filename: "hero/careers-growth.svg",
    alt: "Transparent illustration of a glowing path ascending through learning milestones",
    aspectRatio: "19 / 16",
  },
  contactHero: {
    src: "/images/hero/contact-orbit.svg",
    filename: "hero/contact-orbit.svg",
    alt: "Transparent illustration of connected communication points around a shared center",
    aspectRatio: "19 / 16",
  },
} as const satisfies Record<string, SiteImage>;
