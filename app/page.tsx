import { HomeView } from "@/components/home-view";
import { serializeJsonLd, siteOrigin, websiteJsonLd } from "@/lib/seo";

export default function HomePage() {
  const structuredData = serializeJsonLd(websiteJsonLd(siteOrigin(process.env.APP_URL)));
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} /><HomeView /></>;
}
