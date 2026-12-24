import type { Metadata } from "next";
import { CaptionGenerator } from "@/components/caption-generator";

export const metadata: Metadata = {
  title: "Bangla caption and hashtag generator · Himel Fun World",
  description: "Generate bilingual social captions and platform-specific hashtags locally.",
  alternates: { canonical: "/tools/caption-generator" },
};

export default function CaptionGeneratorPage() {
  return <CaptionGenerator />;
}
