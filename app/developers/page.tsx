import type { Metadata } from "next";
import { DevelopersView } from "@/components/developers-view";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Developer API · Himel Fun World",
  description: "Read-only versioned API documentation for public Himel Fun World poster templates.",
  alternates: languageAlternates("/developers"),
};

export default function DevelopersPage() {
  return <DevelopersView />;
}
