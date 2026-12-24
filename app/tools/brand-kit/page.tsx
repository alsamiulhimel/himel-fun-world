import type { Metadata } from "next";
import { BrandKit } from "@/components/brand-kit";

export const metadata: Metadata = {
  title: "Local brand kit · Himel Fun World",
  description: "Save a reusable brand name, color palette and font pairing, then export CSS or JSON locally.",
  alternates: { canonical: "/tools/brand-kit" },
};

export default function BrandKitPage() {
  return <BrandKit />;
}
