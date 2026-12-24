"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { CURRENCIES, validateConversionInput, type ConversionResult, type CurrencyCode } from "@/lib/currency";

export function CurrencyConverter() {
  const { language, t } = useLanguage();
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState<CurrencyCode>("USD");
  const [to, setTo] = useState<CurrencyCode>("BDT");
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function invalidate() {
    setResult(null);
    setError("");
  }

  function format(value: number) {
    return new Intl.NumberFormat(language === "bn" ? "bn-BD" : "en-US", { maximumFractionDigits: 6 }).format(value);
  }

  async function convert(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const input = validateConversionInput(amount, from, to);
      const query = new URLSearchParams({ amount: String(input.amount), from: input.from, to: input.to });
      const response = await fetch(`/api/currency/convert?${query}`, { cache: "no-store" });
      const payload = await response.json() as { conversion?: ConversionResult };
      if (!response.ok || !payload.conversion) throw new Error("rates_unavailable");
      setResult(payload.conversion);
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : "";
      setError(t(code === "invalid_amount" ? "invalidCurrencyAmount" : code === "invalid_currency" ? "invalidCurrency" : "ratesUnavailable"));
    } finally {
      setBusy(false);
    }
  }

  function swap() {
    setFrom(to);
    setTo(from);
    invalidate();
  }

  return (
    <main className="simple-page tool-page currency-page">
      <section className="tool-card currency-card">
        <div className="tool-icon" aria-hidden="true">💱</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("currencyConverter")}</h1>
        <p className="tool-description">{t("currencyConverterDescription")}</p>
        <form className="currency-form" onSubmit={convert} noValidate>
          <label className="field-label" htmlFor="currency-amount">{t("amount")}
            <input id="currency-amount" type="number" min="0.000001" max="1000000000" step="any" value={amount} disabled={busy} onChange={(event) => { setAmount(event.target.value); invalidate(); }} required />
          </label>
          <div className="currency-select-row">
            <label className="field-label" htmlFor="currency-from">{t("fromCurrency")}
              <select id="currency-from" aria-label={t("fromCurrency")} value={from} disabled={busy} onChange={(event) => { setFrom(event.target.value as CurrencyCode); invalidate(); }}>
                {CURRENCIES.map((currency) => <option key={currency.code} value={currency.code}>{currency.code} — {currency.name[language]}</option>)}
              </select>
            </label>
            <button className="currency-swap" type="button" aria-label={t("swapCurrencies")} title={t("swapCurrencies")} disabled={busy} onClick={swap}>⇄</button>
            <label className="field-label" htmlFor="currency-to">{t("toCurrency")}
              <select id="currency-to" aria-label={t("toCurrency")} value={to} disabled={busy} onChange={(event) => { setTo(event.target.value as CurrencyCode); invalidate(); }}>
                {CURRENCIES.map((currency) => <option key={currency.code} value={currency.code}>{currency.code} — {currency.name[language]}</option>)}
              </select>
            </label>
          </div>
          <button className="button" type="submit" disabled={busy}>{busy ? t("converting") : t("convertCurrency")}</button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        {result && (
          <div className="currency-result" data-testid="currency-result" role="status">
            <span>{format(result.amount)} {result.from} =</span>
            <strong data-testid="conversion-value">{format(result.result)} {result.to}</strong>
            <small>1 {result.from} = {format(result.rate)} {result.to}</small>
            {result.updatedAt && <small>{t("ratesUpdated")}: {new Date(result.updatedAt).toLocaleString(language === "bn" ? "bn-BD" : "en-US")}</small>}
          </div>
        )}
        <p className="currency-disclaimer">{t("currencyDisclaimer")}</p>
        <a className="provider-attribution" href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">Rates By Exchange Rate API</a>
      </section>
    </main>
  );
}
