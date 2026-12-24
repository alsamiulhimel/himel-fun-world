"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import {
  COUNTER_STORAGE_KEY,
  counterProgress,
  defaultCounterState,
  incrementCounter,
  normalizeTarget,
  parseCounterState,
  resetCounter,
  type CounterState,
} from "@/lib/counter";

export function ZikirCounter() {
  const { t } = useLanguage();
  const [state, setState] = useState<CounterState>({ ...defaultCounterState });
  const [targetInput, setTargetInput] = useState(String(defaultCounterState.target));
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const progress = counterProgress(state);
  const complete = state.count >= state.target;

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(COUNTER_STORAGE_KEY);
      const restored = parseCounterState(stored ? JSON.parse(stored) : null);
      setState(restored);
      setTargetInput(String(restored.target));
    } catch {
      setState({ ...defaultCounterState });
      setTargetInput(String(defaultCounterState.target));
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(COUNTER_STORAGE_KEY, JSON.stringify(state));
  }, [loaded, state]);

  function setTarget(event: FormEvent) {
    event.preventDefault();
    try {
      const target = normalizeTarget(Number(targetInput));
      setState((current) => ({ ...current, target }));
      setTargetInput(String(target));
      setError("");
    } catch {
      setError(t("invalidCounterTarget"));
    }
  }

  function reset() {
    setState((current) => resetCounter(current));
    setError("");
  }

  return (
    <main className="simple-page tool-page">
      <section className="tool-card counter-card">
        <div className="tool-icon" aria-hidden="true">📿</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("zikirCounter")}</h1>
        <p className="tool-description">{t("zikirCounterDescription")}</p>
        <form className="counter-target-form" onSubmit={setTarget} noValidate>
          <label className="field-label" htmlFor="counter-target">{t("counterTarget")}
            <input id="counter-target" type="number" min="1" max="1000000" step="1" value={targetInput} onChange={(event) => setTargetInput(event.target.value)} required />
          </label>
          <button className="button button-secondary" type="submit">{t("setCounterTarget")}</button>
        </form>
        <div className="counter-display" aria-live="polite">
          <strong data-testid="counter-count">{state.count}</strong>
          <span>{t("counterOf")} {state.target}</span>
        </div>
        <div className="counter-progress-label"><span>{t("counterProgress")}</span><strong>{progress}%</strong></div>
        <progress className="counter-progress" max="100" value={progress} aria-label={t("counterProgress")}>{progress}%</progress>
        {complete && <p className="counter-complete" role="status">{t("counterComplete")}</p>}
        <div className="counter-actions">
          <button className="button counter-increment" type="button" onClick={() => setState((current) => incrementCounter(current))} disabled={state.count >= 1000000}>{t("counterIncrement")}</button>
          <button className="button button-secondary" type="button" onClick={reset}>{t("counterReset")}</button>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="tool-note">{t("counterLocalNote")}</p>
      </section>
    </main>
  );
}
