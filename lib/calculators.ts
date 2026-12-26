export type AgeResult = {
  years: number;
  months: number;
  days: number;
  totalDays: number;
};

export type BmiCategory = "underweight" | "normal" | "overweight" | "obese";
export type BmiResult = { value: number; category: BmiCategory };

const DAY_MS = 86_400_000;

export function parseCalendarDate(value: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new Error("invalid_date");
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1000 || year > 9999) throw new Error("invalid_date");
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new Error("invalid_date");
  }
  return date;
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

function addMonthsClamped(date: Date, months: number): Date {
  const totalMonths = date.getUTCFullYear() * 12 + date.getUTCMonth() + months;
  const year = Math.floor(totalMonths / 12);
  const month = ((totalMonths % 12) + 12) % 12;
  const day = Math.min(date.getUTCDate(), daysInMonth(year, month));
  return new Date(Date.UTC(year, month, day));
}

export function calculateAge(birthValue: string, targetValue: string): AgeResult {
  const birth = parseCalendarDate(birthValue);
  const target = parseCalendarDate(targetValue);
  if (birth > target) throw new Error("future_birth_date");
  let totalMonths = (target.getUTCFullYear() - birth.getUTCFullYear()) * 12 + target.getUTCMonth() - birth.getUTCMonth();
  if (addMonthsClamped(birth, totalMonths) > target) totalMonths -= 1;
  const anchor = addMonthsClamped(birth, totalMonths);
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days: Math.round((target.getTime() - anchor.getTime()) / DAY_MS),
    totalDays: Math.floor((target.getTime() - birth.getTime()) / DAY_MS),
  };
}

export function calculateBmi(weightKg: number, heightCm: number): BmiResult {
  if (!Number.isFinite(weightKg) || weightKg <= 0) throw new Error("invalid_weight");
  if (!Number.isFinite(heightCm) || heightCm <= 0) throw new Error("invalid_height");
  const raw = weightKg / ((heightCm / 100) ** 2);
  if (!Number.isFinite(raw) || raw <= 0) throw new Error("invalid_weight");
  const category: BmiCategory = raw < 18.5 ? "underweight" : raw < 25 ? "normal" : raw < 30 ? "overweight" : "obese";
  return { value: Math.round(raw * 10) / 10, category };
}

export type PercentageResult = { amount: number; percent: number; value: number };

export function calculatePercentage(amount: number, percent: number): PercentageResult {
  if (!Number.isFinite(amount) || amount < 0 || amount > 1_000_000_000_000) throw new Error("invalid_amount");
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) throw new Error("invalid_percent");
  const value = amount * (percent / 100);
  if (!Number.isFinite(value)) throw new Error("invalid_amount");
  return { amount, percent, value };
}
