import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Certificate maker · Himel Fun World",
  description: "Design an A4-landscape certificate with PNG export and native Print / Save PDF support.",
  alternates: { canonical: "/tools/certificate-maker" },
};

export default function CertificateMakerPage() {
  return <SocialCardMaker initialPreset="certificate" variant="certificate" />;
}
