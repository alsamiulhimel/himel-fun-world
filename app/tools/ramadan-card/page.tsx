import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Ramadan card maker · Himel Fun World",
  description: "Create a custom 1080×1350 Ramadan greeting card with PNG, JPG, silent animated WebM or native Print / Save PDF export.",
  alternates: languageAlternates("/tools/ramadan-card"),
};

export default function RamadanCardPage() {
  return <SocialCardMaker initialPreset="ramadan-card" variant="ramadan" />;
}
