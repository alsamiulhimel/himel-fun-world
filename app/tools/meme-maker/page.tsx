import type { Metadata } from "next";
import { MemeMaker } from "@/components/meme-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Bangla meme maker · Himel Fun World",
  description: "Create a bilingual 1080×1080 meme with custom text, emoji and colors, five browser-local snapshots with confirmed restore, PNG/JPG, a short silent WebM animation, or native Print / Save PDF export.",
  alternates: languageAlternates("/tools/meme-maker"),
};

export default function MemeMakerPage() {
  return <MemeMaker />;
}
