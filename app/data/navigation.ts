import {
  AppWindow,
  Briefcase,
  Globe,
  GraduationCap,
  Palette,
  PlugZap,
  Search,
  Share2,
  ShoppingBag,
  Smartphone,
  Target,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export type NavDropdownId = "services" | "hackathons" | "locations";

export type NavigationItem =
  | {
      kind: "link";
      label: string;
      href: string;
    }
  | {
      kind: "dropdown";
      label: string;
      id: NavDropdownId;
    }
  | {
      kind: "coming-soon";
      label: string;
    };

export type MegaMenuItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type HackathonMenuItem = {
  label: string;
  description: string;
  icon: LucideIcon;
  href?: string;
  status?: "coming-soon";
};

export type LocationGroup = {
  country: string;
  flag: string;
  description: string;
  cities: Array<{
    name: string;
    state: string;
  }>;
};

export const primaryNavigation: NavigationItem[] = [
  { kind: "link", label: "Home", href: "/" },
  { kind: "dropdown", label: "Services", id: "services" },
  { kind: "dropdown", label: "Hackathons", id: "hackathons" },
  { kind: "dropdown", label: "Locations", id: "locations" },
  { kind: "link", label: "Portfolio", href: "/portfolio" },
  { kind: "coming-soon", label: "Blog" },
  { kind: "link", label: "Careers", href: "/careers" },
  { kind: "link", label: "About", href: "/about" },
];

export const technologyMenuItems: MegaMenuItem[] = [
  {
    label: "Website Development",
    href: "/technology#website-development",
    icon: Globe,
  },
  {
    label: "E-commerce Development",
    href: "/technology#ecommerce-development",
    icon: ShoppingBag,
  },
  {
    label: "SaaS & Software",
    href: "/technology#saas-development",
    icon: AppWindow,
  },
  {
    label: "Mobile Applications",
    href: "/technology#mobile-app-development",
    icon: Smartphone,
  },
  {
    label: "API & Integrations",
    href: "/technology#api-integrations",
    icon: PlugZap,
  },
];

export const growthMenuItems: MegaMenuItem[] = [
  {
    label: "Search Engine Optimization",
    href: "/growth#search-engine-optimization",
    icon: Search,
  },
  {
    label: "Social Media Marketing",
    href: "/growth#social-media-management",
    icon: Share2,
  },
  {
    label: "Paid Advertising",
    href: "/growth#google-meta-ads",
    icon: Target,
  },
  {
    label: "Branding & Creative",
    href: "/growth#branding-graphic-design",
    icon: Palette,
  },
  {
    label: "Content & Lead Generation",
    href: "/growth#lead-generation",
    icon: PlugZap,
  },
];

export const hackathonMenuItems: HackathonMenuItem[] = [
  {
    label: "Upcoming Hackathons",
    description: "Explore challenges and competitions.",
    icon: Trophy,
    status: "coming-soon",
  },
  {
    label: "Internship Opportunities",
    description: "Discover career opportunities.",
    icon: Briefcase,
    href: "/careers#internship-application",
  },
  {
    label: "Upcoming Courses",
    description: "Build industry-ready skills.",
    icon: GraduationCap,
    status: "coming-soon",
  },
];

export const locationGroups: LocationGroup[] = [
  {
    country: "United States",
    flag: "🇺🇸",
    description: "Delivering digital solutions across the USA.",
    cities: [
      { name: "Austin", state: "Texas" },
      { name: "Dallas", state: "Texas" },
      { name: "Miami", state: "Florida" },
      { name: "Los Angeles", state: "California" },
      { name: "New York City", state: "New York" },
      { name: "Seattle", state: "Washington" },
    ],
  },
];
