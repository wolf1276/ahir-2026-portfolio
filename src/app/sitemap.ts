import type { MetadataRoute } from "next";
import { person, projects } from "@/data/developer-portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects", "/resume", ...projects.map((project) => `/projects/${project.slug}`)]
    .map((path) => ({ url: `${person.site}${path}` }));
}
