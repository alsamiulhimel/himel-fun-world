import type { Metadata } from "next";
import { CaptionGenerator } from "@/components/caption-generator";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Bangla caption and hashtag generator · Himel Fun World",
  description: "Generate bilingual social captions and platform-specific hashtags locally.",
  alternates: languageAlternates("/tools/caption-generator"),
};

export default function CaptionGeneratorPage() {
  return <CaptionGenerator />;
}
