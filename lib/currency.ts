import type { Language } from "@/lib/i18n/dictionaries";

export const CURRENCIES = [
  { code: "USD", name: { en: "US Dollar", bn: "মার্কিন ডলার" } },
  { code: "BDT", name: { en: "Bangladeshi Taka", bn: "বাংলাদেশি টাকা" } },
  { code: "EUR", name: { en: "Euro", bn: "ইউরো" } },
  { code: "GBP", name: { en: "British Pound", bn: "ব্রিটিশ পাউন্ড" } },
  { code: "INR", name: { en: "Indian Rupee", bn: "ভারতীয় রুপি" } },
  { code: "JPY", name: { en: "Japanese Yen", bn: "জাপানি ইয়েন" } },
  { code: "AUD", name: { en: "Australian Dollar", bn: "অস্ট্রেলিয়ান ডলার" } },
  { code: "CAD", name: { en: "Canadian Dollar", bn: "কানাডিয়ান ডলার" } },
  { code: "CNY", name: { en: "Chinese Yuan", bn: "চীনা ইউয়ান" } },
  { code: "SAR", name: { en: "Saudi Riyal", bn: "সৌদি রিয়াল" } },
  { code: "AED", name: { en: "UAE Dirham", bn: "সংযুক্ত আরব আমিরাত দিরহাম" } },
  { code: "SGD", name: { en: "Singapore Dollar", bn: "সিঙ্গাপুর ডলার" } },
  { code: "MYR", name: { en: "Malaysian Ringgit", bn: "মালয়েশিয়ান রিঙ্গিত" } },
] as const satisfies readonly { code: string; name: Record<Language, string> }[];

export type CurrencyCode = (typeof CURRENCIES)[number]["code"];
export type ConversionInput = { amount: number; from: CurrencyCode; to: CurrencyCode };
export type ConversionResult = ConversionInput & { result: number; rate: number; updatedAt: string | null };

export function isCurrencyCode(value: string): value is CurrencyCode {
  return CURRENCIES.some((currency) => currency.code === value);
}

export function validateConversionInput(amountValue: string, fromValue: string, toValue: string): ConversionInput {
  const amount = Number(amountValue);
  if (!amountValue.trim() || !Number.isFinite(amount) || amount <= 0 || amount > 1_000_000_000) {
    throw new Error("invalid_amount");
  }
  const from = fromValue.trim().toUpperCase();
  const to = toValue.trim().toUpperCase();
  if (!isCurrencyCode(from) || !isCurrencyCode(to)) throw new Error("invalid_currency");
  return { amount, from, to };
}

export function convertCurrencyAmount(amount: number, rate: number): number {
  if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(rate) || rate <= 0) throw new Error("invalid_conversion");
  return Number((amount * rate).toFixed(6));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseProviderRate(payload: unknown, from: CurrencyCode, to: CurrencyCode): { rate: number; updatedAt: string | null } {
  if (!isRecord(payload) || payload.result !== "success" || payload.base_code !== from || !isRecord(payload.rates)) {
    throw new Error("invalid_provider_response");
  }
  const rate = payload.rates[to];
  if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) throw new Error("invalid_provider_response");
  const updatedAt = typeof payload.time_last_update_utc === "string" && !Number.isNaN(Date.parse(payload.time_last_update_utc))
    ? payload.time_last_update_utc
    : null;
  return { rate, updatedAt };
}
