"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { calculateEmi, type EmiResult } from "@/lib/emi";

function money(value: number): string {
  return `৳${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function EmiCalculator() {
  const { t } = useLanguage();
  const [principal, setPrincipal] = useState("100000");
  const [annualRate, setAnnualRate] = useState("12");
  const [months, setMonths] = useState("12");
  const [result, setResult] = useState<EmiResult | null>(null);
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    try {
      setResult(calculateEmi(Number(principal), Number(annualRate), Number(months)));
      setError("");
    } catch (caught) {
      setResult(null);
      const code = caught instanceof Error ? caught.message : "";
      setError(t(code === "invalid_rate" ? "invalidRate" : code === "invalid_months" ? "invalidMonths" : "invalidPrincipal"));
    }
  }

  return (
    <main className="simple-page tool-page calculator-page">
      <div className="calculator-heading">
        <div className="tool-icon" aria-hidden="true">💳</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("emiCalculator")}</h1>
        <p className="tool-description">{t("emiDescription")}</p>
      </div>
      <section className="tool-card calculator-card emi-card">
        <form className="calculator-form" onSubmit={submit} noValidate>
          <label className="field-label" htmlFor="principal">{t("loanAmount")}
            <input id="principal" type="number" step="any" value={principal} onChange={(event) => setPrincipal(event.target.value)} required />
          </label>
          <label className="field-label" htmlFor="annual-rate">{t("annualInterestRate")}
            <input id="annual-rate" type="number" step="any" value={annualRate} onChange={(event) => setAnnualRate(event.target.value)} required />
          </label>
          <label className="field-label" htmlFor="loan-months">{t("loanTermMonths")}
            <input id="loan-months" type="number" step="1" value={months} onChange={(event) => setMonths(event.target.value)} required />
          </label>
          <button className="button button-full" type="submit">{t("calculateEmi")}</button>
        </form>
        {result && <div className="calculator-result emi-results" role="status" data-testid="emi-result">
          <div><span>{t("monthlyEmi")}</span><strong data-testid="monthly-emi">{money(result.monthlyEmi)}</strong></div>
          <div><span>{t("totalInterest")}</span><strong>{money(result.totalInterest)}</strong></div>
          <div><span>{t("totalPayment")}</span><strong>{money(result.totalPayment)}</strong></div>
        </div>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="tool-note">{t("emiNote")}</p>
      </section>
    </main>
  );
}
