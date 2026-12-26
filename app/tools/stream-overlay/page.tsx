import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Live-stream overlay maker · Himel Fun World",
  description: "Design a 1920×1080 live-stream overlay with transparent PNG export, preview-only safe-zone guides and an optional reduced-motion-aware animated preview.",
  alternates: languageAlternates("/tools/stream-overlay"),
};

export default function StreamOverlayPage() {
  return <SocialCardMaker initialPreset="stream-overlay" variant="stream" />;
}
