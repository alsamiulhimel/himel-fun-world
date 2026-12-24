import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Live-stream overlay maker · Himel Fun World",
  description: "Design a custom 1920×1080 live-stream overlay with editable text, emoji and colors.",
};

export default function StreamOverlayPage() {
  return <SocialCardMaker initialPreset="stream-overlay" variant="stream" />;
}
