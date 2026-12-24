import { describe, expect, it } from "vitest";
import { calculateAge, calculateBmi, parseCalendarDate } from "@/lib/calculators";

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
