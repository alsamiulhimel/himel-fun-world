import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Eid card maker · Himel Fun World",
  description: "Create a custom 1080×1350 Eid greeting card and download it as PNG or JPG.",
  alternates: { canonical: "/tools/eid-card" },
};

export default function EidCardPage() {
  return <SocialCardMaker initialPreset="eid-card" variant="eid" />;
}
