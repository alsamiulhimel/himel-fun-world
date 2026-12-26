import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "YouTube thumbnail maker · Himel Fun World",
  description: "Create a custom 1280×720 YouTube thumbnail with PNG, JPG, silent animated WebM or native Print / Save PDF export.",
  alternates: { canonical: "/tools/youtube-thumbnail" },
};

export default function YouTubeThumbnailPage() {
  return <SocialCardMaker initialPreset="youtube-thumbnail" variant="thumbnail" />;
}
