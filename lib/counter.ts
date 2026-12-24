export const COUNTER_STORAGE_KEY = "hfw-zikir-counter-v1";
export const DEFAULT_COUNTER_TARGET = 33;
export const MAX_COUNTER_VALUE = 1_000_000;

export type CounterState = { count: number; target: number };

export const defaultCounterState: CounterState = { count: 0, target: DEFAULT_COUNTER_TARGET };

function validInteger(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
}

export function normalizeTarget(value: number): number {
  if (!validInteger(value, 1, MAX_COUNTER_VALUE)) throw new Error("invalid_target");
  return value;
}

export function parseCounterState(value: unknown): CounterState {
  if (typeof value !== "object" || value === null) return { ...defaultCounterState };
  const candidate = value as Partial<CounterState>;
  if (!validInteger(candidate.count, 0, MAX_COUNTER_VALUE) || !validInteger(candidate.target, 1, MAX_COUNTER_VALUE)) {
    return { ...defaultCounterState };
  }
  return { count: candidate.count, target: candidate.target };
}

export function incrementCounter(state: CounterState): CounterState {
  return { ...state, count: Math.min(MAX_COUNTER_VALUE, state.count + 1) };
}

export function resetCounter(state: CounterState): CounterState {
  return { ...state, count: 0 };
}

export function counterProgress(state: CounterState): number {
  return Math.min(100, Math.round((state.count / state.target) * 100));
}
