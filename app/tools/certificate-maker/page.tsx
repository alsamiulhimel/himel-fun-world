import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Certificate maker · Himel Fun World",
  description: "Design an A4-landscape certificate with PNG/JPG, silent animated WebM and native Print / Save PDF export.",
  alternates: { canonical: "/tools/certificate-maker" },
};

export default function CertificateMakerPage() {
  return <SocialCardMaker initialPreset="certificate" variant="certificate" />;
}
