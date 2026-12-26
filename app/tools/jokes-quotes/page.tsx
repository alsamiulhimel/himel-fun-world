import type { Metadata } from "next";
import { JokesQuotes } from "@/components/jokes-quotes";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Bangla and English jokes and quotes · Himel Fun World",
  description: "Read and copy original bilingual jokes and uplifting quotes.",
  alternates: languageAlternates("/tools/jokes-quotes"),
};

export default function JokesQuotesPage() {
  return <JokesQuotes />;
}
