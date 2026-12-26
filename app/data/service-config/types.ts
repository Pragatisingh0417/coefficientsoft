import type { LucideIcon } from "lucide-react";

export type ServiceCategoryId =
  | "website-development"
  | "software-development"
  | "mobile-app-development"
  | "digital-marketing";

export type ServiceCategory = {
  id: ServiceCategoryId;
  name: string;
  description: string;
  icon: LucideIcon;
  services: ServiceConfig[];
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceComparison = {
  title: string;
  custom: string;
  template: string;
};

export type ServiceFeature = {
  title: string;
  description: string;
};

export type OperationComparison = {
  traditional: {
    title: string;
    image: string;
    imageAlt: string;
    items: string[];
  };

  smart: {
    title: string;
    image: string;
    imageAlt: string;
    items: string[];
  };

};

export type ArchitectureDiagram = {
  organizations: string[];
  platformTitle: string;
  platformDescription: string;
  nodes: string[];
};

export type IntegrationGroup = {
  title: string;
  items: Array<{
    name: string;
    asset: string;
  }>;
};

export type IntegrationUseCase = {
  industry: string;
  example: string;
};

export type ServiceConfig = {
  slug: string;
  name: string;
  category: ServiceCategoryId;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  overview: string;
  solutions: ServiceFeature[];
  benefits: string[];
  technologies: string[];
  process: ServiceFeature[];
  industries: string[];
  faqs: ServiceFaq[];
  keyFeatures?: string[];
  comparison?: ServiceComparison[];
  overviewHeading?: string;
  solutionsHeading?: string;
  heroImage?: string;
  heroImageAlt?: string;
  faqImage?: string;
  faqImageAlt?: string;
  heroLayout?: "split" | "full";
  heroPrimaryCta?: {
    label: string;
    href: string;
  };
  heroSecondaryCta?: {
    label: string;
    href: string;
  };
  benefitsEyebrow?: string;
  benefitsHeading?: string;
  operationsComparison?: OperationComparison;
  architecture?: ServiceFeature[];
  architectureImage?: string;
  architectureImageAlt?: string;
  architectureDiagram?: ArchitectureDiagram;
  businessModels?: ServiceFeature[];
  integrationGroups?: IntegrationGroup[];
  integrationUseCases?: IntegrationUseCase[];
  connectedDiagram?: {
    title: string;
    description: string;
    nodes: string[];
  };
  detailCards?: ServiceFeature[];
  maintenance?: ServiceFeature[];
  whyItems?: ServiceFeature[];
  industriesImage?: string;
  industriesImageAlt?: string;
  finalCta?: {
    heading: string;
    description: string;
  };
  relatedSlugs: string[];
  icon: LucideIcon;
  brandAsset?: string;
  portfolioSlugs: string[];
};
