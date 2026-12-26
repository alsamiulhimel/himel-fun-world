"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { CAPTION_PLATFORMS, CAPTION_TONES, generateCaptions, generateHashtags, type CaptionPlatform, type CaptionTone } from "@/lib/caption";
import type { Language } from "@/lib/i18n/dictionaries";

type CaptionResult = { captions: string[]; hashtags: string[] };
const toneMessageKeys = { funny: "tone_funny", inspirational: "tone_inspirational", promotional: "tone_promotional" } as const;
const offlineNote = {
  en: "After an online revisit, this page also reopens and generates captions and hashtags offline.",
  bn: "অনলাইনে একবার আবার দেখার পর এই পৃষ্ঠাটি অফলাইনে খোলে এবং ক্যাপশন ও হ্যাশট্যাগও তৈরি করে।",
} as const;

export function CaptionGenerator() {
  const { t, language } = useLanguage();
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState<CaptionTone>("funny");
  const [platform, setPlatform] = useState<CaptionPlatform>("facebook");
  const [captionLanguage, setCaptionLanguage] = useState<Language>("bn");
  const [result, setResult] = useState<CaptionResult | null>(null);
  const [copied, setCopied] = useState("");
  const [error, setError] = useState("");

  function invalidate() {
    setResult(null);
    setCopied("");
    setError("");
  }

  function generate(event: FormEvent) {
    event.preventDefault();
    try {
      setResult({ captions: generateCaptions(topic, tone, captionLanguage), hashtags: generateHashtags(topic, platform) });
      setCopied("");
      setError("");
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : "";
      setResult(null);
      setError(t(code === "invalid_caption_tone" ? "invalidCaptionTone" : code === "invalid_caption_platform" ? "invalidCaptionPlatform" : code === "invalid_caption_language" ? "invalidCaptionLanguage" : "invalidCaptionTopic"));
    }
  }

  async function copy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setError("");
    } catch {
      setCopied("");
      setError(t("captionCopyFailed"));
    }
  }

  const hashtagText = result?.hashtags.map((tag) => `#${tag}`).join(" ") ?? "";

  return (
    <main className="simple-page tool-page caption-page">
      <section className="tool-card caption-card">
        <div className="tool-icon" aria-hidden="true">✍️</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("captionGenerator")}</h1>
        <p className="tool-description">{t("captionGeneratorDescription")}</p>
        <form className="caption-form" onSubmit={generate} noValidate>
          <label className="field-label" htmlFor="caption-topic">{t("captionTopic")}
            <input id="caption-topic" value={topic} maxLength={80} onChange={(event) => { setTopic(event.target.value); invalidate(); }} placeholder={t("captionTopicPlaceholder")} required />
          </label>
          <div className="caption-options">
            <label className="field-label" htmlFor="caption-tone">{t("captionTone")}
              <select id="caption-tone" aria-label={t("captionTone")} value={tone} onChange={(event) => { setTone(event.target.value as CaptionTone); invalidate(); }}>
                {CAPTION_TONES.map((value) => <option key={value} value={value}>{t(toneMessageKeys[value])}</option>)}
              </select>
            </label>
            <label className="field-label" htmlFor="caption-platform">{t("captionPlatform")}
              <select id="caption-platform" aria-label={t("captionPlatform")} value={platform} onChange={(event) => { setPlatform(event.target.value as CaptionPlatform); invalidate(); }}>
                {CAPTION_PLATFORMS.map((value) => <option key={value} value={value}>{value === "facebook" ? "Facebook" : value === "instagram" ? "Instagram" : "YouTube"}</option>)}
              </select>
            </label>
            <label className="field-label" htmlFor="caption-language">{t("captionLanguage")}
              <select id="caption-language" aria-label={t("captionLanguage")} value={captionLanguage} onChange={(event) => { setCaptionLanguage(event.target.value as Language); invalidate(); }}>
                <option value="bn">বাংলা</option>
                <option value="en">English</option>
              </select>
            </label>
          </div>
          <button className="button" type="submit">{t("generateCaptions")}</button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        {result && (
          <div className="caption-results">
            <ol className="caption-list">
              {result.captions.map((caption, index) => (
                <li key={caption} data-testid="caption-option">
                  <p>{caption}</p>
                  <small>{Array.from(caption).length} {t("characters")}</small>
                  <button className="button button-secondary" type="button" onClick={() => copy(caption, `caption-${index}`)} aria-label={`${t("copyCaption")} ${index + 1}`}>
                    {copied === `caption-${index}` ? t("copied") : t("copyCaption")}
                  </button>
                </li>
              ))}
            </ol>
            <div className="hashtag-result">
              <h2>{t("hashtags")}</h2>
              <p data-testid="hashtag-result">{hashtagText}</p>
              <button className="button button-secondary" type="button" onClick={() => copy(hashtagText, "hashtags")}>{copied === "hashtags" ? t("copied") : t("copyHashtags")}</button>
            </div>
          </div>
        )}
        <p className="tool-note">{t("captionLocalNote")} {offlineNote[language]}</p>
      </section>
    </main>
  );
}
