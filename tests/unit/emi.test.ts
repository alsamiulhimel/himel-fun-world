import { describe, expect, it } from "vitest";
import { calculateEmi } from "@/lib/emi";

describe("EMI calculator", () => {
  it("calculates reducing-balance EMI and totals", () => {
    expect(calculateEmi(100000, 12, 12)).toEqual({
      monthlyEmi: 8884.88,
      totalInterest: 6618.55,
      totalPayment: 106618.55,
    });
  });

  it("handles zero interest exactly", () => {
    expect(calculateEmi(120000, 0, 12)).toEqual({ monthlyEmi: 10000, totalInterest: 0, totalPayment: 120000 });
  });

  it("supports fractional rates and longer terms", () => {
    const result = calculateEmi(50000, 7.5, 36);
    expect(result.monthlyEmi).toBeGreaterThan(0);
    expect(result.totalPayment).toBeGreaterThan(50000);
    expect(result.totalInterest).toBeGreaterThan(0);
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])("rejects invalid principal %s", (principal) => {
    expect(() => calculateEmi(principal, 12, 12)).toThrow("invalid_principal");
  });

  it.each([-0.1, Number.NaN])("rejects invalid rate %s", (rate) => {
    expect(() => calculateEmi(100000, rate, 12)).toThrow("invalid_rate");
  });

  it.each([0, -1, 1.5, Number.NaN])("rejects invalid term %s", (months) => {
    expect(() => calculateEmi(100000, 12, months)).toThrow("invalid_months");
  });
});
