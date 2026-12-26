import type { Metadata } from "next";
import { EmiCalculator } from "@/components/emi-calculator";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Loan and EMI calculator · Himel Fun World",
  description: "Calculate reducing-balance EMI, total interest and total loan payment locally.",
  alternates: languageAlternates("/tools/emi-calculator"),
};

export default function EmiCalculatorPage() {
  return <EmiCalculator />;
}
