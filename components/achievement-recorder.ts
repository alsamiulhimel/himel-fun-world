"use client";

import { ACHIEVEMENT_CHANGED_EVENT, ACHIEVEMENT_STORAGE_KEY, applyAchievementEvent, readAchievementState, type AchievementEvent } from "@/lib/achievements";

export function recordAchievementEvent(event: AchievementEvent): void {
  try {
    const current = readAchievementState(window.localStorage.getItem(ACHIEVEMENT_STORAGE_KEY));
    const next = applyAchievementEvent(current, event);
    window.localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(ACHIEVEMENT_CHANGED_EVENT));
  } catch {
    return;
  }
}
