import type { MetadataRoute } from "next";
import { publishedProjects } from "@/data/projects";
import { SITE_URL } from "@/data/site";

// The hiring path only: five pages and the five published case studies.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/work", "/about", "/resume", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const projectRoutes = publishedProjects.map((p) => ({
    url: `${SITE_URL}/work/${p.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
