import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Infographic maker · Himel Fun World",
  description: "Design a custom 1080×1920 infographic poster and download it as PNG or JPG.",
};

export default function InfographicPage() {
  return <SocialCardMaker initialPreset="infographic" variant="infographic" />;
}
