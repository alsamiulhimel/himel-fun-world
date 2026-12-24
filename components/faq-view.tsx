"use client";

import { useLanguage } from "@/components/language-provider";
import { faqEntries } from "@/lib/faq";

export function FaqView() {
  const { language, t } = useLanguage();
  return (
    <main className="simple-page tool-page faq-page">
      <div className="page-heading"><div><span className="eyebrow">{t("freeTools")}</span><h1>{t("faqTitle")}</h1><p>{t("faqDescription")}</p></div></div>
      <div className="faq-list">
        {faqEntries.map((entry) => <details className="tool-card faq-item" key={entry.id}>
          <summary aria-controls={`faq-answer-${entry.id}`}><span>{entry.question[language]}</span><span className="faq-toggle" aria-hidden="true">+</span></summary>
          <p className="faq-answer" id={`faq-answer-${entry.id}`}>{entry.answer[language]}</p>
        </details>)}
      </div>
      <p className="tool-note faq-note">{t("faqLegalNote")}</p>
    </main>
  );
}
