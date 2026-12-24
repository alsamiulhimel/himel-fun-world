import type { Metadata } from "next";
import { InvoiceMaker } from "@/components/invoice-maker";

export const metadata: Metadata = {
  title: "Invoice maker · Himel Fun World",
  description: "Create an A4-portrait invoice with editable parties, validated line items and automatic BDT totals, then download PNG/JPG or use Print / Save PDF.",
  alternates: { canonical: "/tools/invoice-maker" },
};

export default function InvoiceMakerPage() {
  return <InvoiceMaker />;
}
