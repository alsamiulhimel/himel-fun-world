import type { Metadata } from "next";
import { TemplatesView } from "@/components/templates-view";

export const metadata: Metadata = { title: "Poster templates · Himel Fun World", description: "Browse funny, festive and social media poster templates in Bangla and English." };

export default function TemplatesPage() {
  return <TemplatesView />;
}
