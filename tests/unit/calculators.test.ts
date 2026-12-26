import { describe, expect, it } from "vitest";
import { calculateAge, calculateBmi, calculatePercentage, parseCalendarDate } from "@/lib/calculators";

describe("age calculator", () => {
  it("calculates a exact calendar age", () => {
    expect(calculateAge("2000-02-29", "2026-02-28")).toEqual({ years: 26, months: 0, days: 0, totalDays: 9496 });
  });

  it("handles month-end birthdays with clamped anniversaries", () => {
    expect(calculateAge("2000-01-31", "2026-03-01")).toMatchObject({ years: 26, months: 1, days: 1 });
  });

  it("counts total days across leap years", () => {
    expect(calculateAge("2024-02-28", "2024-03-01").totalDays).toBe(2);
  });

  it("rejects a future birth date", () => {
    expect(() => calculateAge("2027-01-01", "2026-01-01")).toThrow("future_birth_date");
  });

  it.each(["2026-02-30", "02/01/2026", "not-a-date"])("rejects invalid date %s", (value) => {
    expect(() => parseCalendarDate(value)).toThrow("invalid_date");
  });
});

describe("BMI calculator", () => {
  it("calculates and rounds BMI", () => {
    expect(calculateBmi(70, 175)).toEqual({ value: 22.9, category: "normal" });
  });

  it.each([
    [73, 200, "underweight"],
    [74, 200, "normal"],
    [100, 200, "overweight"],
    [110, 200, "overweight"],
    [120, 200, "obese"],
  ] as const)("categorizes weight %i at height %i", (weight, height, category) => {
    expect(calculateBmi(weight, height).category).toBe(category);
  });

  it.each([[0, 175], [-1, 175], [Number.NaN, 175]])("rejects invalid weight %s", (weight, height) => {
    expect(() => calculateBmi(weight, height)).toThrow("invalid_weight");
  });

  it.each([[70, 0], [70, -175], [70, Number.NaN]])("rejects invalid height %s", (weight, height) => {
    expect(() => calculateBmi(weight, height)).toThrow("invalid_height");
  });
});

describe("percentage calculator", () => {
  it("calculates a percentage of a number", () => {
    expect(calculatePercentage(200, 15)).toEqual({ amount: 200, percent: 15, value: 30 });
    expect(calculatePercentage(12.5, 8).value).toBe(1);
  });

  it("accepts zero amounts and percentages", () => {
    expect(calculatePercentage(0, 50).value).toBe(0);
    expect(calculatePercentage(200, 0).value).toBe(0);
    expect(calculatePercentage(200, 100).value).toBe(200);
  });

  it.each([-1, Number.NaN, Number.POSITIVE_INFINITY, 1_000_000_000_001])("rejects invalid amount %s", (amount) => {
    expect(() => calculatePercentage(amount, 15)).toThrow("invalid_amount");
  });

  it.each([-1, 101, Number.NaN, Number.POSITIVE_INFINITY])("rejects invalid percentage %s", (percent) => {
    expect(() => calculatePercentage(200, percent)).toThrow("invalid_percent");
  });
});
