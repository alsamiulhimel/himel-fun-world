export type EmiResult = {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
};

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateEmi(principal: number, annualRate: number, months: number): EmiResult {
  if (!Number.isFinite(principal) || principal <= 0) throw new Error("invalid_principal");
  if (!Number.isFinite(annualRate) || annualRate < 0) throw new Error("invalid_rate");
  if (!Number.isInteger(months) || months <= 0) throw new Error("invalid_months");
  const monthlyRate = annualRate / 1200;
  const rawEmi = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate / (1 - ((1 + monthlyRate) ** -months));
  const rawPayment = rawEmi * months;
  if (!Number.isFinite(rawEmi) || !Number.isFinite(rawPayment)) throw new Error("invalid_principal");
  return {
    monthlyEmi: roundMoney(rawEmi),
    totalInterest: roundMoney(rawPayment - principal),
    totalPayment: roundMoney(rawPayment),
  };
}
