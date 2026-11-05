import { siteImages, type SiteImage } from "./site-images";

export type ProjectCategory =
  | "Websites"
  | "E-commerce"
  | "SaaS & Software"
  | "Mobile Apps"
  | "Branding & Creative"
  | "Digital Marketing";

export type Project = {
  id: string;
  slug: string;
  title: string;
  industry: string;
  category: ProjectCategory;
  description: string;
  thumbnail: SiteImage;
  gallery: SiteImage[];
  technologies: string[];
  liveUrl: string | null;
  featured: boolean;
  projectType: "Demonstration";
};

export const projectCategories: Array<ProjectCategory | "All Projects"> = [
  "All Projects",
  "Websites",
  "E-commerce",
  "SaaS & Software",
  "Mobile Apps",
  "Branding & Creative",
  "Digital Marketing",
];

export const projects: Project[] = [
  {
    id: "product-interface-concept",
    slug: "product-interface-concept",
    title: "Digital Product Interface",
    industry: "Demonstration",
    category: "SaaS & Software",
    description:
      "An illustrative interface concept showing how a digital product can bring key workflows into one considered experience.",
    thumbnail: siteImages.productPortfolioConcept,
    gallery: [siteImages.productPortfolioConcept],
    technologies: [],
    liveUrl: null,
    featured: true,
    projectType: "Demonstration",
  },
  {
    id: "connected-business-systems",
    slug: "connected-business-systems",
    title: "Connected Business Systems",
    industry: "Demonstration",
    category: "Websites",
    description:
      "A visual concept for connected business tools, presenting operational information through a clear digital experience.",
    thumbnail: siteImages.systemsPortfolioConcept,
    gallery: [siteImages.systemsPortfolioConcept],
    technologies: [],
    liveUrl: null,
    featured: true,
    projectType: "Demonstration",
  },
  {
    id: "digital-campaign-concept",
    slug: "digital-campaign-concept",
    title: "Digital Campaign Concept",
    industry: "Demonstration",
    category: "Digital Marketing",
    description:
      "A speculative art-direction concept exploring a bold campaign message across a hero visual and mobile social format.",
    thumbnail: siteImages.campaignConcept,
    gallery: [siteImages.campaignConcept],
    technologies: [],
    liveUrl: null,
    featured: true,
    projectType: "Demonstration",
  },
  {
    id: "mobile-product-concept",
    slug: "mobile-product-concept",
    title: "Mobile Product Experience",
    industry: "Demonstration",
    category: "Mobile Apps",
    description:
      "A visual concept for a responsive product experience across desktop and mobile interfaces.",
    thumbnail: siteImages.mobilePortfolioConcept,
    gallery: [siteImages.mobilePortfolioConcept],
    technologies: [],
    liveUrl: null,
    featured: false,
    projectType: "Demonstration",
  },
];