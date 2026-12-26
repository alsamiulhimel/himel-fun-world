import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Slide maker · Himel Fun World",
  description: "Design a 1920×1080 multi-slide deck with PNG, JPG, versioned slide-deck JSON, selected-slide silent WebM and Print / Save PDF, plus whole-deck Print / Save PDF; whole-deck video export is not included.",
  alternates: languageAlternates("/tools/slide-maker"),
};

export default function SlideMakerPage() {
  return <SocialCardMaker initialPreset="slide" variant="slide" />;
}
