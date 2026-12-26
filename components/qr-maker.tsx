"use client";

import { useState, type FormEvent } from "react";
import QRCode from "qrcode";
import { useLanguage } from "@/components/language-provider";
import {
  MAX_QR_MARGIN,
  MAX_QR_SIZE,
  MAX_QR_TEXT_LENGTH,
  MIN_QR_SIZE,
  normalizeQrText,
  validateQrErrorCorrection,
  validateQrMargin,
  validateQrSize,
  type QrErrorCorrectionLevel,
} from "@/lib/qr";

const offlineNote = {
  en: "After an online revisit, QR generation and PNG download also work offline.",
  bn: "অনলাইনে একবার আবার দেখার পর QR তৈরি ও PNG ডাউনলোডও অফলাইনে কাজ করে।",
} as const;

export function QrMaker() {
  const { t, language } = useLanguage();
  const [text, setText] = useState("https://himel-fun-world.vercel.app");
  const [size, setSize] = useState("256");
  const [margin, setMargin] = useState("4");
  const [level, setLevel] = useState<QrErrorCorrectionLevel>("M");
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function invalidate() {
    setResult("");
    setError("");
  }

  async function generate(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setResult("");
    try {
      const normalizedText = normalizeQrText(text);
      const numericSize = Number(size);
      const numericMargin = Number(margin);
      validateQrSize(numericSize);
      validateQrMargin(numericMargin);
      validateQrErrorCorrection(level);
      const dataUrl = await QRCode.toDataURL(normalizedText, {
        errorCorrectionLevel: level,
        margin: numericMargin,
        width: numericSize,
        color: { dark: "#000000ff", light: "#ffffffff" },
      });
      setText(normalizedText);
      setResult(dataUrl);
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : "";
      const key = code === "qr_text_required" ? "qrTextRequired"
        : code === "qr_text_too_long" ? "qrTextTooLong"
          : code === "invalid_qr_size" ? "invalidQrSize"
            : code === "invalid_qr_margin" ? "invalidQrMargin"
              : code === "invalid_qr_error_correction" ? "invalidQrErrorCorrection"
                : "qrGenerationFailed";
      setError(t(key));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="simple-page tool-page qr-page">
      <section className="tool-card qr-card">
        <div className="tool-icon" aria-hidden="true">🔳</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("qrMaker")}</h1>
        <p className="tool-description">{t("qrMakerDescription")}</p>
        <form className="qr-form" onSubmit={generate} noValidate>
          <label className="field-label" htmlFor="qr-text">{t("qrContent")}
            <textarea id="qr-text" rows={4} value={text} disabled={busy} onChange={(event) => { setText(event.target.value); invalidate(); }} placeholder="https://example.com" required />
          </label>
          <p className="qr-character-note">{t("qrTextLimit")}: {MAX_QR_TEXT_LENGTH}</p>
          <div className="qr-options">
            <label className="field-label" htmlFor="qr-size">{t("qrSize")}
              <input id="qr-size" type="number" min={MIN_QR_SIZE} max={MAX_QR_SIZE} step="1" value={size} disabled={busy} onChange={(event) => { setSize(event.target.value); invalidate(); }} required />
            </label>
            <label className="field-label" htmlFor="qr-margin">{t("qrMargin")}
              <input id="qr-margin" type="number" min="0" max={MAX_QR_MARGIN} step="1" value={margin} disabled={busy} onChange={(event) => { setMargin(event.target.value); invalidate(); }} required />
            </label>
            <label className="field-label" htmlFor="qr-level">{t("qrErrorCorrection")}
              <select id="qr-level" aria-label={t("qrErrorCorrection")} value={level} disabled={busy} onChange={(event) => { setLevel(event.target.value as QrErrorCorrectionLevel); invalidate(); }}>
                <option value="L">L</option>
                <option value="M">M</option>
                <option value="Q">Q</option>
                <option value="H">H</option>
              </select>
            </label>
          </div>
          <button className="button" type="submit" disabled={busy}>{busy ? t("generating") : t("generateQr")}</button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        {result && (
          <div className="qr-result" data-testid="qr-result">
            <img data-testid="qr-image" src={result} alt={t("qrPreview")} />
            <a className="button" href={result} download="himel-qr.png">{t("downloadQr")}</a>
            <button className="button button-secondary qr-print-button" type="button" onClick={() => window.print()}>{t("printQr")}</button>
          </div>
        )}
        <p className="tool-note">{t("qrLocalNote")} {offlineNote[language]}</p>
      </section>
    </main>
  );
}
