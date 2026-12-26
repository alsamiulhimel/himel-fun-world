import type { Metadata } from "next";
import { FontPairing } from "@/components/font-pairing";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Font pairing and Bangla fonts · Himel Fun World",
  description: "Preview system-font pairings for headings, body text and Bangla designs, then copy the CSS.",
  alternates: languageAlternates("/tools/font-pairing"),
};

export default function FontPairingPage() {
  return <FontPairing />;
}
