import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "T-shirt designer · Himel Fun World",
  description: "Create a custom 1200×1600 T-shirt print design with PNG, JPG, silent animated WebM or native Print / Save PDF export.",
  alternates: languageAlternates("/tools/t-shirt-design"),
};

export default function TShirtDesignPage() {
  return <SocialCardMaker initialPreset="t-shirt" variant="tshirt" />;
}
