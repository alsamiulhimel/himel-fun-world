"use client";

import { useState, type FormEvent } from "react";
import { Poster } from "@/components/poster";
import { useLanguage } from "@/components/language-provider";
import { recordAchievementEvent } from "@/components/achievement-recorder";
import { downloadBlob, renderPoster, renderPosterAnimation } from "@/lib/export-poster";
import { createMemeDesign, MEME_COLORS, MEME_EMOJIS, validateMemeText, type MemeColorId } from "@/lib/meme";
import type { PosterDesign } from "@/lib/design";

const initialInput = { topText: "যখন Wi-Fi মরে যায়", bottomText: "আমিও অটোমেটিক অফলাইন", emoji: "🙃", colorId: "classic" as MemeColorId };

export function MemeMaker() {
  const { t, language } = useLanguage();
  const [topText, setTopText] = useState(initialInput.topText);
  const [bottomText, setBottomText] = useState(initialInput.bottomText);
  const [emoji, setEmoji] = useState(initialInput.emoji);
  const [colorId, setColorId] = useState<MemeColorId>(initialInput.colorId);
  const [design, setDesign] = useState<PosterDesign>(() => createMemeDesign(initialInput));
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function edit() {
    setDirty(true);
    setMessage("");
    setError("");
  }

  function generate(event: FormEvent) {
    event.preventDefault();
    try {
      const input = { topText: validateMemeText(topText), bottomText: validateMemeText(bottomText), emoji, colorId };
      setTopText(input.topText);
      setBottomText(input.bottomText);
      setDesign(createMemeDesign(input));
      setDirty(false);
      setMessage(t("memeReady"));
      setError("");
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : "";
      setDirty(true);
      setMessage("");
      setError(t(code === "invalid_meme_emoji" ? "invalidMemeEmoji" : code === "invalid_meme_color" ? "invalidMemeColor" : "invalidMemeText"));
    }
  }

  async function download(format: "png" | "jpg" | "webm") {
    if (dirty) return;
    setPending(true);
    setError("");
    try {
      const blob = format === "webm" ? await renderPosterAnimation(design, "meme-emoji") : await renderPoster(design, format);
      downloadBlob(blob, `himel-meme.${format}`);
      if (format !== "webm") recordAchievementEvent({ type: "meme-export" });
      setMessage(t(format === "webm" ? "memeVideoDownloaded" : "memeDownloaded"));
    } catch {
      setMessage("");
      setError(t("memeExportFailed"));
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="simple-page tool-page meme-page meme-maker-page">
      <div className="page-heading"><div><span className="eyebrow">{t("freeTools")}</span><h1>{t("memeMaker")}</h1><p>{t("memeMakerDescription")}</p></div></div>
      <div className="meme-builder">
        <section className="tool-card meme-controls">
          <form className="meme-form" onSubmit={generate} noValidate>
            <label className="field-label" htmlFor="meme-top">{t("memeTopText")}
              <textarea id="meme-top" rows={3} maxLength={120} value={topText} onChange={(event) => { setTopText(event.target.value); edit(); }} required />
            </label>
            <label className="field-label" htmlFor="meme-bottom">{t("memeBottomText")}
              <textarea id="meme-bottom" rows={3} maxLength={120} value={bottomText} onChange={(event) => { setBottomText(event.target.value); edit(); }} required />
            </label>
            <label className="field-label" htmlFor="meme-emoji">{t("memeEmoji")}
              <select id="meme-emoji" aria-label={t("memeEmoji")} value={emoji} onChange={(event) => { setEmoji(event.target.value); edit(); }}>
                {MEME_EMOJIS.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="field-label" htmlFor="meme-color">{t("memeColor")}
              <select id="meme-color" aria-label={t("memeColor")} value={colorId} onChange={(event) => { setColorId(event.target.value as MemeColorId); edit(); }}>
                {MEME_COLORS.map((color) => <option key={color.id} value={color.id}>{color.name[language]}</option>)}
              </select>
            </label>
            <button className="button button-full" type="submit" disabled={pending}>{t("createMeme")}</button>
          </form>
          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="meme-message" role="status">{message}</p>}
          <p className="tool-note">{t("memeLocalNote")}</p>
        </section>
        <section className="tool-card meme-preview-card" aria-label={t("memePreview")}>
          <h2>{t("memePreview")}</h2>
          <Poster design={design} />
          {dirty && <p className="meme-dirty" role="status">{t("memeDirty")}</p>}
          <div className="meme-downloads">
            <button className="button" type="button" disabled={dirty || pending} onClick={() => download("png")}>{t("downloadPng")}</button>
            <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => download("jpg")}>{t("downloadJpg")}</button>
            <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => download("webm")}>{t("downloadWebm")}</button>
            <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printMeme")}</button>
          </div>
        </section>
      </div>
    </main>
  );
}
