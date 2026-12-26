import type { Metadata } from "next";
import { MemeMaker } from "@/components/meme-maker";

export const metadata: Metadata = {
  title: "Bangla meme maker · Himel Fun World",
  description: "Create a bilingual 1080×1080 meme with custom text, emoji and colors, then download PNG, JPG or a short silent WebM animation, or use native Print / Save PDF export.",
  alternates: { canonical: "/tools/meme-maker" },
};

export default function MemeMakerPage() {
  return <MemeMaker />;
}
