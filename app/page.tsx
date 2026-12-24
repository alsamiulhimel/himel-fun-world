import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";
import { serializeJsonLd, siteOrigin, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const structuredData = serializeJsonLd(websiteJsonLd(siteOrigin(process.env.APP_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL)));
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} /><HomeView /></>;
}
