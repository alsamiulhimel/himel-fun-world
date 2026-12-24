import type { Metadata } from "next";
import { AgeBmiCalculator } from "@/components/age-bmi-calculator";

export const metadata: Metadata = {
  title: "Age and BMI calculator · Himel Fun World",
  description: "Calculate calendar-aware age and BMI locally in Bangla or English.",
  alternates: { canonical: "/tools/age-bmi-calculator" },
};

export default function AgeBmiCalculatorPage() {
  return <AgeBmiCalculator />;
}
