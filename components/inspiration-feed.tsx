"use client";

import Link from "next/link";
import { useState } from "react";
import { Poster } from "@/components/poster";
import { useLanguage } from "@/components/language-provider";
import { filterInspirationTemplates } from "@/lib/inspiration";
import { categories, getCategory } from "@/lib/templates";

export function InspirationFeed() {
  const { t, language } = useLanguage();
  const [category, setCategory] = useState("all");
  const filtered = filterInspirationTemplates(category);

  return (
    <main className="simple-page inspiration-page">
      <div className="page-heading"><div><span className="eyebrow">{t("inspiration")}</span><h1>{t("inspirationTitle")}</h1><p>{t("inspirationDescription")}</p></div></div>
      <div className="category-list inspiration-categories" aria-label={t("inspirationCategories")}>
        {categories.map((item) => <button key={item.id} type="button" className={category === item.id ? "category active" : "category"} aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>{item.name[language]}</button>)}
      </div>
      {filtered.length === 0 ? <p className="empty-state">{t("noTemplates")}</p> : <div className="inspiration-feed" data-testid="inspiration-feed">
        {filtered.map((template) => <article className="inspiration-card" key={template.id} data-template-id={template.id}>
          <Link href={`/editor/${template.id}`} className="inspiration-poster" aria-label={`${t("editTemplate")}: ${template.title[language]}`}>
            <Poster design={template.design} />
            <span className={`template-badge ${template.premium ? "premium" : ""}`}>{template.premium ? t("premium") : t("free")}</span>
          </Link>
          <div className="inspiration-info">
            <span>{getCategory(template.category)?.name[language]}</span>
            <h2>{template.title[language]}</h2>
            <p>{template.description[language]}</p>
            <Link className="edit-link" href={`/editor/${template.id}`}>{t("useTemplate")} <span>→</span></Link>
          </div>
        </article>)}
      </div>}
    </main>
  );
}
