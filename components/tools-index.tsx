"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { percentageContent } from "@/lib/percentage-content";

export function ToolsIndex() {
  const { t, language } = useLanguage();
  return (
    <main className="simple-page">
      <div className="page-heading"><div><span className="eyebrow">{t("freeTools")}</span><h1>{t("tools")}</h1><p>{t("toolsDescription")}</p></div></div>
      <div className="tools-grid">
        <Link className="tool-link-card" href="/tools/meme-maker"><span aria-hidden="true">😂</span><div><h2>{t("memeMaker")}</h2><p>{t("memeMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/sticker-pack"><span aria-hidden="true">😀</span><div><h2>{t("stickerPack")}</h2><p>{t("stickerPackDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/profile-cover-maker"><span aria-hidden="true">🖼️</span><div><h2>{t("profileCoverMaker")}</h2><p>{t("profileCoverMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/youtube-thumbnail"><span aria-hidden="true">▶️</span><div><h2>{t("youtubeThumbnailMaker")}</h2><p>{t("youtubeThumbnailMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/infographic"><span aria-hidden="true">📊</span><div><h2>{t("infographicMaker")}</h2><p>{t("infographicMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/stream-overlay"><span aria-hidden="true">🔴</span><div><h2>{t("streamOverlayMaker")}</h2><p>{t("streamOverlayMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/slide-maker"><span aria-hidden="true">📽️</span><div><h2>{t("slideMaker")}</h2><p>{t("slideMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/t-shirt-design"><span aria-hidden="true">👕</span><div><h2>{t("tshirtMaker")}</h2><p>{t("tshirtMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/book-cover"><span aria-hidden="true">📕</span><div><h2>{t("bookCoverMaker")}</h2><p>{t("bookCoverMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/certificate-maker"><span aria-hidden="true">📜</span><div><h2>{t("certificateMaker")}</h2><p>{t("certificateMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/cv-maker"><span aria-hidden="true">📄</span><div><h2>{t("cvMaker")}</h2><p>{t("cvMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/invoice-maker"><span aria-hidden="true">🧾</span><div><h2>{t("invoiceMaker")}</h2><p>{t("invoiceMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/invitation-maker"><span aria-hidden="true">💍</span><div><h2>{t("invitationMaker")}</h2><p>{t("invitationMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/eid-card"><span aria-hidden="true">🌙</span><div><h2>{t("eidCardMaker")}</h2><p>{t("eidCardMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/ramadan-card"><span aria-hidden="true">🕌</span><div><h2>{t("ramadanCardMaker")}</h2><p>{t("ramadanCardMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/password-generator"><span aria-hidden="true">🔐</span><div><h2>{t("passwordGenerator")}</h2><p>{t("passwordGeneratorDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/age-bmi-calculator"><span aria-hidden="true">🧮</span><div><h2>{t("ageBmiCalculator")}</h2><p>{t("ageBmiDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/emi-calculator"><span aria-hidden="true">💳</span><div><h2>{t("emiCalculator")}</h2><p>{t("emiDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/percentage-calculator"><span aria-hidden="true">%</span><div><h2>{percentageContent.name[language]}</h2><p>{percentageContent.description[language]}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/zikir-counter"><span aria-hidden="true">📿</span><div><h2>{t("zikirCounter")}</h2><p>{t("zikirCounterDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/color-palette"><span aria-hidden="true">🎨</span><div><h2>{t("colorPalette")}</h2><p>{t("colorPaletteDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/brand-kit"><span aria-hidden="true">🧩</span><div><h2>{t("brandKit")}</h2><p>{t("brandKitDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/event-reminders"><span aria-hidden="true">⏰</span><div><h2>{t("eventReminders")}</h2><p>{t("eventRemindersDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/font-pairing"><span aria-hidden="true">🔤</span><div><h2>{t("fontPairing")}</h2><p>{t("fontPairingDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/text-to-speech"><span aria-hidden="true">🔊</span><div><h2>{t("textToSpeech")}</h2><p>{t("textToSpeechDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/image-compressor"><span aria-hidden="true">🖼️</span><div><h2>{t("imageCompressor")}</h2><p>{t("imageCompressorDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/quiz-game"><span aria-hidden="true">🧠</span><div><h2>{t("quizGame")}</h2><p>{t("quizGameDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/qr-maker"><span aria-hidden="true">🔳</span><div><h2>{t("qrMaker")}</h2><p>{t("qrMakerDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/jokes-quotes"><span aria-hidden="true">😂</span><div><h2>{t("jokesQuotes")}</h2><p>{t("jokesQuotesDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/tutorials"><span aria-hidden="true">🎓</span><div><h2>{t("tutorialsTitle")}</h2><p>{t("tutorialsDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/faq"><span aria-hidden="true">❓</span><div><h2>{t("faqTitle")}</h2><p>{t("faqDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/currency-converter"><span aria-hidden="true">💱</span><div><h2>{t("currencyConverter")}</h2><p>{t("currencyConverterDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/tools/caption-generator"><span aria-hidden="true">✍️</span><div><h2>{t("captionGenerator")}</h2><p>{t("captionGeneratorDescription")}</p><strong>{t("open")} →</strong></div></Link>
      </div>
    </main>
  );
}
