export const MONTHLY_AI_LIMIT = 10;

export type AiQuotaStatus = {
  month: string;
  used: number;
  limit: number;
  remaining: number;
  exhausted: boolean;
  resetAt: string;
};

export function aiMonthKey(date: Date): string {
  return date.toISOString().slice(0, 7);
}

export function aiQuotaResetAt(date: Date): string {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1)).toISOString();
}

export function aiQuotaStatus(used: number, date: Date, limit = MONTHLY_AI_LIMIT): AiQuotaStatus {
  const normalizedUsed = Math.max(0, Math.floor(used));
  return {
    month: aiMonthKey(date),
    used: normalizedUsed,
    limit,
    remaining: Math.max(0, limit - normalizedUsed),
    exhausted: normalizedUsed >= limit,
    resetAt: aiQuotaResetAt(date),
  };
}
