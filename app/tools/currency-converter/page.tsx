import type { Metadata } from "next";
import { CurrencyConverter } from "@/components/currency-converter";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Currency converter · Himel Fun World",
  description: "Convert major world currencies with daily rates from ExchangeRate-API.",
  alternates: languageAlternates("/tools/currency-converter"),
};

export default function CurrencyConverterPage() {
  return <CurrencyConverter />;
}
