import type { Metadata } from "next";
import { FaqView } from "@/components/faq-view";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Frequently asked questions · Himel Fun World",
  description: "Bilingual answers about accounts, local processing, exports, offline use, browser storage and local game scores in Himel Fun World.",
  alternates: languageAlternates("/tools/faq"),
};

export default function FaqPage() {
  return <FaqView />;
}
