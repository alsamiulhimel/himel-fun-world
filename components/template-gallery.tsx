"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Poster } from "@/components/poster";
import { useLanguage } from "@/components/language-provider";
import { categories, templates } from "@/lib/templates";

export function TemplateGallery({ popularOnly = false, limit }: { popularOnly?: boolean; limit?: number }) {
  const { t, language } = useLanguage();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return templates.filter((template) => {
      if (popularOnly && !template.popular) return false;
      if (category !== "all" && template.category !== category) return false;
      if (normalized && !`${template.title.en} ${template.title.bn} ${template.description.en} ${template.description.bn}`.toLowerCase().includes(normalized)) return false;
      return true;
    }).slice(0, limit ?? templates.length);
  }, [category, query, popularOnly, limit]);

  return (
    <section className="gallery-section">
      {!popularOnly && <div className="gallery-tools">
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("search")} aria-label={t("search")} />
        </label>
        <div className="category-list" aria-label="Categories">
          {categories.map((item) => <button key={item.id} type="button" className={category === item.id ? "category active" : "category"} onClick={() => setCategory(item.id)}>{item.name[language]}</button>)}
        </div>
      </div>}
      {filtered.length === 0 ? <p className="empty-state">{t("noTemplates")}</p> : <div className="template-grid">
        {filtered.map((template) => <article className="template-card" key={template.id} data-template-id={template.id}>
          <Link href={`/editor/${template.id}`} className="template-poster-link" aria-label={`${t("editTemplate")}: ${template.title[language]}`}>
            <Poster design={template.design} />
            <span className={`template-badge ${template.premium ? "premium" : ""}`}>{template.premium ? t("premium") : t("free")}</span>
          </Link>
          <div className="template-info">
            <div><h3>{template.title[language]}</h3><p>{template.description[language]}</p></div>
            <Link className="edit-link" href={`/editor/${template.id}`}>{t("editTemplate")} <span>→</span></Link>
          </div>
        </article>)}
      </div>}
    </section>
  );
}
