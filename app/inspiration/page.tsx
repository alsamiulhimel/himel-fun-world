import type { Metadata } from "next";
import { InspirationFeed } from "@/components/inspiration-feed";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Poster inspiration feed · Himel Fun World",
  description: "Browse original funny posters in a Pinterest-style feed and plan editable designs with a bilingual annual observance calendar.",
  alternates: languageAlternates("/inspiration"),
};

export default function InspirationPage() {
  return <InspirationFeed />;
}
