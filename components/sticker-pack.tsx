"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { downloadBlob } from "@/lib/export-poster";
import { renderSticker, renderStickerGif, STICKERS, stickerFilename, stickerGifFilename, type Sticker } from "@/lib/sticker";

export function StickerPack() {
  const { t, language } = useLanguage();
  const [pendingId, setPendingId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function download(sticker: Sticker, format: "png" | "gif" = "png") {
    const pendingKey = format === "gif" ? `gif-${sticker.id}` : sticker.id;
    setPendingId(pendingKey);
    setMessage("");
    setError("");
    try {
      const blob = format === "gif" ? renderStickerGif(sticker, language) : await renderSticker(sticker, language);
      downloadBlob(blob, format === "gif" ? stickerGifFilename(sticker.id) : stickerFilename(sticker.id));
      setMessage(t(format === "gif" ? "stickerGifDownloaded" : "stickerDownloaded"));
    } catch {
      setError(t("stickerExportFailed"));
    } finally {
      setPendingId("");
    }
  }

  return (
    <main className="simple-page tool-page sticker-page">
      <div className="page-heading"><div><span className="eyebrow">{t("freeTools")}</span><h1>{t("stickerPack")}</h1><p>{t("stickerPackDescription")}</p></div></div>
      <div className="sticker-grid">
        {STICKERS.map((sticker) => <article className="sticker-card" data-testid="sticker-card" data-sticker-id={sticker.id} key={sticker.id}>
          <div className="sticker-preview" style={{ background: `linear-gradient(135deg, ${sticker.from}, ${sticker.to})` }}>
            <span aria-hidden="true">{sticker.emoji}</span>
            <strong>{sticker.label[language]}</strong>
          </div>
          <h2>{sticker.label[language]}</h2>
          <button className="button button-secondary" type="button" disabled={Boolean(pendingId)} aria-label={`${t("downloadSticker")} ${sticker.label[language]}`} onClick={() => download(sticker)}>
            {pendingId === sticker.id ? t("stickerDownloading") : t("downloadSticker")}
          </button>
          {(sticker.id === "lol" || sticker.id === "wow" || sticker.id === "cool" || sticker.id === "love" || sticker.id === "think" || sticker.id === "sleepy" || sticker.id === "party" || sticker.id === "win" || sticker.id === "funny" || sticker.id === "heart" || sticker.id === "star" || sticker.id === "thumbs") && <button className="button button-secondary" type="button" disabled={Boolean(pendingId)} aria-label={`${t("downloadStickerGif")} ${sticker.label[language]}`} onClick={() => download(sticker, "gif")}>
            {pendingId === `gif-${sticker.id}` ? t("stickerGifDownloading") : t("downloadStickerGif")}
          </button>}
        </article>)}
      </div>
      {message && <p className="brand-kit-status sticker-status" role="status">{message}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <p className="tool-note">{t("stickerLocalNote")}</p>
    </main>
  );
}
