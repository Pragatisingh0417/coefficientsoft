import {
  AppWindow,
  Globe2,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import type { ServiceConfig } from "./types";

export const websiteDevelopmentServices: ServiceConfig[] = [
  {
    slug: "custom-website-development",
    name: "Custom Website Development",
    category: "website-development",
    seoTitle: "Custom Website Development Services | CoefficientSoft",
    seoDescription:
      "Plan and build a custom business website with responsive design, clear content, accessible interactions, and a maintainable technical foundation.",
    h1: "Custom Website Development",
    intro:
      "A bespoke website shaped around your offer, audience, and operating needs—not a template forced to fit.",
    overviewHeading:
      "Why your business deserves a custom-built website",
    overview:
      "We combine content planning, interface design, responsive development, and practical quality checks to create a website that communicates clearly and supports useful next steps.",
    solutionsHeading:
      "Custom website solutions for the way your business works",
    solutions: [
      { title: "Corporate websites", description: "A credible, structured digital presence for leadership, services, and company information." },
      { title: "Business websites", description: "A clear customer journey built around your offer, audience questions, and enquiries." },
      { title: "Web portals", description: "Secure, role-aware spaces for customers, partners, or teams to access useful information." },
      { title: "Booking platforms", description: "A tailored booking journey with relevant availability, form, payment, and follow-up workflows." },
      { title: "Custom dashboards", description: "Focused interfaces that turn operational data and everyday tasks into a clearer workflow." },
    ],
    benefits: [
      "A clearer expression of your offer",
      "A consistent experience across devices",
      "A focused path to enquiry or conversion",
      "A website that is easier to maintain",
    ],
    keyFeatures: [
      "Responsive design",
      "Security",
      "Performance",
      "SEO foundations",
      "API integration",
    ],
    comparison: [
      { title: "Flexibility", custom: "Designed around your exact journeys, content, and operational needs.", template: "Limited by the theme's structure and available settings." },
      { title: "Scalability", custom: "New pages and workflows can be added with a deliberate architecture.", template: "Growth may require plugins, workarounds, or a rebuild." },
      { title: "Ownership", custom: "You retain control of the code, design system, and future direction.", template: "The theme and platform rules can limit long-term control." },
      { title: "Performance", custom: "The implementation can stay focused and avoid unnecessary features.", template: "Bundled code and plugins can add avoidable weight." },
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB"],
    process: [
      { title: "Discovery", description: "Clarify goals, users, content, constraints, and the decisions that shape the build." },
      { title: "UI/UX", description: "Define page hierarchy, interaction patterns, and responsive interface direction." },
      { title: "Development", description: "Build the agreed experience with focused components and maintainable code." },
      { title: "Testing", description: "Review responsive layouts, accessibility basics, integrations, and key journeys." },
      { title: "Deployment", description: "Prepare the release, hosting handoff, monitoring, and next improvements." },
    ],
    industries: ["Healthcare", "Real estate", "Education", "Retail", "Professional services"],
    faqs: [
      { question: "How much does a custom website cost?", answer: "Cost depends on the page scope, interface complexity, integrations, content work, and operational requirements. We outline the agreed scope before estimating." },
      { question: "How long does development take?", answer: "Timing depends on scope, content readiness, feedback cycles, and dependencies. A practical milestone plan is agreed after discovery." },
      { question: "Who owns the website?", answer: "Ownership and handoff responsibilities are agreed before the project begins, including source code, design files, and account access." },
      { question: "Do you provide maintenance?", answer: "Maintenance and future improvements can be discussed as ongoing support or a separate planned phase." },
      { question: "Can a custom website scale?", answer: "Yes. The architecture and content model can be planned for later pages, integrations, and workflows without assuming every future requirement at launch." },
    ],
    relatedSlugs: ["wordpress-development", "website-redesign", "ecommerce-development"],
    icon: Globe2,
    heroImage:
      "/images/services/website-development/custom-website-development.jpg",
    heroImageAlt:
      "A web developer working on a custom website interface at a desk",
    heroLayout: "full",
    portfolioSlugs: ["connected-business-systems"],
  },
  {
    slug: "wordpress-development",
    name: "WordPress Development",
    category: "website-development",
    seoTitle: "WordPress Development Services | CoefficientSoft",
    seoDescription:
      "Build and improve WordPress websites with thoughtful page structure, responsive themes, content workflows, and practical maintenance considerations.",
    h1: "WordPress Development",
    intro:
      "A flexible WordPress website built for clear publishing, practical editing, and long-term usability.",
    overviewHeading:
      "Why WordPress can be a practical publishing platform",
    overview:
      "We plan WordPress themes and content workflows around your team, then build and test the pages, components, and integrations needed for a dependable publishing experience.",
    solutions: [
      { title: "Custom theme development", description: "Create a visual system and component library tailored to your content." },
      { title: "Editor-friendly content", description: "Shape reusable blocks and page controls for easier day-to-day publishing." },
      { title: "Plugin and integration review", description: "Select and configure only the plugins and connections needed for the agreed scope." },
    ],
    benefits: [
      "Straightforward content publishing",
      "A responsive, branded interface",
      "A more controlled plugin footprint",
      "A foundation suitable for future updates",
    ],
    technologies: ["WordPress", "PHP", "Block Editor", "MySQL"],
    process: [
      { title: "Audit", description: "Review goals, content, current setup, and plugin dependencies." },
      { title: "Plan", description: "Define templates, editing workflows, and required integrations." },
      { title: "Build", description: "Implement the theme, components, and content controls." },
      { title: "Validate", description: "Test editing, responsive layouts, performance, and release readiness." },
    ],
    industries: ["Publishing", "Professional services", "Nonprofits"],
    faqs: [
      { question: "Can you redesign an existing WordPress site?", answer: "Yes. We can review the current theme, content, plugins, and publishing needs before recommending a focused redesign or rebuild." },
      { question: "Do you use page builders?", answer: "We use a builder only when it fits the editing workflow and maintenance goals. Custom blocks or themes may be more suitable for other projects." },
      { question: "Can WordPress be connected to other tools?", answer: "WordPress can be connected to selected services through integrations, APIs, forms, or CRM workflows where the scope requires it." },
    ],
    relatedSlugs: ["custom-website-development", "website-redesign", "seo"],
    icon: Globe2,
    brandAsset: "/icons/brands/wordpress.svg",
    heroImage:
      "/images/services/website-development/wordpress-development.jpg",
    heroImageAlt:
      "A team reviewing a WordPress website on a laptop",
    heroLayout: "full",
    portfolioSlugs: ["connected-business-systems"],
  },
  {
    slug: "shopify-development",
    name: "Shopify Development",
    category: "website-development",
    seoTitle: "Shopify Development Services | CoefficientSoft",
    seoDescription:
      "Create and improve Shopify storefronts with clear merchandising, responsive themes, useful product journeys, and practical e-commerce integrations.",
    h1: "Shopify Development",
    intro:
      "A Shopify storefront designed to make products easy to understand, browse, and purchase.",
    overviewHeading:
      "Why Shopify is a practical foundation for an online store",
    overview:
      "We shape Shopify themes, collection experiences, and product journeys around your catalog and operations, with attention to responsive behavior and maintainable configuration.",
    solutions: [
      { title: "Theme customization", description: "Adapt the storefront design and reusable components to your brand and catalog." },
      { title: "Product journey", description: "Clarify collection, product, cart, and checkout paths." },
      { title: "Store integrations", description: "Connect selected apps, workflows, or systems where they support the agreed operation." },
    ],
    benefits: [
      "A clearer product presentation",
      "Consistent mobile shopping behavior",
      "A more manageable storefront structure",
      "Focused integrations for the store",
    ],
    technologies: ["Shopify", "Liquid", "JavaScript", "Shopify APIs"],
    process: [
      { title: "Understand", description: "Review catalog, audience, merchandising, and store operations." },
      { title: "Map", description: "Define key shopping journeys and theme requirements." },
      { title: "Build", description: "Implement and configure the storefront experience." },
      { title: "Test", description: "Review responsive layouts, product flows, and release readiness." },
    ],
    industries: ["Retail", "Consumer products", "D2C brands"],
    faqs: [
      { question: "Can you customize a Shopify theme?", answer: "Yes. We can adapt an existing theme or build focused custom sections around the store's content and merchandising needs." },
      { question: "Can you migrate an existing store to Shopify?", answer: "Migration scope depends on products, customers, content, integrations, and the source platform. We can assess the required work before planning it." },
      { question: "Do you recommend specific Shopify apps?", answer: "App recommendations are based on the actual requirement, maintenance burden, and fit with the store rather than a fixed app stack." },
    ],
    relatedSlugs: ["ecommerce-development", "ecommerce-marketing", "conversion-rate-optimization"],
    icon: ShoppingBag,
    brandAsset: "/icons/brands/shopify.svg",
    heroImage:
      "/images/services/website-development/shopify-development.jpg",
    heroImageAlt:
      "A customer completing a secure online shopping purchase",
    heroLayout: "full",
    portfolioSlugs: ["connected-business-systems"],
  },
  {
    slug: "wix-development",
    name: "Wix Development",
    category: "website-development",
    seoTitle: "Wix Website Development Services | CoefficientSoft",
    seoDescription:
      "Design and build responsive Wix websites with clear content, structured pages, practical editor controls, and useful integrations.",
    h1: "Wix Development",
    intro:
      "A polished Wix website that balances visual flexibility with a practical editing experience.",
    overviewHeading:
      "Why Wix can be a sensible choice for a focused business website",
    overview:
      "We plan and build Wix pages around the way your audience arrives, reads, and acts, while keeping common content updates understandable for your team.",
    solutions: [
      { title: "Responsive Wix design", description: "Create a consistent visual experience across desktop and mobile layouts." },
      { title: "Content structure", description: "Organize pages and reusable sections around clear audience needs." },
      { title: "Useful integrations", description: "Connect forms, bookings, analytics, or selected third-party tools where appropriate." },
    ],
    benefits: [
      "A professional visual presentation",
      "Simple access to common editing tasks",
      "Responsive page behavior",
      "A practical path to launch",
    ],
    technologies: ["Wix", "Wix Editor", "Velo", "Analytics"],
    process: [
      { title: "Define", description: "Clarify goals, page scope, content, and editing expectations." },
      { title: "Structure", description: "Plan pages, navigation, and repeatable sections." },
      { title: "Build", description: "Create the responsive Wix experience and configure integrations." },
      { title: "Review", description: "Check key journeys, mobile layouts, and publishing readiness." },
    ],
    industries: ["Small businesses", "Creative services", "Local services"],
    faqs: [
      { question: "Can you improve an existing Wix website?", answer: "Yes. We can review the current structure and design, then recommend focused improvements or a more complete rebuild." },
      { question: "Can Wix support custom functionality?", answer: "Selected custom behavior can be developed with Wix capabilities, including Velo where the requirement fits the platform." },
      { question: "Will I be able to edit the site?", answer: "We design the page structure and editor controls around the updates your team expects to make." },
    ],
    relatedSlugs: ["custom-website-development", "website-redesign", "local-seo"],
    icon: AppWindow,
    brandAsset: "/icons/brands/wix.svg",
    heroImage:
      "/images/services/website-development/wix-development.jpg",
    heroImageAlt:
      "A designer reviewing a polished website layout on a large monitor",
    heroLayout: "full",
    portfolioSlugs: ["connected-business-systems"],
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    category: "website-development",
    seoTitle: "E-commerce Website Development | CoefficientSoft",
    seoDescription:
      "Develop an e-commerce website around product discovery, cart, checkout, operations, and integrations that support a clear online shopping journey.",
    h1: "E-commerce Development",
    intro:
      "An online store built around your products, customers, and day-to-day commerce operations.",
    overviewHeading:
      "Why your e-commerce experience needs a connected foundation",
    overview:
      "We plan and build e-commerce experiences from product discovery through checkout, connecting the storefront with the selected platform, payment, fulfillment, and business workflows.",
    solutions: [
      { title: "Storefront design", description: "Create clear category, product, and campaign experiences." },
      { title: "Commerce workflow", description: "Shape cart, checkout, account, and order journeys around real needs." },
      { title: "Operational integration", description: "Connect relevant inventory, fulfillment, payment, or business systems." },
    ],
    benefits: [
      "A clearer path from discovery to purchase",
      "Consistent shopping behavior across devices",
      "A more manageable operational workflow",
      "A foundation for ongoing merchandising",
    ],
    technologies: ["Shopify", "WooCommerce", "Next.js", "Payment APIs"],
    process: [
      { title: "Assess", description: "Review catalog, audience, fulfillment, and platform constraints." },
      { title: "Design", description: "Map the shopping journey and define storefront requirements." },
      { title: "Build", description: "Implement storefront, commerce, and selected integrations." },
      { title: "Validate", description: "Test key transactions, responsive layouts, and operational handoffs." },
    ],
    industries: ["Retail", "Consumer goods", "Specialist products"],
    faqs: [
      { question: "Which e-commerce platform should we use?", answer: "The right platform depends on catalog complexity, operational needs, integrations, editing expectations, and budget. We can compare suitable options." },
      { question: "Can you connect inventory or fulfillment tools?", answer: "Selected inventory, fulfillment, payment, and business tools can be connected through supported integrations or APIs." },
      { question: "Can you improve an existing store?", answer: "Yes. We can review the existing storefront, shopping journeys, and operations before recommending improvements or a rebuild." },
    ],
    relatedSlugs: ["shopify-development", "ecommerce-marketing", "conversion-rate-optimization"],
    icon: ShoppingBag,
    heroImage:
      "/images/services/website-development/ecommerce-development.jpg",
    heroImageAlt:
      "A customer using a card to complete an online purchase",
    heroLayout: "full",
    portfolioSlugs: ["connected-business-systems"],
  },
  {
    slug: "website-redesign",
    name: "Website Redesign",
    category: "website-development",
    seoTitle: "Website Redesign Services | CoefficientSoft",
    seoDescription:
      "Refresh an existing website with clearer content, a modern responsive interface, improved journeys, and a practical migration plan.",
    h1: "Website Redesign",
    intro:
      "A considered redesign that improves clarity and usability without losing the useful parts of your current website.",
    overviewHeading:
      "Why a thoughtful redesign can unlock an existing website",
    overview:
      "We review the existing website, identify what should remain, and redesign the structure, interface, and key journeys around current audience and business needs.",
    solutions: [
      { title: "Content and structure audit", description: "Identify useful content, gaps, duplication, and navigation issues." },
      { title: "Interface refresh", description: "Create a modern, responsive visual system aligned with the current brand." },
      { title: "Migration planning", description: "Plan content, redirects, and technical handoffs to reduce avoidable disruption." },
    ],
    benefits: [
      "A clearer presentation of your offer",
      "Improved navigation and content hierarchy",
      "A responsive modern interface",
      "A planned transition from the existing site",
    ],
    technologies: ["Next.js", "React", "CMS Platforms", "Analytics"],
    process: [
      { title: "Audit", description: "Review current content, analytics, navigation, and technical constraints." },
      { title: "Prioritize", description: "Agree what to preserve, improve, or replace." },
      { title: "Redesign", description: "Create and build the new structure and responsive interface." },
      { title: "Migrate", description: "Move content, configure redirects, test, and prepare the release." },
    ],
    industries: ["Professional services", "Education", "Small businesses"],
    faqs: [
      { question: "Do we need to rebuild everything?", answer: "Not necessarily. A redesign can retain useful content and technical elements while improving the parts that limit clarity or usability." },
      { question: "What happens to existing URLs?", answer: "The migration plan can include redirect mapping so important existing URLs are handled deliberately." },
      { question: "Can a redesign improve search visibility?", answer: "A redesign can address structural and technical issues, but search visibility depends on many factors and should be managed with a measured plan." },
    ],
    relatedSlugs: ["custom-website-development", "wordpress-development", "seo"],
    icon: RefreshCw,
    heroImage:
      "/images/services/website-development/website-redesign.jpg",
    heroImageAlt:
      "A designer reviewing website layouts and interface details",
    heroLayout: "full",
    portfolioSlugs: ["connected-business-systems"],
  },
];
