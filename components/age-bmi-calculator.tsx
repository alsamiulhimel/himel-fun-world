"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { calculateAge, calculateBmi, type AgeResult, type BmiResult } from "@/lib/calculators";

export function AgeBmiCalculator() {
  const { t } = useLanguage();
  const [birthDate, setBirthDate] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [age, setAge] = useState<AgeResult | null>(null);
  const [ageError, setAgeError] = useState("");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [bmi, setBmi] = useState<BmiResult | null>(null);
  const [bmiError, setBmiError] = useState("");

  useEffect(() => setTargetDate(new Date().toISOString().slice(0, 10)), []);

  function submitAge(event: FormEvent) {
    event.preventDefault();
    try {
      setAge(calculateAge(birthDate, targetDate));
      setAgeError("");
    } catch (error) {
      setAge(null);
      setAgeError(t(error instanceof Error && error.message === "future_birth_date" ? "futureBirthDate" : "invalidDate"));
    }
  }

  function submitBmi(event: FormEvent) {
    event.preventDefault();
    try {
      setBmi(calculateBmi(Number(weight), Number(height)));
      setBmiError("");
    } catch (error) {
      setBmi(null);
      setBmiError(t(error instanceof Error && error.message === "invalid_height" ? "invalidHeight" : "invalidWeight"));
    }
  }

  return (
    <main className="simple-page tool-page calculator-page">
      <div className="calculator-heading">
        <div className="tool-icon" aria-hidden="true">🧮</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("ageBmiCalculator")}</h1>
        <p className="tool-description">{t("ageBmiDescription")}</p>
      </div>
      <div className="calculator-grid">
        <section className="tool-card calculator-card">
          <h2>{t("ageCalculator")}</h2>
          <form className="calculator-form" onSubmit={submitAge}>
            <label className="field-label" htmlFor="birth-date">{t("dateOfBirth")}
              <input id="birth-date" type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} required />
            </label>
            <label className="field-label" htmlFor="target-date">{t("calculationDate")}
              <input id="target-date" type="date" value={targetDate} onChange={(event) => setTargetDate(event.target.value)} required />
            </label>
            <button className="button button-full" type="submit">{t("calculateAge")}</button>
          </form>
          {age && <div className="calculator-result" role="status" data-testid="age-result">
            <span>{t("ageResult")}</span>
            <strong>{age.years} {t("years")} · {age.months} {t("months")} · {age.days} {t("days")}</strong>
            <small>{t("totalDays")}: {age.totalDays}</small>
          </div>}
          {ageError && <p className="form-error" role="alert">{ageError}</p>}
        </section>
        <section className="tool-card calculator-card">
          <h2>{t("bmiCalculator")}</h2>
          <form className="calculator-form" onSubmit={submitBmi}>
            <label className="field-label" htmlFor="weight">{t("weightKg")}
              <input id="weight" type="number" min="0.1" step="any" value={weight} onChange={(event) => setWeight(event.target.value)} required />
            </label>
            <label className="field-label" htmlFor="height">{t("heightCm")}
              <input id="height" type="number" min="1" step="any" value={height} onChange={(event) => setHeight(event.target.value)} required />
            </label>
            <button className="button button-full" type="submit">{t("calculateBmi")}</button>
          </form>
          {bmi && <div className="calculator-result" role="status" data-testid="bmi-result">
            <span>{t("bmiResult")}</span>
            <strong>{bmi.value} · {t(bmi.category)}</strong>
          </div>}
          {bmiError && <p className="form-error" role="alert">{bmiError}</p>}
          <p className="tool-note">{t("bmiNote")}</p>
        </section>
      </div>
    </main>
  );
}
