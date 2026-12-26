import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "CV maker · Himel Fun World",
  description: "Create an A4-portrait CV with editable profile, summary, skills, experience and education, plus PNG/JPG, silent animated WebM and native Print / Save PDF export.",
  alternates: languageAlternates("/tools/cv-maker"),
};

export default function CvMakerPage() {
  return <SocialCardMaker initialPreset="cv" variant="cv" />;
}
