import type { Metadata } from "next";
import { TemplatesView } from "@/components/templates-view";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = { title: "Poster templates · Himel Fun World", description: "Browse funny, festive and social media poster templates in Bangla and English.", alternates: languageAlternates("/templates") };

export default function TemplatesPage() {
  return <TemplatesView />;
}
