import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Wedding and invitation card maker · Himel Fun World",
  description: "Create a custom 1080×1350 wedding or event invitation with PNG, JPG, silent animated WebM or native Print / Save PDF export.",
  alternates: languageAlternates("/tools/invitation-maker"),
};

export default function InvitationMakerPage() {
  return <SocialCardMaker initialPreset="invitation-card" variant="invitation" />;
}
