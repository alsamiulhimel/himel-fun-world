import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Infographic maker · Himel Fun World",
  description: "Design a 1080×1920 infographic with a validated three-point vertical bar, horizontal bar, line, lollipop, dot plot, step, combo or funnel chart, paste-only CSV import and PNG, JPG, silent animated WebM or native Print / Save PDF export.",
  alternates: languageAlternates("/tools/infographic"),
};

export default function InfographicPage() {
  return <SocialCardMaker initialPreset="infographic" variant="infographic" />;
}
