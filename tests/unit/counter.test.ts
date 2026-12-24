import { describe, expect, it } from "vitest";
import {
  counterProgress,
  defaultCounterState,
  incrementCounter,
  normalizeTarget,
  parseCounterState,
  resetCounter,
} from "@/lib/counter";

describe("Zikr counter state", () => {
  it("uses a safe default state", () => {
    expect(defaultCounterState).toEqual({ count: 0, target: 33 });
    expect(parseCounterState(null)).toEqual(defaultCounterState);
  });

  it("increments without exceeding the maximum", () => {
    expect(incrementCounter({ count: 2, target: 33 })).toEqual({ count: 3, target: 33 });
    expect(incrementCounter({ count: 1000000, target: 33 }).count).toBe(1000000);
  });

  it("resets count while preserving target", () => {
    expect(resetCounter({ count: 20, target: 50 })).toEqual({ count: 0, target: 50 });
  });

  it("calculates and caps progress", () => {
    expect(counterProgress({ count: 5, target: 10 })).toBe(50);
    expect(counterProgress({ count: 15, target: 10 })).toBe(100);
  });

  it.each([0, -1, 1.5, 1000001, Number.NaN])("rejects invalid target %s", (target) => {
    expect(() => normalizeTarget(target)).toThrow("invalid_target");
  });

  it.each([
    { count: -1, target: 33 },
    { count: 1.5, target: 33 },
    { count: 2, target: 0 },
    { count: "2", target: 33 },
  ])("restores defaults for malformed storage %s", (value) => {
    expect(parseCounterState(value)).toEqual(defaultCounterState);
  });

  it("accepts valid persisted state", () => {
    expect(parseCounterState({ count: 12, target: 50 })).toEqual({ count: 12, target: 50 });
  });
});
