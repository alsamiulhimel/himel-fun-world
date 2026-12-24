"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import {
  defaultPasswordOptions,
  generatePassword,
  PASSWORD_LIMITS,
  validatePasswordOptions,
  type PasswordOptions,
} from "@/lib/password-generator";

export function PasswordGenerator() {
  const { t } = useLanguage();
  const [options, setOptions] = useState<PasswordOptions>({ ...defaultPasswordOptions });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPassword(generatePassword(defaultPasswordOptions));
  }, []);

  function generate() {
    const validationError = validatePasswordOptions(options);
    if (validationError) {
      setError(t(validationError === "invalid_length" ? "invalidPasswordLength" : "noCharacterSet"));
      setPassword("");
      setCopied(false);
      return;
    }
    try {
      setPassword(generatePassword(options));
      setError("");
      setCopied(false);
    } catch {
      setError(t("error"));
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    generate();
  }

  async function copyPassword() {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setError("");
    } catch {
      setCopied(false);
      setError(t("copyFailed"));
    }
  }

  function updateOption<K extends keyof PasswordOptions>(key: K, value: PasswordOptions[K]) {
    setOptions((current) => ({ ...current, [key]: value }));
    setCopied(false);
  }

  return (
    <main className="simple-page tool-page">
      <section className="tool-card">
        <div className="tool-icon" aria-hidden="true">🔐</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("passwordGenerator")}</h1>
        <p className="tool-description">{t("passwordGeneratorDescription")}</p>
        <form className="password-form" onSubmit={submit}>
          <label className="field-label" htmlFor="password-length">
            {t("passwordLength")}
            <input
              id="password-length"
              type="number"
              min={PASSWORD_LIMITS.min}
              max={PASSWORD_LIMITS.max}
              value={options.length}
              onChange={(event) => updateOption("length", Number(event.target.value))}
              required
            />
          </label>
          <fieldset className="password-options">
            <legend>{t("characterOptions")}</legend>
            <label><input type="checkbox" checked={options.uppercase} onChange={(event) => updateOption("uppercase", event.target.checked)} />{t("uppercase")}</label>
            <label><input type="checkbox" checked={options.lowercase} onChange={(event) => updateOption("lowercase", event.target.checked)} />{t("lowercase")}</label>
            <label><input type="checkbox" checked={options.numbers} onChange={(event) => updateOption("numbers", event.target.checked)} />{t("numbers")}</label>
            <label><input type="checkbox" checked={options.symbols} onChange={(event) => updateOption("symbols", event.target.checked)} />{t("symbols")}</label>
          </fieldset>
          <button className="button button-full" type="submit">{t("generatePassword")}</button>
        </form>
        <div className="password-result">
          <label className="field-label" htmlFor="generated-password">{t("generatedPassword")}</label>
          <div className="password-output-row">
            <input id="generated-password" data-testid="password-output" className="password-output" value={password} readOnly aria-label={t("generatedPassword")} onFocus={(event) => event.target.select()} />
            <button className="button button-secondary" type="button" onClick={copyPassword} disabled={!password}>{copied ? t("copied") : t("copy")}</button>
          </div>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="tool-note">🛡️ {t("passwordLocalNote")}</p>
      </section>
    </main>
  );
}
