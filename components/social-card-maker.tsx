"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Poster } from "@/components/poster";
import { useLanguage } from "@/components/language-provider";
import type { PosterDesign } from "@/lib/design";
import { downloadBlob, renderPoster, renderPosterAnimation } from "@/lib/export-poster";
import { MEME_COLORS, type MemeColorId } from "@/lib/meme";
import { createSocialCardDesign, DEFAULT_SOCIAL_CHART, normalizeCvEducation, normalizeCvExperience, normalizeCvSkills, parseSocialChartCsv, SOCIAL_EMOJIS, SOCIAL_PRESETS, type SocialChartDatum, type SocialChartType, type SocialPresetId } from "@/lib/social-card";
import { serializeSlideDeck } from "@/lib/slide-deck";
import { addSlideSnapshot, createSlideSnapshot, readSlideHistory, SLIDE_HISTORY_STORAGE_KEY, type SlideSnapshot } from "@/lib/slide-history";

const initialInput = { title: "HIMEL", tagline: "প্রফেশনাল ফান ক্রিয়েটর", presetId: "facebook-profile" as SocialPresetId, emoji: "😎", colorId: "midnight" as MemeColorId };

function formatChartCsv(chart: readonly SocialChartDatum[]): string {
  return chart.map((datum) => `${datum.label},${datum.value}`).join("\n");
}

type SocialCardVariant = "profile" | "thumbnail" | "book" | "invitation" | "eid" | "ramadan" | "tshirt" | "slide" | "infographic" | "stream" | "certificate" | "cv";
type SocialCardMakerProps = { initialPreset?: SocialPresetId; variant?: SocialCardVariant };
type SlideEntry = { input: typeof initialInput; design: PosterDesign };

function copySlideEntry(entry: SlideEntry): SlideEntry {
  return { input: { ...entry.input }, design: JSON.parse(JSON.stringify(entry.design)) as PosterDesign };
}

function slideEntryFromDesign(design: PosterDesign): SlideEntry {
  const copy = JSON.parse(JSON.stringify(design)) as PosterDesign;
  const emoji = copy.elements.find((element) => element.id === "social-emoji")?.text ?? "😎";
  const color = MEME_COLORS.find((item) => item.from === copy.background.from && item.to === copy.background.to);
  return {
    input: {
      title: copy.elements.find((element) => element.id === "social-title")?.text || "BIG IDEA",
      tagline: copy.elements.find((element) => element.id === "social-tagline")?.text ?? "",
      presetId: "slide",
      emoji: SOCIAL_EMOJIS.includes(emoji as (typeof SOCIAL_EMOJIS)[number]) ? emoji : "😎",
      colorId: color?.id ?? "classic",
    },
    design: copy,
  };
}

function getInitialInput(presetId: SocialPresetId, variant: SocialCardVariant): typeof initialInput & { details?: string; skills?: string; experience?: string; education?: string } {
  if (variant === "cv") return { ...initialInput, presetId, title: "YOUR NAME", tagline: "Your role · Your city · your@email.com", details: "Short professional summary with experience and goals.", skills: "React, Node.js, UI design", experience: "2024–Present · Freelance designer", education: "", emoji: "💼", colorId: "midnight" };
  if (variant === "certificate") return { ...initialInput, presetId, title: "CERTIFICATE OF ACHIEVEMENT", tagline: "Proudly presented to Ayesha Rahman", emoji: "🌟", colorId: "purple" };
  if (variant === "stream") return { ...initialInput, presetId, title: "LIVE WITH HIMEL", tagline: "Funny moments · Every Friday", emoji: "🔴", colorId: "classic" };
  if (variant === "infographic") return { ...initialInput, presetId, title: "YOUR DATA", tagline: "A clear story · One poster", emoji: "🌟", colorId: "purple" };
  if (variant === "slide") return { ...initialInput, presetId, title: "BIG IDEA", tagline: "One clear message · One slide", emoji: "🚀", colorId: "classic" };
  if (variant === "tshirt") return { ...initialInput, presetId, title: "WEAR THE FUN", tagline: "Original idea · Made by you", emoji: "👕", colorId: "forest" };
  if (variant === "thumbnail") return { ...initialInput, presetId, title: "I TRIED THIS!", tagline: "You won't believe the result", emoji: "😱", colorId: "classic" };
  if (variant === "book") return { ...initialInput, presetId, title: "THE LAST LAUGH", tagline: "A novel by Himel", emoji: "🌟", colorId: "purple" };
  if (variant === "invitation") return { ...initialInput, presetId, title: "Ayesha & Rahim", tagline: "12 December 2027 · Dhaka", emoji: "💍", colorId: "purple" };
  if (variant === "eid") return { ...initialInput, presetId, title: "EID MUBARAK", tagline: "Joy, peace and togetherness", emoji: "🌙", colorId: "forest" };
  if (variant === "ramadan") return { ...initialInput, presetId, title: "RAMADAN KAREEM", tagline: "A month of reflection", emoji: "🕌", colorId: "purple" };
  return { ...initialInput, presetId };
}

