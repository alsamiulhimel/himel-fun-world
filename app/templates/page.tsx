import type { Metadata } from "next";
import { TemplatesView } from "@/components/templates-view";

export const metadata: Metadata = { title: "Poster templates · Himel Fun World", description: "Browse funny, festive and social media poster templates in Bangla and English.", alternates: { canonical: "/templates" } };

export default function TemplatesPage() {
  return <TemplatesView />;
}
