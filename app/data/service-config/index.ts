import { Globe2, Megaphone, ServerCog, Smartphone } from "lucide-react";
import { digitalMarketingServices } from "./digital-marketing";
import { mobileAppDevelopmentServices } from "./mobile-app-development";
import { softwareDevelopmentServices } from "./software-development";
import type {
  ServiceCategory,
  ServiceCategoryId,
  ServiceConfig,
} from "./types";
import { websiteDevelopmentServices } from "./website-development";

export const serviceCategories: ServiceCategory[] = [
  {
    id: "website-development",
    name: "Website Development",
    description: "Custom websites, CMS platforms, storefronts, and redesigns.",
    icon: Globe2,
    services: websiteDevelopmentServices,
  },
  {
    id: "software-development",
    name: "Software Development",
    description: "Custom applications, SaaS products, and API integrations.",
    icon: ServerCog,
    services: softwareDevelopmentServices,
  },
  {
    id: "mobile-app-development",
    name: "Mobile App Development",
    description: "Native Android, iOS, and shared cross-platform apps.",
    icon: Smartphone,
    services: mobileAppDevelopmentServices,
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    description: "Search, paid media, content, creative, and lifecycle growth.",
    icon: Megaphone,
    services: digitalMarketingServices,
  },
];

export const allServices: ServiceConfig[] = serviceCategories.flatMap(
  ({ services }) => services
);

export function getServiceBySlug(slug: string) {
  return allServices.find((service) => service.slug === slug);
}

export function getRelatedServices(service: ServiceConfig) {
  return service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceConfig => Boolean(item));
}

export function getCategoryById(id: ServiceCategoryId) {
  return serviceCategories.find((category) => category.id === id);
}

const legacyServiceOptions = [
  "Website Development",
  "E-commerce Development",
  "SaaS Development",
  "Mobile App Development",
  "AI & Business Automation",
  "CRM & ERP Solutions",
  "API & Third-Party Integrations",
  "Custom Software & Integrations",
  "Digital Marketing",
  "Search Engine Optimization",
  "Google Ads & Meta Ads",
  "Social Media Management",
  "Content Creation",
  "Reels & Video Production",
  "Branding & Graphic Design",
  "Lead Generation",
  "Digital Marketing & Advertising",
  "SaaS & Software Products",
  "Career Counselling",
  "Not sure yet",
];

export const serviceOptions = Array.from(
  new Set([...allServices.map(({ name }) => name), ...legacyServiceOptions])
);

export type { ServiceCategory, ServiceCategoryId, ServiceConfig } from "./types";
