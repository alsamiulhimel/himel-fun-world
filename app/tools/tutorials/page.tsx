import type { Metadata } from "next";
import { TutorialsIndex } from "@/components/tutorials-index";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Courses and tutorials · Himel Fun World",
  description: "Learn the Himel Fun World editor with original bilingual step-by-step tutorials.",
  alternates: languageAlternates("/tools/tutorials"),
};

export default function TutorialsPage() {
  return <TutorialsIndex />;
}
