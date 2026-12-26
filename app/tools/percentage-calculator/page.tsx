import type { Metadata } from "next";
import { PercentageCalculator } from "@/components/percentage-calculator";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Percentage calculator · Himel Fun World",
  description: "Calculate a percentage of a number locally in Bangla or English without saving or sending values.",
  alternates: languageAlternates("/tools/percentage-calculator"),
};

export default function PercentageCalculatorPage() {
  return <PercentageCalculator />;
}
