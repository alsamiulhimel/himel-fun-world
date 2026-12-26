"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { calculatePercentage, type PercentageResult } from "@/lib/calculators";
import { percentageContent } from "@/lib/percentage-content";

function formatNumber(value: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

export function PercentageCalculator() {
  const { t, language } = useLanguage();
  const [amount, setAmount] = useState("200");
  const [percent, setPercent] = useState("15");
  const [result, setResult] = useState<PercentageResult | null>(null);
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    try {
      if (!amount.trim()) throw new Error("invalid_amount");
      if (!percent.trim()) throw new Error("invalid_percent");
      setResult(calculatePercentage(Number(amount), Number(percent)));
      setError("");
    } catch (caught) {
      setResult(null);
      const code = caught instanceof Error ? caught.message : "";
      setError(percentageContent[code === "invalid_percent" ? "invalidPercent" : "invalidAmount"][language]);
    }
  }

  return (
    <main className="simple-page tool-page calculator-page">
      <div className="calculator-heading">
        <div className="tool-icon" aria-hidden="true">%</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{percentageContent.name[language]}</h1>
        <p className="tool-description">{percentageContent.description[language]}</p>
      </div>
      <section className="tool-card calculator-card" style={{ maxWidth: 720, margin: "0 auto" }}>
        <h2>{percentageContent.heading[language]}</h2>
        <form className="calculator-form" onSubmit={submit} noValidate>
          <label className="field-label" htmlFor="percentage-amount">{percentageContent.amountLabel[language]}
            <input id="percentage-amount" type="number" min="0" max="1000000000000" step="any" value={amount} onChange={(event) => { setAmount(event.target.value); setResult(null); setError(""); }} required />
          </label>
          <label className="field-label" htmlFor="percentage-value">{percentageContent.percentLabel[language]}
            <input id="percentage-value" type="number" min="0" max="100" step="any" value={percent} onChange={(event) => { setPercent(event.target.value); setResult(null); setError(""); }} required />
          </label>
          <button className="button button-full" type="submit">{percentageContent.submit[language]}</button>
        </form>
        {result && <div className="calculator-result" role="status" data-testid="percentage-result">
          <span>{percentageContent.resultLabel[language]}</span>
          <strong data-testid="percentage-value">{formatNumber(result.value)}</strong>
          <small>{formatNumber(result.amount)} × {formatNumber(result.percent)}%</small>
        </div>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="tool-note">{percentageContent.note[language]}</p>
      </section>
    </main>
  );
}
