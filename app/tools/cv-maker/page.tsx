import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "CV maker · Himel Fun World",
  description: "Create an A4-portrait CV with editable name, role, contact and professional summary, then download PNG/JPG or use native Print / Save PDF.",
  alternates: { canonical: "/tools/cv-maker" },
};

export default function CvMakerPage() {
  return <SocialCardMaker initialPreset="cv" variant="cv" />;
}
