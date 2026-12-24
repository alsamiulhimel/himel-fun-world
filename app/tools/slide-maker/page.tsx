import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Slide maker · Himel Fun World",
  description: "Design a custom 1920×1080 slide and download it as PNG or JPG.",
};

export default function SlideMakerPage() {
  return <SocialCardMaker initialPreset="slide" variant="slide" />;
}
