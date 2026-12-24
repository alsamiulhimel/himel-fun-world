import { describe, expect, it } from "vitest";
import { CURRENCIES, convertCurrencyAmount, parseProviderRate, validateConversionInput } from "@/lib/currency";

describe("currency options and validation", () => {
  it("offers unique major currencies including BDT", () => {
    expect(CURRENCIES.length).toBe(13);
    expect(new Set(CURRENCIES.map((currency) => currency.code)).size).toBe(CURRENCIES.length);
    expect(CURRENCIES.some((currency) => currency.code === "BDT")).toBe(true);
    for (const currency of CURRENCIES) {
      expect(currency.name.en).toBeTruthy();
      expect(currency.name.bn).toBeTruthy();
    }
  });

  it("normalizes currency codes and accepts positive amounts", () => {
    expect(validateConversionInput(" 100.50 ", "usd", " bdt ")).toEqual({ amount: 100.5, from: "USD", to: "BDT" });
  });

  it.each(["", " ", "0", "-1", "1000000001", "abc", "Infinity"])("rejects invalid amount %j", (amount) => {
    expect(() => validateConversionInput(amount, "USD", "BDT")).toThrow("invalid_amount");
  });

  it.each(["", "US", "USDD", "XYZ"])("rejects invalid currency %j", (currency) => {
    expect(() => validateConversionInput("1", currency, "BDT")).toThrow("invalid_currency");
  });
});

describe("currency conversion", () => {
  it("calculates and rounds to six decimal places", () => {
    expect(convertCurrencyAmount(100, 120)).toBe(12000);
    expect(convertCurrencyAmount(0.01, 0.00008)).toBe(0.000001);
    expect(convertCurrencyAmount(1, 0.123456789)).toBe(0.123457);
  });

  it.each([
    { amount: 0, rate: 1 },
    { amount: 1, rate: 0 },
    { amount: Number.NaN, rate: 1 },
    { amount: 1, rate: Number.POSITIVE_INFINITY },
  ])("rejects invalid conversion $amount/$rate", ({ amount, rate }) => {
    expect(() => convertCurrencyAmount(amount, rate)).toThrow("invalid_conversion");
  });

  it("reads only the requested pair from a valid provider response", () => {
    expect(parseProviderRate({
      result: "success",
      base_code: "USD",
      time_last_update_utc: "Fri, 02 Apr 2027 00:06:37 +0000",
      rates: { USD: 1, BDT: 120, EUR: 0.9 },
    }, "USD", "BDT")).toEqual({ rate: 120, updatedAt: "Fri, 02 Apr 2027 00:06:37 +0000" });
  });

  it.each([
    null,
    {},
    { result: "error", base_code: "USD", rates: { BDT: 120 } },
    { result: "success", base_code: "EUR", rates: { BDT: 120 } },
    { result: "success", base_code: "USD", rates: { BDT: -1 } },
    { result: "success", base_code: "USD", rates: {} },
  ])("rejects malformed provider response %j", (payload) => {
    expect(() => parseProviderRate(payload, "USD", "BDT")).toThrow("invalid_provider_response");
  });
});
