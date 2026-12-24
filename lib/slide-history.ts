import type { PosterDesign } from "@/lib/design";
import { createSlideDeck, parseSlideDeck, type SlideDeck } from "@/lib/slide-deck";

export const SLIDE_HISTORY_STORAGE_KEY = "hfw-slide-history-v1";
export const MAX_SLIDE_SNAPSHOTS = 5;

export type SlideSnapshot = {
  id: string;
  createdAt: string;
  deck: SlideDeck;
};

function parseSnapshot(value: unknown): SlideSnapshot | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const candidate = value as Record<string, unknown>;
  if (typeof candidate.id !== "string" || !candidate.id.trim() || candidate.id.length > 100 || typeof candidate.createdAt !== "string" || !Number.isFinite(Date.parse(candidate.createdAt))) return null;
  const deck = parseSlideDeck(candidate.deck);
  if (!deck) return null;
  return { id: candidate.id, createdAt: new Date(candidate.createdAt).toISOString(), deck };
}

export function createSlideSnapshot(slides: readonly PosterDesign[], id: string, now: number): SlideSnapshot {
  if (!id.trim() || id.length > 100 || !Number.isFinite(now) || !Number.isFinite(new Date(now).getTime())) throw new Error("invalid_slide_snapshot");
  const snapshot = { id, createdAt: new Date(now).toISOString(), deck: createSlideDeck(slides) };
  return parseSnapshot(snapshot) as SlideSnapshot;
}

export function addSlideSnapshot(snapshots: readonly SlideSnapshot[], snapshot: SlideSnapshot): SlideSnapshot[] {
  const valid = parseSnapshot(snapshot);
  if (!valid) throw new Error("invalid_slide_snapshot");
  if (snapshots.some((item) => item.id === valid.id)) throw new Error("duplicate_slide_snapshot");
  return [valid, ...snapshots].slice(0, MAX_SLIDE_SNAPSHOTS);
}

export function parseSlideHistory(value: unknown): SlideSnapshot[] {
  if (!Array.isArray(value) || value.length > MAX_SLIDE_SNAPSHOTS) return [];
  const snapshots: SlideSnapshot[] = [];
  const ids = new Set<string>();
  for (const candidate of value) {
    const snapshot = parseSnapshot(candidate);
    if (!snapshot || ids.has(snapshot.id)) continue;
    snapshots.push(snapshot);
    ids.add(snapshot.id);
  }
  return snapshots;
}

export function readSlideHistory(raw: string | null): SlideSnapshot[] {
  if (!raw) return [];
  try {
    return parseSlideHistory(JSON.parse(raw));
  } catch {
    return [];
  }
}
