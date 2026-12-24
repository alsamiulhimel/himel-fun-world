import type { Metadata } from "next";
import { QrMaker } from "@/components/qr-maker";

export const metadata: Metadata = {
  title: "QR code maker · Himel Fun World",
  description: "Create and download a QR code for a link or text locally in your browser.",
  alternates: { canonical: "/tools/qr-maker" },
};

export default function QrMakerPage() {
  return <QrMaker />;
}