export function SocialCardMaker({ initialPreset, variant = "profile" }: SocialCardMakerProps) {
  const { t, language } = useLanguage();
  const defaultPreset = variant === "cv" ? "cv" : variant === "certificate" ? "certificate" : variant === "stream" ? "stream-overlay" : variant === "infographic" ? "infographic" : variant === "slide" ? "slide" : variant === "tshirt" ? "t-shirt" : variant === "thumbnail" ? "youtube-thumbnail" : variant === "book" ? "book-cover" : variant === "invitation" ? "invitation-card" : variant === "eid" ? "eid-card" : variant === "ramadan" ? "ramadan-card" : "facebook-profile";
  const firstInput = getInitialInput(initialPreset ?? defaultPreset, variant);
  const availablePresets = SOCIAL_PRESETS.filter((preset) => {
    if (variant === "cv") return preset.id === "cv";
    if (variant === "certificate") return preset.id === "certificate";
    if (variant === "stream") return preset.id === "stream-overlay";
    if (variant === "infographic") return preset.id === "infographic";
    if (variant === "slide") return preset.id === "slide";
    if (variant === "tshirt") return preset.id === "t-shirt";
    if (variant === "thumbnail") return preset.id === "youtube-thumbnail";
    if (variant === "book") return preset.id === "book-cover";
    if (variant === "invitation") return preset.id === "invitation-card";
    if (variant === "eid") return preset.id === "eid-card";
    if (variant === "ramadan") return preset.id === "ramadan-card";
    return preset.id !== "youtube-thumbnail" && preset.id !== "book-cover" && preset.id !== "invitation-card" && preset.id !== "eid-card" && preset.id !== "ramadan-card" && preset.id !== "t-shirt" && preset.id !== "slide" && preset.id !== "infographic" && preset.id !== "stream-overlay" && preset.id !== "certificate" && preset.id !== "cv";
  });
  const headingKey = variant === "cv" ? "cvMaker" : variant === "certificate" ? "certificateMaker" : variant === "stream" ? "streamOverlayMaker" : variant === "infographic" ? "infographicMaker" : variant === "slide" ? "slideMaker" : variant === "tshirt" ? "tshirtMaker" : variant === "thumbnail" ? "youtubeThumbnailMaker" : variant === "book" ? "bookCoverMaker" : variant === "invitation" ? "invitationMaker" : variant === "eid" ? "eidCardMaker" : variant === "ramadan" ? "ramadanCardMaker" : "profileCoverMaker";
  const descriptionKey = variant === "cv" ? "cvMakerDescription" : variant === "certificate" ? "certificateMakerDescription" : variant === "stream" ? "streamOverlayMakerDescription" : variant === "infographic" ? "infographicMakerDescription" : variant === "slide" ? "slideMakerDescription" : variant === "tshirt" ? "tshirtMakerDescription" : variant === "thumbnail" ? "youtubeThumbnailMakerDescription" : variant === "book" ? "bookCoverMakerDescription" : variant === "invitation" ? "invitationMakerDescription" : variant === "eid" ? "eidCardMakerDescription" : variant === "ramadan" ? "ramadanCardMakerDescription" : "profileCoverMakerDescription";
  const supportsAnimation = variant === "profile" || variant === "thumbnail" || variant === "invitation" || variant === "book" || variant === "tshirt" || variant === "eid" || variant === "ramadan" || variant === "infographic" || variant === "certificate" || variant === "cv";
  const titleLabelKey = variant === "cv" ? "cvNameLabel" : "socialTitle";
  const taglineLabelKey = variant === "cv" ? "cvRoleLabel" : "socialTagline";
  const [title, setTitle] = useState(firstInput.title);
  const [tagline, setTagline] = useState(firstInput.tagline);
  const [details, setDetails] = useState(firstInput.details ?? "");
  const [skills, setSkills] = useState(firstInput.skills ?? "");
  const [experience, setExperience] = useState(firstInput.experience ?? "");
  const [education, setEducation] = useState(firstInput.education ?? "");
  const [presetId, setPresetId] = useState<SocialPresetId>(firstInput.presetId);
  const [emoji, setEmoji] = useState(firstInput.emoji);
  const [colorId, setColorId] = useState<MemeColorId>(firstInput.colorId);
  const [showGuides, setShowGuides] = useState(true);
  const [animatePreview, setAnimatePreview] = useState(false);
  const [chartType, setChartType] = useState<SocialChartType>("bar");
  const [chart, setChart] = useState<SocialChartDatum[]>(() => DEFAULT_SOCIAL_CHART.map((datum) => ({ ...datum })));
  const [csvText, setCsvText] = useState(() => formatChartCsv(DEFAULT_SOCIAL_CHART));
  const [design, setDesign] = useState<PosterDesign>(() => createSocialCardDesign({ ...firstInput, skillsLabel: variant === "cv" ? t("cvSkillsHeading") : undefined, experienceLabel: variant === "cv" ? t("cvExperienceHeading") : undefined, educationLabel: variant === "cv" ? t("cvEducationHeading") : undefined }));
  const [slides, setSlides] = useState<SlideEntry[]>(() => [{ input: { ...firstInput }, design }]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [snapshots, setSnapshots] = useState<SlideSnapshot[]>([]);
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState(false);
  const [printDeck, setPrintDeck] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (variant !== "slide") return;
    setSnapshots(readSlideHistory(window.localStorage.getItem(SLIDE_HISTORY_STORAGE_KEY)));
  }, [variant]);

  useEffect(() => {
    if (!printDeck) return;
    const finishPrinting = () => setPrintDeck(false);
    window.addEventListener("afterprint", finishPrinting, { once: true });
    window.print();
    return () => window.removeEventListener("afterprint", finishPrinting);
  }, [printDeck]);

  function edit() {
    setDirty(true);
    setMessage("");
    setError("");
  }

  function updateChart(index: number, patch: Partial<SocialChartDatum>) {
    setChart((current) => current.map((datum, itemIndex) => itemIndex === index ? { ...datum, ...patch } : datum));
    edit();
  }

  function applyCsv() {
    try {
      const next = parseSocialChartCsv(csvText);
      setChart(next);
      setCsvText(formatChartCsv(next));
      edit();
      setMessage(t("infographicCsvLoaded"));
      setError("");
    } catch {
      setMessage("");
      setError(t("invalidSocialChart"));
    }
  }

  function generate(event: FormEvent) {
    event.preventDefault();
    try {
      const nextSkills = variant === "cv" ? normalizeCvSkills(skills) : [];
      const nextExperience = variant === "cv" ? normalizeCvExperience(experience) : [];
      const nextEducation = variant === "cv" ? normalizeCvEducation(education) : [];
      const next = createSocialCardDesign({ title, tagline, presetId, emoji, colorId, details: variant === "cv" ? details : undefined, skills: variant === "cv" ? nextSkills.join(", ") : undefined, skillsLabel: variant === "cv" ? t("cvSkillsHeading") : undefined, experience: variant === "cv" ? nextExperience.join("\n") : undefined, experienceLabel: variant === "cv" ? t("cvExperienceHeading") : undefined, education: variant === "cv" ? nextEducation.join("\n") : undefined, educationLabel: variant === "cv" ? t("cvEducationHeading") : undefined, chart: variant === "infographic" ? chart : undefined, chartType: variant === "infographic" ? chartType : undefined });
      const nextTitle = next.elements.find((element) => element.id === "social-title")?.text ?? "";
      const nextTagline = next.elements.find((element) => element.id === "social-tagline")?.text ?? "";
      setTitle(nextTitle);
      setTagline(nextTagline);
      if (variant === "cv") {
        setDetails(next.elements.find((element) => element.id === "social-details")?.text ?? "");
        setSkills(nextSkills.join(", "));
        setExperience(nextExperience.join("\n"));
        setEducation(nextEducation.join("\n"));
      }
      if (variant === "infographic") {
        const normalizedChart = chart.map((datum, index) => ({ ...datum, label: next.elements.find((element) => element.id === `social-chart-label-${index}`)?.text ?? datum.label }));
        setChart(normalizedChart);
        setCsvText(formatChartCsv(normalizedChart));
      }
      setDesign(next);
      if (variant === "slide") {
        setSlides((current) => current.map((entry, index) => index === activeSlide ? { input: { title: nextTitle, tagline: nextTagline, presetId, emoji, colorId }, design: next } : entry));
      }
      setDirty(false);
      setMessage(t("socialCardReady"));
      setError("");
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : "";
      const key = code === "invalid_social_tagline" ? "invalidSocialTagline"
        : code === "invalid_social_details" ? "invalidSocialDetails"
          : code === "invalid_cv_skills" ? "invalidCvSkills"
            : code === "invalid_cv_experience" ? "invalidCvExperience"
              : code === "invalid_cv_education" ? "invalidCvEducation"
                : code === "invalid_social_preset" ? "invalidSocialPreset"
            : code === "invalid_social_emoji" ? "invalidSocialEmoji"
              : code === "invalid_social_color" ? "invalidSocialColor"
                : code === "invalid_social_chart" ? "invalidSocialChart" : "invalidSocialTitle";
      setDirty(true);
      setMessage("");
      setError(t(key));
    }
  }

  async function download(format: "png" | "jpg" | "webm") {
    if (dirty) return;
    setPending(true);
    setError("");
    try {
      const blob = format === "webm" ? await renderPosterAnimation(design, "social-emoji") : await renderPoster(design, format);
      downloadBlob(blob, `himel-${presetId}.${format}`);
      setMessage(t(format === "webm" ? "socialCardVideoDownloaded" : "socialCardDownloaded"));
    } catch {
      setMessage("");
      setError(t("socialCardExportFailed"));
    } finally {
      setPending(false);
    }
  }

  function restoreSlide(entry: SlideEntry) {
    setTitle(entry.input.title);
    setTagline(entry.input.tagline);
    setPresetId(entry.input.presetId);
    setEmoji(entry.input.emoji);
    setColorId(entry.input.colorId);
    setDesign(entry.design);
    setDirty(false);
    setMessage("");
    setError("");
  }

  function selectSlide(index: number) {
    if (dirty || pending || index === activeSlide) return;
    const entry = slides[index];
    if (!entry) return;
    setActiveSlide(index);
    restoreSlide(entry);
  }

  function duplicateSlide() {
    if (variant !== "slide" || dirty || pending) return;
    const entry = slides[activeSlide];
    if (!entry) return;
    const copy = copySlideEntry(entry);
    setSlides((current) => [...current.slice(0, activeSlide + 1), copy, ...current.slice(activeSlide + 1)]);
    setActiveSlide(activeSlide + 1);
    restoreSlide(copy);
    setMessage(t("slideDuplicated"));
  }

  function moveSlide(direction: -1 | 1) {
    if (variant !== "slide" || dirty || pending) return;
    const nextIndex = activeSlide + direction;
    const entry = slides[activeSlide];
    const sibling = slides[nextIndex];
    if (!entry || !sibling) return;
    const next = [...slides];
    next[activeSlide] = sibling;
    next[nextIndex] = entry;
    setSlides(next);
    setActiveSlide(nextIndex);
    setMessage(t("slideMoved"));
    setError("");
  }

  function deleteSlide() {
    if (variant !== "slide" || dirty || pending || slides.length <= 1) return;
    const remaining = slides.filter((_, index) => index !== activeSlide);
    const nextIndex = Math.min(activeSlide, remaining.length - 1);
    const nextEntry = remaining[nextIndex];
    if (!nextEntry) return;
    setSlides(remaining);
    setActiveSlide(nextIndex);
    restoreSlide(nextEntry);
    setMessage(t("slideDeleted"));
  }

  function printWholeDeck() {
    if (variant !== "slide" || dirty || pending || printDeck) return;
    setPrintDeck(true);
  }

  function downloadDeck() {
    if (dirty) return;
    try {
      const blob = new Blob([serializeSlideDeck(slides.map((entry) => entry.design))], { type: "application/json;charset=utf-8" });
      downloadBlob(blob, "himel-slide-deck.json");
      setMessage(t("slideDeckDownloaded"));
      setError("");
    } catch {
      setMessage("");
      setError(t("slideDeckExportFailed"));
    }
  }

  function saveSnapshot() {
    if (variant !== "slide" || dirty || pending) return;
    try {
      const snapshot = createSlideSnapshot(slides.map((entry) => entry.design), crypto.randomUUID(), Date.now());
      const next = addSlideSnapshot(snapshots, snapshot);
      window.localStorage.setItem(SLIDE_HISTORY_STORAGE_KEY, JSON.stringify(next));
      setSnapshots(next);
      setMessage(t("slideSnapshotSaved"));
      setError("");
    } catch {
      setMessage("");
      setError(t("slideHistoryStorageFailed"));
    }
  }

  function restoreSnapshot(snapshot: SlideSnapshot) {
    if (variant !== "slide" || dirty || pending || !window.confirm(t("slideRestoreConfirm"))) return;
    const restored = snapshot.deck.slides.map((slide) => slideEntryFromDesign(slide));
    const first = restored[0];
    if (!first) return;
    setSlides(restored);
    setActiveSlide(0);
    restoreSlide(first);
    setMessage(t("slideSnapshotRestored"));
  }

  return (
    <main className={`simple-page tool-page meme-page social-card-page ${variant === "certificate" ? "certificate-page" : variant === "cv" ? "cv-page" : variant === "infographic" ? "infographic-page" : variant === "book" ? "book-page" : variant === "thumbnail" ? "thumbnail-page" : variant === "invitation" ? "invitation-page" : variant === "tshirt" ? "tshirt-page" : variant === "slide" ? "slide-page" : variant === "eid" ? "eid-page" : variant === "ramadan" ? "ramadan-page" : ""}`}>
      <div className="page-heading"><div><span className="eyebrow">{t("freeTools")}</span><h1>{t(headingKey)}</h1><p>{t(descriptionKey)}</p></div></div>
      <div className="meme-builder">
        <section className="tool-card meme-controls">
          {variant === "slide" && <div className="slide-tabs" role="group" aria-label={t("slideTabs")}>
            {slides.map((_, index) => <button key={index} className="slide-tab" type="button" aria-pressed={activeSlide === index} disabled={dirty || pending} onClick={() => selectSlide(index)}>{t("slideTab")} {index + 1}</button>)}
            <button className="slide-tab slide-duplicate" type="button" disabled={dirty || pending} onClick={duplicateSlide}>{t("duplicateSlide")}</button>
            <button className="slide-tab slide-delete" type="button" disabled={dirty || pending || slides.length === 1} onClick={deleteSlide}>{t("deleteSlide")}</button>
            <button className="slide-tab slide-move" type="button" disabled={dirty || pending || activeSlide === 0} onClick={() => moveSlide(-1)}>{t("moveSlideLeft")}</button>
            <button className="slide-tab slide-move" type="button" disabled={dirty || pending || activeSlide === slides.length - 1} onClick={() => moveSlide(1)}>{t("moveSlideRight")}</button>
          </div>}
          {variant === "slide" && <div className="slide-history">
            <div className="slide-history-header">
              <h2>{t("slideHistory")}</h2>
              <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={saveSnapshot}>{t("saveSlideSnapshot")}</button>
            </div>
            <p className="slide-history-note">{t("slideHistoryNote")}</p>
            {snapshots.length > 0 && <ol className="slide-history-list">
              {snapshots.map((snapshot, index) => <li className="slide-history-item" key={snapshot.id}>
                <span>{t("slideSnapshot")} {index + 1} · {new Date(snapshot.createdAt).toLocaleString(language === "bn" ? "bn-BD" : "en-GB", { dateStyle: "medium", timeStyle: "short" })}</span>
                <button className="button button-secondary" type="button" aria-label={`${t("restoreSlideSnapshot")} ${index + 1}`} disabled={dirty || pending} onClick={() => restoreSnapshot(snapshot)}>{t("restoreSlideSnapshot")}</button>
              </li>)}
            </ol>}
          </div>}
          <form className="meme-form" onSubmit={generate} noValidate>
            <label className="field-label" htmlFor="social-preset">{t("socialPreset")}
              <select id="social-preset" aria-label={t("socialPreset")} value={presetId} onChange={(event) => { setPresetId(event.target.value as SocialPresetId); edit(); }}>
                {availablePresets.map((preset) => <option key={preset.id} value={preset.id}>{preset.name[language]}</option>)}
              </select>
            </label>
            <label className="field-label" htmlFor="social-title">{t(titleLabelKey)}
              <input id="social-title" maxLength={60} value={title} onChange={(event) => { setTitle(event.target.value); edit(); }} required />
            </label>
            <label className="field-label" htmlFor="social-tagline">{t(taglineLabelKey)}
              <textarea id="social-tagline" rows={3} maxLength={100} value={tagline} onChange={(event) => { setTagline(event.target.value); edit(); }} />
            </label>
            {variant === "cv" && <label className="field-label" htmlFor="social-details">{t("cvSummaryLabel")}
              <textarea id="social-details" aria-label={t("cvSummaryLabel")} rows={5} maxLength={160} value={details} onChange={(event) => { setDetails(event.target.value); edit(); }} />
            </label>}
            {variant === "cv" && <label className="field-label" htmlFor="social-skills">{t("cvSkillsLabel")}
              <textarea id="social-skills" aria-label={t("cvSkillsLabel")} rows={3} maxLength={200} value={skills} onChange={(event) => { setSkills(event.target.value); edit(); }} />
            </label>}
            {variant === "cv" && <label className="field-label" htmlFor="social-experience">{t("cvExperienceLabel")}
              <textarea id="social-experience" aria-label={t("cvExperienceLabel")} rows={3} maxLength={180} value={experience} onChange={(event) => { setExperience(event.target.value); edit(); }} />
            </label>}
            {variant === "cv" && <label className="field-label" htmlFor="social-education">{t("cvEducationLabel")}
              <textarea id="social-education" aria-label={t("cvEducationLabel")} rows={3} maxLength={120} value={education} onChange={(event) => { setEducation(event.target.value); edit(); }} />
            </label>}
            <label className="field-label" htmlFor="social-emoji">{t("memeEmoji")}
              <select id="social-emoji" aria-label={t("memeEmoji")} value={emoji} onChange={(event) => { setEmoji(event.target.value); edit(); }}>
                {SOCIAL_EMOJIS.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="field-label" htmlFor="social-color">{t("memeColor")}
              <select id="social-color" aria-label={t("memeColor")} value={colorId} onChange={(event) => { setColorId(event.target.value as MemeColorId); edit(); }}>
                {MEME_COLORS.map((color) => <option key={color.id} value={color.id}>{color.name[language]}</option>)}
              </select>
            </label>
            {variant === "infographic" && <fieldset className="social-chart-fields">
              <legend>{t("infographicChart")}</legend>
              <label className="field-label" htmlFor="infographic-chart-type">{t("infographicChartType")}
                <select id="infographic-chart-type" aria-label={t("infographicChartType")} value={chartType} onChange={(event) => { setChartType(event.target.value as SocialChartType); edit(); }}>
                  <option value="bar">{t("infographicBarChart")}</option>
                  <option value="line">{t("infographicLineChart")}</option>
                  <option value="horizontal-bar">{t("infographicHorizontalBarChart")}</option>
                  <option value="lollipop">{t("infographicLollipopChart")}</option>
                  <option value="dot">{t("infographicDotChart")}</option>
                  <option value="step">{t("infographicStepChart")}</option>
                  <option value="combo">{t("infographicComboChart")}</option>
                  <option value="funnel">{t("infographicFunnelChart")}</option>
                </select>
              </label>
              {chart.map((datum, index) => <div className="social-chart-row" key={index}>
                <label className="field-label"><span>{t("infographicChartLabel")} {index + 1}</span>
                  <input aria-label={`${t("infographicChartLabel")} ${index + 1}`} maxLength={12} value={datum.label} onChange={(event) => updateChart(index, { label: event.target.value })} required />
                </label>
                <label className="field-label"><span>{t("infographicChartValue")} {index + 1}</span>
                  <input aria-label={`${t("infographicChartValue")} ${index + 1}`} type="number" min={0} max={100} step="any" value={Number.isFinite(datum.value) ? datum.value : ""} onChange={(event) => updateChart(index, { value: event.target.valueAsNumber })} required />
                </label>
              </div>)}
              <div className="social-csv-fields">
                <label className="field-label" htmlFor="infographic-csv">{t("infographicCsvLabel")}
                  <textarea id="infographic-csv" aria-label={t("infographicCsvLabel")} rows={4} maxLength={200} value={csvText} onChange={(event) => { setCsvText(event.target.value); setMessage(""); setError(""); }} />
                </label>
                <p className="stream-guide-note">{t("infographicCsvNote")}</p>
                <button className="button button-secondary" type="button" disabled={pending} onClick={applyCsv}>{t("infographicCsvApply")}</button>
              </div>
              <p className="stream-guide-note">{t("infographicChartNote")}</p>
            </fieldset>}
            {variant === "stream" && <div className="stream-preview-options">
              <label className="stream-guide-toggle"><input type="checkbox" checked={showGuides} onChange={(event) => setShowGuides(event.target.checked)} />{t("streamGuidesLabel")}</label>
              <p className="stream-guide-note">{t("streamGuidesNote")}</p>
              <label className="stream-guide-toggle"><input type="checkbox" checked={animatePreview} onChange={(event) => setAnimatePreview(event.target.checked)} />{t("streamAnimationLabel")}</label>
              <p className="stream-guide-note">{t("streamAnimationNote")}</p>
            </div>}
            <button className="button button-full" type="submit" disabled={pending}>{t("createSocialCard")}</button>
          </form>
          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="meme-message" role="status">{message}</p>}
          <p className="tool-note">{t(variant === "slide" ? "slideAnimationNote" : supportsAnimation ? "socialCardAnimationNote" : "socialCardLocalNote")}</p>
        </section>
        <section className="tool-card meme-preview-card social-preview" aria-label={t("socialCardPreview")}>
          <h2>{t("socialCardPreview")}</h2>
          {variant === "stream" ? <div className={`stream-preview-wrap${animatePreview ? " stream-preview-animated" : ""}`}>
            <Poster design={design} />
            {showGuides && <div className="stream-guides" aria-hidden="true" />}
          </div> : <Poster design={design} />}
          {variant === "slide" && printDeck && <div className="slide-print-deck" hidden aria-hidden="true">
            {slides.map((entry, index) => <div className="slide-print-page" key={index} data-print-slide={index + 1}><Poster design={entry.design} /></div>)}
          </div>}
          {dirty && <p className="meme-dirty" role="status">{t("memeDirty")}</p>}
          <div className="meme-downloads">
            <button className="button" type="button" disabled={dirty || pending} onClick={() => download("png")}>{t("downloadPng")}</button>
            {variant !== "stream" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => download("jpg")}>{t("downloadJpg")}</button>}
            {supportsAnimation && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => download("webm")}>{t("downloadWebm")}</button>}
            {variant === "slide" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => download("webm")}>{t("downloadSlideWebm")}</button>}
            {variant === "slide" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={downloadDeck}>{t("downloadSlideDeck")}</button>}
            {variant === "slide" && <button className="button button-secondary" type="button" disabled={dirty || pending || printDeck} onClick={() => window.print()}>{t("printSlide")}</button>}
            {variant === "slide" && <button className="button button-secondary" type="button" disabled={dirty || pending || printDeck} onClick={printWholeDeck}>{t("printSlideDeck")}</button>}
            {variant === "certificate" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printCertificate")}</button>}
            {variant === "cv" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printCv")}</button>}
            {variant === "infographic" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printInfographic")}</button>}
            {variant === "book" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printBook")}</button>}
            {variant === "thumbnail" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printThumbnail")}</button>}
            {variant === "invitation" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printInvitation")}</button>}
            {variant === "tshirt" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printTshirt")}</button>}
            {variant === "eid" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printEid")}</button>}
            {variant === "ramadan" && <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printRamadan")}</button>}
          </div>
        </section>
      </div>
    </main>
  );
}
