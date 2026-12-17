import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1 },
    ...projects.map((project) => ({ url: `${site.url}/projects/${project.slug}/`, priority: 0.8 })),
  ];
}
