import type { Metadata } from "next";
import { BrandKit } from "@/components/brand-kit";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Local brand kit · Himel Fun World",
  description: "Save a reusable brand name, color palette and font pairing, then export CSS or JSON locally.",
  alternates: languageAlternates("/tools/brand-kit"),
};

export default function BrandKitPage() {
  return <BrandKit />;
}
