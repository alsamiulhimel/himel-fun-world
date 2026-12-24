"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { tutorials } from "@/lib/tutorials";

export function TutorialsIndex() {
  const { language, t } = useLanguage();
  return (
    <main className="simple-page tool-page tutorial-page">
      <div className="page-heading"><div><span className="eyebrow">{t("freeTools")}</span><h1>{t("tutorialsTitle")}</h1><p>{t("tutorialsDescription")}</p></div></div>
      <div className="tutorial-list">
        {tutorials.map((tutorial) => <article className="tool-card tutorial-card" key={tutorial.id} aria-labelledby={`tutorial-${tutorial.id}`}>
          <div className="tutorial-meta"><span aria-hidden="true">🎓</span><span>{tutorial.minutes} {t("tutorialMinutes")}</span></div>
          <h2 id={`tutorial-${tutorial.id}`}>{tutorial.title[language]}</h2>
          <p className="tutorial-description">{tutorial.description[language]}</p>
          <ol className="tutorial-steps" aria-label={t("tutorialStepsLabel")}>
            {tutorial.steps.map((step, index) => <li key={`${tutorial.id}-${index}`}>
              <span className="tutorial-step-number" aria-hidden="true">{index + 1}</span>
              <div><h3>{step.title[language]}</h3><p>{step.body[language]}</p></div>
            </li>)}
          </ol>
          <Link className="button" href="/editor/funny-face">{t("startCreating")} →</Link>
          <p className="tool-note">{t("tutorialOriginalNote")}</p>
        </article>)}
      </div>
    </main>
  );
}
