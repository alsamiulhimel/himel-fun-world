"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { Poster } from "@/components/poster";
import { ShareButtons } from "@/components/share-buttons";
import { useLanguage } from "@/components/language-provider";
import { createTextElement, moveElement, removeElement, updateElement, type PosterDesign, type PosterTemplate } from "@/lib/design";
import { downloadBlob, renderPoster } from "@/lib/export-poster";

type User = { id: string; name: string; email: string };

export function PosterEditor({ template, initialProjectId }: { template: PosterTemplate; initialProjectId?: string }) {
  const { t, language } = useLanguage();
  const [design, setDesign] = useState<PosterDesign>(() => structuredClone(template.design));
  const [selectedId, setSelectedId] = useState<string | null>("title");
  const [name, setName] = useState(template.title[language]);
  const [projectId, setProjectId] = useState(initialProjectId);
  const [user, setUser] = useState<User | null>(null);
  const [favorite, setFavorite] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const selected = useMemo(() => design.elements.find((element) => element.id === selectedId), [design.elements, selectedId]);

  useEffect(() => {
    fetch("/api/auth/me").then((response) => response.json()).then((data: { user: User | null }) => setUser(data.user)).catch(() => setUser(null));
  }, []);

  useEffect(() => {
    if (!user) return;
    fetch("/api/favorites").then((response) => response.ok ? response.json() : { favorites: [] }).then((data: { favorites: { templateId: string }[] }) => {
      setFavorite(data.favorites.some((item) => item.templateId === template.id));
    }).catch(() => undefined);
  }, [user, template.id]);

  useEffect(() => {
    if (!initialProjectId) return;
    fetch(`/api/projects/${initialProjectId}`).then((response) => response.ok ? response.json() : null).then((data: { project: { name: string; data: PosterDesign } } | null) => {
      if (data) {
        setName(data.project.name);
        setDesign(data.project.data);
      }
    }).catch(() => setMessage(t("error")));
  }, [initialProjectId, t]);

  function patchSelected(patch: Parameters<typeof updateElement>[2]) {
    if (!selectedId) return;
    setDesign((current) => ({ ...current, elements: updateElement(current.elements, selectedId, patch) }));
  }

  function addText() {
    const element = createTextElement(design, language === "bn" ? "আপনার টেক্সট" : "Your text");
    setDesign((current) => ({ ...current, elements: [...current.elements, element] }));
    setSelectedId(element.id);
  }

  function uploadImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5_000_000) {
      setMessage(t("error"));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const id = `image-${Date.now()}`;
      const element = { id, type: "image" as const, x: design.width / 2, y: design.height / 2, width: 420, height: 420, rotation: 0, src: reader.result, opacity: 1 };
      setDesign((current) => ({ ...current, elements: [...current.elements, element] }));
      setSelectedId(id);
      if (user) {
        fetch("/api/assets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: file.name, type: file.type, data: reader.result }) }).catch(() => undefined);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  }

  async function save() {
    if (!user) {
      setMessage(t("authRequired"));
      return;
    }
    setPending(true);
    setMessage("");
    const response = await fetch(projectId ? `/api/projects/${projectId}` : "/api/projects", {
      method: projectId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, templateId: template.id, data: design }),
    });
    const data = await response.json() as { project?: { id: string }; error?: string };
    setPending(false);
    if (!response.ok) {
      setMessage(data.error ?? t("error"));
      return;
    }
    if (data.project) setProjectId(data.project.id);
    setMessage(t("saved"));
  }

  async function toggleFavorite() {
    if (!user) {
      setMessage(t("authRequired"));
      return;
    }
    const response = await fetch(`/api/favorites/${template.id}`, { method: favorite ? "DELETE" : "PUT" });
    if (response.ok) setFavorite(!favorite);
  }

  async function download(format: "png" | "jpg") {
    setPending(true);
    try {
      const blob = await renderPoster(design, format);
      downloadBlob(blob, `${template.id}.${format}`);
      if (user) await fetch("/api/downloads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ templateId: template.id, format }) });
    } catch {
      setMessage(t("error"));
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="editor-page">
      <div className="editor-heading">
        <div><Link href="/templates" className="back-link">← {t("templates")}</Link><h1>{t("editor")}</h1><p>{template.title[language]}</p></div>
        <span className={`template-badge ${template.premium ? "premium" : ""}`}>{template.premium ? t("premium") : t("free")}</span>
      </div>
      <div className="editor-layout">
        <aside className="editor-panel">
          <label className="field-label">{t("projectName")}<input value={name} maxLength={120} onChange={(event) => setName(event.target.value)} /></label>
          <div className="panel-actions">
            <button className="button button-secondary" type="button" onClick={addText}>＋ {t("addText")}</button>
            <label className="button button-secondary upload-button">{t("uploadImage")}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={uploadImage} /></label>
          </div>
          <div className="panel-section">
            <h2>{selected ? `${t("text")} · ${selected.id}` : t("selectElement")}</h2>
            {selected && <>
              {(selected.type === "text" || selected.type === "emoji") && <label className="field-label">{t("text")}<textarea value={selected.text ?? ""} onChange={(event) => patchSelected({ text: event.target.value })} rows={3} /></label>}
              {selected.type === "text" && <>
                <label className="field-label">{t("fontSize")}<input type="range" min="16" max="180" value={selected.fontSize ?? 64} onChange={(event) => patchSelected({ fontSize: Number(event.target.value) })} /><span>{selected.fontSize}</span></label>
                <label className="field-label">{t("color")}<input type="color" value={selected.color ?? "#ffffff"} onChange={(event) => patchSelected({ color: event.target.value })} /></label>
              </>}
              <label className="field-label">Rotation<input type="range" min="-45" max="45" value={selected.rotation} onChange={(event) => patchSelected({ rotation: Number(event.target.value) })} /><span>{selected.rotation}°</span></label>
              <button className="danger-button" type="button" onClick={() => { setDesign((current) => ({ ...current, elements: removeElement(current.elements, selected.id) })); setSelectedId(null); }}>{t("delete")}</button>
            </>}
          </div>
          <div className="panel-section">
            <h2>{t("background")}</h2>
            <div className="color-row">
              <label>{t("color")}<input aria-label="Background from" type="color" value={design.background.from} onChange={(event) => setDesign((current) => ({ ...current, background: { ...current.background, from: event.target.value } }))} /></label>
              <label>{t("color")}<input aria-label="Background to" type="color" value={design.background.to} onChange={(event) => setDesign((current) => ({ ...current, background: { ...current.background, to: event.target.value } }))} /></label>
            </div>
          </div>
        </aside>
        <section className="editor-stage" aria-label={t("editor")}>
          <Poster design={design} selectedId={selectedId} onSelect={(id) => setSelectedId(id || null)} onMove={(id, x, y) => setDesign((current) => {
            const element = current.elements.find((item) => item.id === id);
            if (!element) return current;
            return { ...current, elements: current.elements.map((item) => item.id === id ? moveElement(item, x - item.x, y - item.y, current) : item) };
          })} />
          <p className="editor-hint">Drag elements · Click to edit</p>
        </section>
        <aside className="editor-actions-panel">
          <button className="button button-full" type="button" disabled={pending} onClick={save}>{pending ? t("loading") : t("save")}</button>
          <button className="button button-secondary button-full" type="button" disabled={pending} onClick={() => download("png")}>{t("downloadPng")}</button>
          <button className="button button-secondary button-full" type="button" disabled={pending} onClick={() => download("jpg")}>{t("downloadJpg")}</button>
          <button className="button button-secondary button-full editor-print-button" type="button" disabled={pending} onClick={() => window.print()}>{t("printEditor")}</button>
          <button className="button button-ghost button-full" type="button" onClick={toggleFavorite}>{favorite ? "★" : "☆"} {favorite ? t("unfavorite") : t("favorite")}</button>
          <ShareButtons path={`/editor/${template.id}`} title={template.title[language]} />
          {message && <div className="editor-message" role="status">{message}{message === t("authRequired") && <Link href="/login">{t("login")} →</Link>}</div>}
        </aside>
      </div>
    </main>
  );
}
