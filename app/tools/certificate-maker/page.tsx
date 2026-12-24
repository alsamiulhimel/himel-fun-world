import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Certificate maker · Himel Fun World",
  description: "Design an A4-landscape certificate with PNG export and native Print / Save PDF support.",
};

export default function CertificateMakerPage() {
  return <SocialCardMaker initialPreset="certificate" variant="certificate" />;
}
