import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin(process.env.APP_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL);
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/dashboard", "/developers/keys", "/login", "/register"],
    },
    sitemap: new URL("/sitemap.xml", `${origin}/`).toString(),
    host: origin,
  };
}
