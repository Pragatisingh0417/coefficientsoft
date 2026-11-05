import {
  AppWindow,
  Bot,
  FileText,
  Globe,
  Megaphone,
  Palette,
  PlugZap,
  Search,
  ServerCog,
  Share2,
  ShoppingBag,
  Smartphone,
  Target,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { siteImages, type SiteImage } from "./site-images";

export type DivisionService = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  icon: LucideIcon;
  image: SiteImage;
};

export const technologyServices: DivisionService[] = [
  {
    id: "website-development",
    title: "Website Development",
    summary: "Clear, responsive websites designed around the people they need to serve.",
    detail:
      "Plan and build business websites, landing pages, and web applications with thoughtful content structure, accessible interactions, and maintainable foundations.",
    icon: Globe,
    image: siteImages.servicesWebsite,
  },
  {
    id: "ecommerce-development",
    title: "E-commerce Development",
    summary: "Online stores and commerce journeys shaped around your products and operations.",
    detail:
      "Create or improve online shopping experiences, from product discovery through checkout, with attention to usability, integrations, and day-to-day operations.",
    icon: ShoppingBag,
    image: siteImages.technologyCommerce,
  },
  {
    id: "saas-development",
    title: "SaaS Development",
    summary: "Product thinking and engineering for useful subscription software.",
    detail:
      "Shape SaaS ideas into well-scoped product experiences, from early workflows and interface foundations to application development and release planning.",
    icon: AppWindow,
    image: siteImages.servicesSoftware,
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    summary: "Mobile experiences designed for real-world tasks and contexts.",
    detail:
      "Plan and build mobile applications around the people using them, their devices, and the essential journeys the product needs to support.",
    icon: Smartphone,
    image: siteImages.servicesMobile,
  },
  {
    id: "ai-business-automation",
    title: "AI & Business Automation",
    summary: "Explore practical ways to simplify repetitive work and connect processes.",
    detail:
      "Assess workflows for suitable automation and AI opportunities, then define and implement solutions with human oversight and clear operational boundaries.",
    icon: Bot,
    image: siteImages.technologyAutomation,
  },
  {
    id: "crm-erp-solutions",
    title: "CRM & ERP Solutions",
    summary: "Business systems that help teams manage information and workflows.",
    detail:
      "Discuss CRM and ERP configuration, extensions, and workflow improvements based on the way your teams manage customers, resources, and operations.",
    icon: ServerCog,
    image: siteImages.technologyCrm,
  },
  {
    id: "api-integrations",
    title: "API & Third-Party Integrations",
    summary: "Connect services and systems to support more coherent workflows.",
    detail:
      "Plan and implement API integrations that move information between the services your business relies on, with attention to reliability and maintainability.",
    icon: PlugZap,
    image: siteImages.technologyApi,
  },
  {
    id: "custom-software-integrations",
    title: "Custom Software & Integrations",
    summary: "Extend existing tools and reduce friction between systems.",
    detail:
      "Improve existing software, connect platforms, and build focused utilities that help everyday processes work more smoothly.",
    icon: Workflow,
    image: siteImages.technologyCustomSoftware,
  },
];

export const growthServices: DivisionService[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    summary: "A considered digital plan built around your audience and business goals.",
    detail:
      "Bring channels, content, and campaigns into a clearer marketing plan, with priorities and measures agreed to fit your context.",
    icon: Megaphone,
    image: siteImages.servicesMarketing,
  },
  {
    id: "search-engine-optimization",
    title: "Search Engine Optimization",
    summary: "Improve the structure and discoverability of your online presence.",
    detail:
      "Review technical foundations, page structure, and useful content opportunities to support organic search visibility over time.",
    icon: Search,
    image: siteImages.servicesMarketing,
  },
  {
    id: "google-meta-ads",
    title: "Google Ads & Meta Ads",
    summary: "Plan paid campaigns around an audience, offer, and defined budget.",
    detail:
      "Develop campaign structure, creative direction, and landing-page alignment for Google and Meta advertising, with reporting based on agreed goals.",
    icon: Target,
    image: siteImages.servicesMarketing,
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    summary: "Build a consistent and useful presence across relevant social channels.",
    detail:
      "Plan channel priorities, content themes, publishing rhythms, and community touchpoints that reflect your brand and available capacity.",
    icon: Share2,
    image: siteImages.aboutCollaboration,
  },
  {
    id: "content-creation",
    title: "Content Creation",
    summary: "Create clear content that helps people understand your business.",
    detail:
      "Develop content concepts and copy for your website, campaigns, and social channels, shaped around your brand voice and audience needs.",
    icon: FileText,
    image: siteImages.aboutCollaboration,
  },
  {
    id: "reels-video-production",
    title: "Reels & Video Production",
    summary: "Short-form video concepts and production for digital channels.",
    detail:
      "Plan, produce, and edit short-form video content and reels for your platforms, with scope and production requirements agreed in advance.",
    icon: Video,
    image: siteImages.careersLearning,
  },
  {
    id: "branding-graphic-design",
    title: "Branding & Graphic Design",
    summary: "Visual foundations and creative assets for a coherent brand presence.",
    detail:
      "Develop or refine visual identity elements and campaign graphics so your brand communicates consistently across its digital touchpoints.",
    icon: Palette,
    image: siteImages.aboutCollaboration,
  },
  {
    id: "lead-generation",
    title: "Lead Generation",
    summary: "Make the path from discovery to enquiry clearer and easier to follow.",
    detail:
      "Review the audience journey, offer, landing pages, and follow-up process to identify practical ways to support qualified enquiries.",
    icon: PlugZap,
    image: siteImages.servicesMarketing,
  },
] as const;

export const allDivisionServices = [...technologyServices, ...growthServices];

export const serviceOptions = [
  ...allDivisionServices.map(({ title }) => title),
  "Digital Marketing & Advertising",
  "SaaS & Software Products",
  "Career Counselling",
  "Not sure yet",
];