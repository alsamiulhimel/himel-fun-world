import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Certificate maker · Himel Fun World",
  description: "Design a custom A4-landscape certificate with editable text, emoji and colors.",
};

export default function CertificateMakerPage() {
  return <SocialCardMaker initialPreset="certificate" variant="certificate" />;
}
