import { projects } from "@/lib/projects";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map(({ slug }) => ({ url: `${siteConfig.url}/projects/${slug}` })),
  ];
}
