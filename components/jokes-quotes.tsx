"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { contentCollections, nextContentIndex, type ContentCategory } from "@/lib/jokes-quotes";

export function JokesQuotes() {
  const { language, t } = useLanguage();
  const [category, setCategory] = useState<ContentCategory>("jokes");
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const items = contentCollections[category];
  const current = items[index];

  function selectCategory(next: ContentCategory) {
    setCategory(next);
    setIndex(0);
    setCopied(false);
    setError("");
  }

  function showNext() {
    setIndex((currentIndex) => nextContentIndex(currentIndex, items.length));
    setCopied(false);
    setError("");
  }

  async function copyContent() {
    try {
      await navigator.clipboard.writeText(current.text[language]);
      setCopied(true);
      setError("");
    } catch {
      setCopied(false);
      setError(t("copyFailed"));
    }
  }

  return (
    <main className="simple-page tool-page content-page">
      <section className="tool-card content-card">
        <div className="tool-icon" aria-hidden="true">😂</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("jokesQuotes")}</h1>
        <p className="tool-description">{t("jokesQuotesDescription")}</p>
        <div className="content-tabs" aria-label={t("contentCategory")}>
          <button type="button" className={category === "jokes" ? "active" : ""} aria-pressed={category === "jokes"} onClick={() => selectCategory("jokes")}>😂 {t("jokes")}</button>
          <button type="button" className={category === "quotes" ? "active" : ""} aria-pressed={category === "quotes"} onClick={() => selectCategory("quotes")}>💬 {t("quotes")}</button>
        </div>
        <div className="content-display" aria-live="polite">
          <span className="content-count" data-testid="content-count">{index + 1} / {items.length}</span>
          <p className="content-text" data-testid="content-text">{category === "quotes" ? "“" : ""}{current.text[language]}{category === "quotes" ? "”" : ""}</p>
        </div>
        <div className="content-actions">
          <button className="button" type="button" onClick={showNext}>{t("showAnother")}</button>
          <button className="button button-secondary" type="button" onClick={copyContent}>{copied ? t("copied") : t("copyContent")}</button>
        </div>
        {copied && <p className="content-status" role="status">{t("contentCopied")}</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="tool-note">{t("contentOriginalNote")}</p>
      </section>
    </main>
  );
}
