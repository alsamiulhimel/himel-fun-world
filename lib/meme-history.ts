import { createMemeDesign, MEME_COLORS, MEME_EMOJIS, validateMemeText, type MemeColorId, type MemeInput } from "@/lib/meme";

export const MEME_HISTORY_STORAGE_KEY = "hfw-meme-history-v1";
export const MAX_MEME_SNAPSHOTS = 5;
export const MAX_MEME_BACKUP_BYTES = 64 * 1024;

export type MemeSnapshotInput = {
  topText: string;
  bottomText: string;
  emoji: string;
  colorId: MemeColorId;
};

export type MemeSnapshot = {
  id: string;
  createdAt: string;
  format: "himel-meme";
  version: 1;
  input: MemeSnapshotInput;
};

export type MemeBackup = {
  format: "himel-meme-backup";
  version: 1;
  input: MemeSnapshotInput;
};

function parseInput(value: unknown): MemeSnapshotInput | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const candidate = value as Record<string, unknown>;
  if (typeof candidate.topText !== "string" || typeof candidate.bottomText !== "string" || typeof candidate.emoji !== "string" || typeof candidate.colorId !== "string") return null;
  const color = MEME_COLORS.find((item) => item.id === candidate.colorId);
  if (!color || !MEME_EMOJIS.includes(candidate.emoji as (typeof MEME_EMOJIS)[number])) return null;
  try {
    const input = { topText: validateMemeText(candidate.topText), bottomText: validateMemeText(candidate.bottomText), emoji: candidate.emoji, colorId: color.id };
    createMemeDesign(input);
    return input;
  } catch {
    return null;
  }
}

function parseSnapshot(value: unknown): MemeSnapshot | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const candidate = value as Record<string, unknown>;
  if (typeof candidate.id !== "string" || !candidate.id.trim() || candidate.id.length > 100 || typeof candidate.createdAt !== "string" || !Number.isFinite(Date.parse(candidate.createdAt)) || candidate.format !== "himel-meme" || candidate.version !== 1) return null;
  const input = parseInput(candidate.input);
  if (!input) return null;
  return { id: candidate.id, createdAt: new Date(candidate.createdAt).toISOString(), format: "himel-meme", version: 1, input };
}

export function createMemeSnapshot(input: MemeInput, id: string, now: number): MemeSnapshot {
  if (!id.trim() || id.length > 100 || !Number.isFinite(now) || !Number.isFinite(new Date(now).getTime())) throw new Error("invalid_meme_snapshot");
  const snapshot = parseSnapshot({ id, createdAt: new Date(now).toISOString(), format: "himel-meme", version: 1, input });
  if (!snapshot) throw new Error("invalid_meme_snapshot");
  return snapshot;
}

export function createMemeBackup(input: MemeInput): MemeBackup {
  const valid = parseInput(input);
  if (!valid) throw new Error("invalid_meme_backup");
  return { format: "himel-meme-backup", version: 1, input: valid };
}

export function serializeMemeBackup(input: MemeInput): string {
  return `${JSON.stringify(createMemeBackup(input), null, 2)}\n`;
}

export function readMemeBackup(raw: string): MemeBackup | null {
  try {
    const value = JSON.parse(raw) as unknown;
    if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
    const candidate = value as Record<string, unknown>;
    if (candidate.format !== "himel-meme-backup" || candidate.version !== 1) return null;
    const input = parseInput(candidate.input);
    return input ? { format: "himel-meme-backup", version: 1, input } : null;
  } catch {
    return null;
  }
}

export function addMemeSnapshot(snapshots: readonly MemeSnapshot[], snapshot: MemeSnapshot): MemeSnapshot[] {
  const valid = parseSnapshot(snapshot);
  if (!valid) throw new Error("invalid_meme_snapshot");
  if (snapshots.some((item) => item.id === valid.id)) throw new Error("duplicate_meme_snapshot");
  return [valid, ...snapshots].slice(0, MAX_MEME_SNAPSHOTS);
}

export function parseMemeHistory(value: unknown): MemeSnapshot[] {
  if (!Array.isArray(value) || value.length > MAX_MEME_SNAPSHOTS) return [];
  const snapshots: MemeSnapshot[] = [];
  const ids = new Set<string>();
  for (const candidate of value) {
    const snapshot = parseSnapshot(candidate);
    if (!snapshot || ids.has(snapshot.id)) continue;
    snapshots.push(snapshot);
    ids.add(snapshot.id);
  }
  return snapshots;
}

export function readMemeHistory(raw: string | null): MemeSnapshot[] {
  if (!raw) return [];
  try {
    return parseMemeHistory(JSON.parse(raw));
  } catch {
    return [];
  }
}
