import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Slide maker · Himel Fun World",
  description: "Design a 1920×1080 slide with PNG, JPG and versioned slide-deck JSON export.",
  alternates: { canonical: "/tools/slide-maker" },
};

export default function SlideMakerPage() {
  return <SocialCardMaker initialPreset="slide" variant="slide" />;
}
