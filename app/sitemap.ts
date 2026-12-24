import type { MetadataRoute } from "next";
import { publicSitePaths, siteOrigin } from "@/lib/seo";
import { templates } from "@/lib/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin(process.env.APP_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL);
  return publicSitePaths(templates.map((template) => template.id)).map((path) => ({
    url: new URL(path, `${origin}/`).toString(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : path === "/templates" || path === "/tools" ? 0.9 : path.startsWith("/tools/") ? 0.8 : 0.7,
  }));
}
