"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { contrastingTextColor, generatePalette, type Harmony } from "@/lib/color";

const offlineNote = {
  en: "After an online revisit, this page also reopens and generates color palettes offline.",
  bn: "অনলাইনে একবার আবার দেখার পর এই পৃষ্ঠাটি অফলাইনে খোলে এবং কালার প্যালেটও তৈরি করে।",
} as const;

export function ColorPalette() {
  const { t, language } = useLanguage();
  const [base, setBase] = useState("#c1121f");
  const [harmony, setHarmony] = useState<Harmony>("analogous");
  const [colors, setColors] = useState<string[]>(() => generatePalette("#c1121f", "analogous"));
  const [copied, setCopied] = useState("");
  const [error, setError] = useState("");

  function generate(event: FormEvent) {
    event.preventDefault();
    try {
      setColors(generatePalette(base, harmony));
      setCopied("");
      setError("");
    } catch {
      setError(t("invalidHex"));
    }
  }

  async function copyColor(color: string) {
    try {
      await navigator.clipboard.writeText(color);
      setCopied(color);
      setError("");
    } catch {
      setCopied("");
      setError(t("copyFailed"));
    }
  }

  return (
    <main className="simple-page tool-page palette-page">
      <section className="tool-card palette-card">
        <div className="tool-icon" aria-hidden="true">🎨</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("colorPalette")}</h1>
        <p className="tool-description">{t("colorPaletteDescription")}</p>
        <form className="palette-form" onSubmit={generate} noValidate>
          <label className="field-label" htmlFor="base-color">{t("baseColorHex")}
            <input id="base-color" value={base} onChange={(event) => setBase(event.target.value)} placeholder="#c1121f" required />
          </label>
          <label className="field-label" htmlFor="color-picker">{t("pickBaseColor")}
            <input id="color-picker" className="palette-picker" type="color" value={/^#[\da-f]{6}$/i.test(base) ? base : "#c1121f"} onChange={(event) => setBase(event.target.value)} />
          </label>
          <label className="field-label" htmlFor="harmony">{t("harmony")}
            <select id="harmony" aria-label={t("harmony")} value={harmony} onChange={(event) => setHarmony(event.target.value as Harmony)}>
              <option value="analogous">{t("analogous")}</option>
              <option value="complementary">{t("complementary")}</option>
              <option value="triadic">{t("triadic")}</option>
              <option value="monochromatic">{t("monochromatic")}</option>
            </select>
          </label>
          <button className="button" type="submit">{t("generatePalette")}</button>
        </form>
        <div className="palette-grid" data-testid="palette-grid">
          {colors.map((color, index) => <button
            className="palette-swatch"
            data-testid="palette-swatch"
            key={`${color}-${index}`}
            type="button"
            style={{ backgroundColor: color, color: contrastingTextColor(color) }}
            onClick={() => copyColor(color)}
            aria-label={`${t("copyColor")} ${color}`}
          >
            <span>{color}</span>
            <small>{copied === color ? t("copied") : t("copy")}</small>
          </button>)}
        </div>
        {copied && <p className="palette-status" role="status">{copied} {t("copied")}</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="tool-note">{t("paletteNote")} {offlineNote[language]}</p>
      </section>
    </main>
  );
}
