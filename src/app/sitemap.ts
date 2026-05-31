import type { MetadataRoute } from "next";

import { getProjects } from "@/lib/portfolio";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const projectRoutes = getProjects().map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: new Date()
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date()
    },
    {
      url: `${siteUrl}/portfolio`,
      lastModified: new Date()
    },
    ...projectRoutes
  ];
}
