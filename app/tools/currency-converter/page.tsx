import type { Metadata } from "next";
import { CurrencyConverter } from "@/components/currency-converter";

export const metadata: Metadata = {
  title: "Currency converter · Himel Fun World",
  description: "Convert major world currencies with daily rates from ExchangeRate-API.",
  alternates: { canonical: "/tools/currency-converter" },
};

export default function CurrencyConverterPage() {
  return <CurrencyConverter />;
}
