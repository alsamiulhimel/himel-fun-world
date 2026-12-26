import type { Metadata } from "next";
import { QrMaker } from "@/components/qr-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "QR code maker · Himel Fun World",
  description: "Create and download a QR code for a link or text locally in your browser, then use Print / Save PDF for one A4 portrait page with only the QR image.",
  alternates: languageAlternates("/tools/qr-maker"),
};

export default function QrMakerPage() {
  return <QrMaker />;
}
