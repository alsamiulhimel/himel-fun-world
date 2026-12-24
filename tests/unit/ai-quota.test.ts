import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { aiMonthKey, aiQuotaResetAt, aiQuotaStatus, MONTHLY_AI_LIMIT } from "@/lib/ai-quota";

const mocks = vi.hoisted(() => ({ getCurrentUser: vi.fn(), findUnique: vi.fn() }));

vi.mock("@/lib/server/db", () => ({ db: { aiQuota: { findUnique: mocks.findUnique } } }));
vi.mock("@/lib/server/session", () => ({ getCurrentUser: mocks.getCurrentUser }));

import { GET as getQuota } from "@/app/api/ai/quota/route";

beforeEach(() => {
  vi.clearAllMocks();
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-15T12:00:00.000Z"));
});

afterEach(() => vi.useRealTimers());

describe("AI quota", () => {
  it("uses the UTC month for quota keys", () => {
    expect(aiMonthKey(new Date("2026-01-01T00:30:00+06:00"))).toBe("2025-12");
  });
  it("resets on the first day of the next month", () => {
    expect(aiQuotaResetAt(new Date("2026-12-15T12:00:00Z"))).toBe("2027-01-01T00:00:00.000Z");
  });
  it("handles reset across a year boundary", () => {
    expect(aiQuotaResetAt(new Date("2026-12-31T23:59:59Z"))).toBe("2027-01-01T00:00:00.000Z");
  });
  it("calculates remaining credits", () => {
    expect(aiQuotaStatus(4, new Date("2026-12-15T12:00:00Z"))).toMatchObject({ used: 4, limit: 10, remaining: 6, exhausted: false });
  });
  it("never returns negative remaining credits", () => {
    expect(aiQuotaStatus(12, new Date("2026-12-15T12:00:00Z"))).toMatchObject({ remaining: 0, exhausted: true });
  });
  it("rejects anonymous quota requests", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);
    expect((await getQuota()).status).toBe(401);
    expect(mocks.findUnique).not.toHaveBeenCalled();
  });
  it("returns zero usage when no quota row exists", async () => {
    mocks.getCurrentUser.mockResolvedValue({ id: "user-1" });
    mocks.findUnique.mockResolvedValue(null);
    const response = await getQuota();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ quota: { month: "2026-12", used: 0, limit: MONTHLY_AI_LIMIT, remaining: MONTHLY_AI_LIMIT, exhausted: false, resetAt: "2027-01-01T00:00:00.000Z" } });
  });
  it("returns the current user's existing monthly usage", async () => {
    mocks.getCurrentUser.mockResolvedValue({ id: "user-1" });
    mocks.findUnique.mockResolvedValue({ used: 3 });
    const response = await getQuota();
    expect(mocks.findUnique).toHaveBeenCalledWith({ where: { userId_month: { userId: "user-1", month: "2026-12" } } });
    expect(await response.json()).toMatchObject({ quota: { used: 3, remaining: 7, exhausted: false } });
  });
});
