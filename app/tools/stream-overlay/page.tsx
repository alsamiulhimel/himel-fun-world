import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Live-stream overlay maker · Himel Fun World",
  description: "Design a 1920×1080 live-stream overlay with editable content and a transparent PNG background.",
};

export default function StreamOverlayPage() {
  return <SocialCardMaker initialPreset="stream-overlay" variant="stream" />;
}
