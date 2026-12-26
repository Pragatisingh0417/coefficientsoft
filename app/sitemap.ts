
import type { MetadataRoute } from "next";
import { projects } from "./data/projects";
import { allServices } from "./data/service-config";
import { siteConfig } from "./data/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/technology",
    "/growth",
    "/portfolio",
    "/services",
    ...allServices.map(({ slug }) => `/services/${slug}`),
    "/about",
    "/careers",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    ...projects.map(({ slug }) => `/portfolio/${slug}`),
  ];

  return paths.map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/portfolio/") ? 0.6 : 0.8,
  }));
}
