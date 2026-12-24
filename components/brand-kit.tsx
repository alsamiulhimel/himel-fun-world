"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { BRAND_KIT_STORAGE_KEY, brandKitColors, brandKitCss, brandKitJson, createBrandKit, defaultBrandKit, readBrandKit, type BrandKit as BrandKitModel, type BrandKitInput } from "@/lib/brand-kit";
import { contrastingTextColor, type Harmony } from "@/lib/color";
import { downloadBlob } from "@/lib/export-poster";
import { FONT_PAIRINGS, getFontPairing, type FontPairingId } from "@/lib/font-pairing";

export function BrandKit() {
  const { t, language } = useLanguage();
  const [kit, setKit] = useState<BrandKitModel>({ ...defaultBrandKit });
  const [draft, setDraft] = useState<BrandKitModel>({ ...defaultBrandKit });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const colors = brandKitColors(kit);
  const fonts = getFontPairing(kit.fontPairing);
  const dirty = JSON.stringify(draft) !== JSON.stringify(kit);

  useEffect(() => {
    const restored = readBrandKit(window.localStorage.getItem(BRAND_KIT_STORAGE_KEY));
    setKit(restored);
    setDraft(restored);
  }, []);

  function updateDraft(patch: Partial<BrandKitInput>) {
    setDraft((current) => ({ ...current, ...patch }));
    setMessage("");
    setError("");
  }

  function save(event: FormEvent) {
    event.preventDefault();
    let valid: BrandKitModel;
    try {
      valid = createBrandKit(draft);
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : "";
      setMessage("");
      setError(t(code === "invalid_brand_name" ? "invalidBrandName" : code === "invalid_brand_tagline" ? "invalidBrandTagline" : code === "invalid_hex" ? "invalidHex" : "invalidBrandOptions"));
      return;
    }
    setKit(valid);
    setDraft(valid);
    try {
      window.localStorage.setItem(BRAND_KIT_STORAGE_KEY, JSON.stringify(valid));
      setMessage(t("brandKitSaved"));
      setError("");
    } catch {
      setMessage("");
      setError(t("brandKitStorageFailed"));
    }
  }

  async function copyCss() {
    if (dirty) return;
    try {
      await navigator.clipboard.writeText(brandKitCss(kit));
      setMessage(t("brandCssCopied"));
      setError("");
    } catch {
      setMessage("");
      setError(t("fontCopyFailed"));
    }
  }

  function downloadJson() {
    if (dirty) return;
    try {
      downloadBlob(new Blob([brandKitJson(kit)], { type: "application/json;charset=utf-8" }), "himel-brand-kit.json");
      setMessage(t("brandJsonDownloaded"));
      setError("");
    } catch {
      setMessage("");
      setError(t("brandKitExportFailed"));
    }
  }

  return (
    <main className="simple-page tool-page brand-kit-page">
      <div className="page-heading"><div><span className="eyebrow">{t("freeTools")}</span><h1>{t("brandKit")}</h1><p>{t("brandKitDescription")}</p></div></div>
      <div className="brand-kit-layout">
        <section className="tool-card brand-kit-controls">
          <form className="brand-kit-form" onSubmit={save} noValidate>
            <label className="field-label" htmlFor="brand-name">{t("brandName")}
              <input id="brand-name" value={draft.name} maxLength={60} autoComplete="organization" onChange={(event) => updateDraft({ name: event.target.value })} required />
            </label>
            <label className="field-label" htmlFor="brand-tagline">{t("brandTagline")}
              <input id="brand-tagline" value={draft.tagline} maxLength={100} onChange={(event) => updateDraft({ tagline: event.target.value })} />
            </label>
            <label className="field-label" htmlFor="brand-base-color">{t("baseColorHex")}
              <input id="brand-base-color" value={draft.baseColor} onChange={(event) => updateDraft({ baseColor: event.target.value })} required />
            </label>
            <label className="field-label" htmlFor="brand-color-picker">{t("pickBaseColor")}
              <input id="brand-color-picker" className="palette-picker" type="color" value={/^#[\da-f]{6}$/i.test(draft.baseColor) ? draft.baseColor : "#c1121f"} onChange={(event) => updateDraft({ baseColor: event.target.value })} />
            </label>
            <label className="field-label" htmlFor="brand-harmony">{t("harmony")}
              <select id="brand-harmony" aria-label={t("harmony")} value={draft.harmony} onChange={(event) => updateDraft({ harmony: event.target.value as Harmony })}>
                <option value="analogous">{t("analogous")}</option>
                <option value="complementary">{t("complementary")}</option>
                <option value="triadic">{t("triadic")}</option>
                <option value="monochromatic">{t("monochromatic")}</option>
              </select>
            </label>
            <label className="field-label" htmlFor="brand-font">{t("brandFontPairing")}
              <select id="brand-font" aria-label={t("brandFontPairing")} value={draft.fontPairing} onChange={(event) => updateDraft({ fontPairing: event.target.value as FontPairingId })}>
                {FONT_PAIRINGS.map((font) => <option key={font.id} value={font.id}>{font.name[language]}</option>)}
              </select>
            </label>
            <button className="button button-full" type="submit">{t("saveBrandKit")}</button>
          </form>
          {dirty && <p className="brand-kit-dirty" role="status">{t("brandKitDirty")}</p>}
          {message && <p className="brand-kit-status" role="status">{message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
        </section>
        <section className="tool-card brand-kit-preview-card" aria-label={t("brandKitPreview")}>
          <div className="brand-kit-preview" data-testid="brand-kit-preview" data-font-pairing={kit.fontPairing} style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}>
            <span className="brand-kit-preview-label">{t("brandKitPreview")}</span>
            <h2 data-testid="brand-kit-name" style={{ fontFamily: fonts.headingFamily }}>{kit.name}</h2>
            <p style={{ fontFamily: fonts.bodyFamily }}>{kit.tagline}</p>
            <p className="brand-kit-bangla" lang="bn" style={{ fontFamily: fonts.banglaFamily }}>বাংলা লেখা</p>
          </div>
          <div className="brand-kit-swatches" aria-label={t("brandKitColors")}>
            {colors.map((color, index) => <span key={`${color}-${index}`} data-testid="brand-color" style={{ backgroundColor: color, color: contrastingTextColor(color) }}>{color}</span>)}
          </div>
          <div className="brand-kit-actions">
            <button className="button button-secondary" type="button" disabled={dirty} onClick={copyCss}>{t("copyBrandCss")}</button>
            <button className="button button-secondary" type="button" disabled={dirty} onClick={downloadJson}>{t("downloadBrandJson")}</button>
          </div>
        </section>
      </div>
      <p className="tool-note">{t("brandKitLocalNote")}</p>
    </main>
  );
}
