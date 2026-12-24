"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { ACHIEVEMENTS, ACHIEVEMENT_CHANGED_EVENT, ACHIEVEMENT_STORAGE_KEY, achievementPoints, achievementProgress, defaultAchievementState, readAchievementState } from "@/lib/achievements";

export function AchievementsView() {
  const { t } = useLanguage();
  const [state, setState] = useState({ ...defaultAchievementState });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const refresh = () => setState(readAchievementState(window.localStorage.getItem(ACHIEVEMENT_STORAGE_KEY)));
    refresh();
    setLoaded(true);
    window.addEventListener(ACHIEVEMENT_CHANGED_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(ACHIEVEMENT_CHANGED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const unlockedCount = ACHIEVEMENTS.filter((achievement) => achievementProgress(state, achievement).unlocked).length;
  const points = achievementPoints(state);

  return (
    <main className="simple-page tool-page achievements-page">
      <section className="tool-card achievements-card">
        <div className="tool-icon" aria-hidden="true">🏆</div>
        <span className="eyebrow">{t("games")}</span>
        <h1>{t("achievementsTitle")}</h1>
        <p className="tool-description">{t("achievementsDescription")}</p>
        <div className="achievement-summary">
          <strong data-testid="achievement-summary">{unlockedCount} / {ACHIEVEMENTS.length} {t("achievementUnlocked")}</strong>
          <progress max={ACHIEVEMENTS.length} value={unlockedCount} aria-label={t("achievementProgress")}>{unlockedCount} / {ACHIEVEMENTS.length}</progress>
          <div className="achievement-points">
            <span>{t("achievementPointsLabel")}</span>
            <strong data-testid="achievement-points">{points} {t("achievementPointsUnit")}</strong>
            <small>{t("achievementPointsNote")}</small>
          </div>
        </div>
        <div className="achievements-grid">
          {ACHIEVEMENTS.map((achievement) => {
            const progress = achievementProgress(state, achievement);
            return <article key={achievement.id} className={`achievement-card${progress.unlocked ? " is-unlocked" : ""}`} data-testid="achievement-card" data-achievement-id={achievement.id}>
              <span className="achievement-icon" aria-hidden="true">{achievement.icon}</span>
              <h2>{t(achievement.titleKey)}</h2>
              <p>{t(achievement.descriptionKey)}</p>
              <small data-testid={`achievement-progress-${achievement.id}`}>{progress.value} / {progress.target}</small>
              <strong className="achievement-status">{progress.unlocked ? t("achievementUnlocked") : t("achievementLocked")}</strong>
            </article>;
          })}
        </div>
        <p className="tool-note">{loaded ? t("achievementLocalNote") : t("loading")}</p>
      </section>
    </main>
  );
}
