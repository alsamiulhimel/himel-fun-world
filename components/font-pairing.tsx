"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { FONT_PAIRINGS, fontPairingCss, getFontPairing, type FontPairingId } from "@/lib/font-pairing";

export function FontPairing() {
  const { t, language } = useLanguage();
  const [selectedId, setSelectedId] = useState<FontPairingId>("bold-social");
  const [sample, setSample] = useState("মজার পোস্টার · Funny Poster");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const pairing = getFontPairing(selectedId);
  const previewText = sample.trim() || t("fontSamplePlaceholder");

  function selectPairing(id: FontPairingId) {
    setSelectedId(id);
    setCopied(false);
    setError("");
  }

  async function copyCss() {
    try {
      await navigator.clipboard.writeText(fontPairingCss(selectedId));
      setCopied(true);
      setError("");
    } catch {
      setCopied(false);
      setError(t("fontCopyFailed"));
    }
  }

  return (
    <main className="simple-page tool-page font-pairing-page">
      <section className="tool-card font-pairing-card">
        <div className="tool-icon" aria-hidden="true">🔤</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("fontPairing")}</h1>
        <p className="tool-description">{t("fontPairingDescription")}</p>
        <label className="field-label font-sample-label" htmlFor="font-sample">{t("fontSample")}
          <input id="font-sample" value={sample} maxLength={120} placeholder={t("fontSamplePlaceholder")} onChange={(event) => { setSample(event.target.value); setCopied(false); }} />
        </label>
        <div className="font-pairing-layout">
          <div className="font-pairing-list" aria-label={t("fontPairingLabel")}>
            {FONT_PAIRINGS.map((option) => <button
              key={option.id}
              type="button"
              className={`font-pairing-option${option.id === selectedId ? " is-selected" : ""}`}
              data-testid="font-pairing-option"
              data-pairing-id={option.id}
              aria-pressed={option.id === selectedId}
              onClick={() => selectPairing(option.id)}
            >
              <strong>{option.name[language]}</strong>
              <span>{option.usage[language]}</span>
            </button>)}
          </div>
          <div className="font-preview" data-testid="font-preview" data-pairing-id={selectedId}>
            <section className="font-preview-section">
              <span>{t("headingFont")}</span>
              <p className="font-preview-heading" style={{ fontFamily: pairing.headingFamily }}>{previewText}</p>
              <code>{pairing.headingFamily}</code>
            </section>
            <section className="font-preview-section">
              <span>{t("bodyFont")}</span>
              <p className="font-preview-body" style={{ fontFamily: pairing.bodyFamily }}>{previewText}</p>
              <code>{pairing.bodyFamily}</code>
            </section>
            <section className="font-preview-section">
              <span>{t("banglaFont")}</span>
              <p className="font-preview-bangla" lang="bn" style={{ fontFamily: pairing.banglaFamily }}>{previewText}</p>
              <code>{pairing.banglaFamily}</code>
            </section>
          </div>
        </div>
        <button className="button font-copy-button" type="button" onClick={copyCss}>{t("copyFontCss")}</button>
        {copied && <p className="font-copy-status" role="status">{t("fontCssCopied")}</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="tool-note">{t("fontLocalNote")}</p>
      </section>
    </main>
  );
}
