"use client";

import Link from "next/link";
import { useState } from "react";
import { Poster } from "@/components/poster";
import { useLanguage } from "@/components/language-provider";
import { filterInspirationTemplates } from "@/lib/inspiration";
import { holidayCalendarContent, holidaySuggestions } from "@/lib/holidays";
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
      <section className="gallery-section" aria-labelledby="holiday-calendar-title" style={{ marginTop: 48 }}>
        <div className="section-heading"><div><span className="eyebrow">{t("inspiration")}</span><h2 id="holiday-calendar-title">{holidayCalendarContent.title[language]}</h2><p className="stream-guide-note">{holidayCalendarContent.description[language]}</p></div></div>
        <div className="template-grid">
          {holidaySuggestions.map((holiday) => <article className="template-card" key={holiday.id} data-holiday-id={holiday.id}>
            <div className="inspiration-info">
              <span><time dateTime={`--${holiday.monthDay}`}>{holiday.dateLabel[language]}</time></span>
              <h2>{holiday.name[language]}</h2>
              <p>{holiday.suggestion[language]}</p>
              <Link className="edit-link" href={`/editor/${holiday.templateId}`} aria-label={`${holidayCalendarContent.cta[language]}: ${holiday.name[language]}`}>{holidayCalendarContent.cta[language]} <span>→</span></Link>
            </div>
          </article>)}
        </div>
      </section>
    </main>
  );
}
