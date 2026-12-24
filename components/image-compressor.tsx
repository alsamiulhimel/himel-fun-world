"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { convertImage } from "@/lib/image-browser";
import { formatBytes, IMAGE_FORMATS, imageExtension, validateImageFile, type ImageFormat } from "@/lib/image";

type Result = { url: string; blob: Blob; width: number; height: number; extension: string };

export function ImageCompressor() {
  const { t } = useLanguage();
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<ImageFormat>("image/webp");
  const [quality, setQuality] = useState(0.8);
  const [maxDimension, setMaxDimension] = useState(1920);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => () => {
    if (result) URL.revokeObjectURL(result.url);
  }, [result]);

  function selectFile(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;
    setResult(null);
    setFile(selected);
    setError("");
    if (selected) {
      try {
        validateImageFile(selected);
      } catch (caught) {
        const code = caught instanceof Error ? caught.message : "";
        setFile(null);
        setError(t(code === "image_too_large" ? "imageTooLarge" : code === "empty_image" ? "emptyImage" : "invalidImageType"));
      }
    }
  }

  async function convert(event: FormEvent) {
    event.preventDefault();
    if (!file) {
      setError(t("imageRequired"));
      return;
    }
    setPending(true);
    setError("");
    try {
      const converted = await convertImage(file, format, quality, maxDimension);
      setResult({ ...converted, url: URL.createObjectURL(converted.blob) });
    } catch (caught) {
      const code = caught instanceof Error ? caught.message : "";
      setError(t(code === "invalid_quality" ? "invalidQuality" : code === "invalid_dimension" ? "invalidDimension" : "imageConversionFailed"));
    } finally {
      setPending(false);
    }
  }

  function download() {
    if (!result) return;
    const anchor = document.createElement("a");
    anchor.href = result.url;
    anchor.download = `himel-image.${result.extension}`;
    anchor.click();
  }

  return (
    <main className="simple-page tool-page">
      <section className="tool-card image-tool-card">
        <div className="tool-icon" aria-hidden="true">🖼️</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("imageCompressor")}</h1>
        <p className="tool-description">{t("imageCompressorDescription")}</p>
        <form className="image-form" onSubmit={convert}>
          <label className="field-label" htmlFor="image-file">{t("chooseImage")}
            <input id="image-file" data-testid="image-input" type="file" accept={IMAGE_FORMATS.join(",")} onChange={selectFile} />
          </label>
          {file && <p className="image-file-meta">{file.name} · {formatBytes(file.size)}</p>}
          <div className="image-options">
            <label className="field-label" htmlFor="image-format">{t("outputFormat")}
              <select id="image-format" aria-label={t("outputFormat")} value={format} onChange={(event) => setFormat(event.target.value as ImageFormat)}>
                <option value="image/webp">WebP</option>
                <option value="image/jpeg">JPEG</option>
                <option value="image/png">PNG</option>
              </select>
            </label>
            <label className="field-label" htmlFor="image-quality">{t("imageQuality")}: {Math.round(quality * 100)}%
              <input id="image-quality" type="range" min="0.1" max="1" step="0.05" value={quality} disabled={format === "image/png"} onChange={(event) => setQuality(Number(event.target.value))} />
            </label>
            <label className="field-label" htmlFor="max-dimension">{t("maxDimension")}
              <input id="max-dimension" type="number" min="16" max="4096" step="1" value={maxDimension} onChange={(event) => setMaxDimension(Number(event.target.value))} required />
            </label>
          </div>
          <button className="button button-full" type="submit" disabled={pending || !file}>{pending ? t("loading") : t("convertImage")}</button>
        </form>
        {result && <div className="image-result" role="status" data-testid="image-result">
          <img src={result.url} alt={t("convertedPreview")} />
          <div><strong>{result.width} × {result.height}</strong><span>{result.blob.type} · {formatBytes(result.blob.size)}</span></div>
          <button className="button button-secondary" type="button" onClick={download}>{t("downloadImage")} .{imageExtension(result.blob.type as ImageFormat)}</button>
        </div>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="tool-note">{t("imageLocalNote")}</p>
      </section>
    </main>
  );
}
