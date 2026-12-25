import type { Metadata } from "next";
import { MemeMaker } from "@/components/meme-maker";

export const metadata: Metadata = {
  title: "Bangla meme maker · Himel Fun World",
  description: "Create a bilingual meme with custom text, emoji and colors, then download PNG, JPG or a short silent WebM animation.",
  alternates: { canonical: "/tools/meme-maker" },
};

export default function MemeMakerPage() {
  return <MemeMaker />;
}
