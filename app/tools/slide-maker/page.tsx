import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Slide maker · Himel Fun World",
  description: "Design a 1920×1080 multi-slide deck with PNG, JPG, versioned slide-deck JSON and selected-slide Print / Save PDF export; whole-deck PDF export is not included.",
  alternates: { canonical: "/tools/slide-maker" },
};

export default function SlideMakerPage() {
  return <SocialCardMaker initialPreset="slide" variant="slide" />;
}
