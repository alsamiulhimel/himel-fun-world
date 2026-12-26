import { describe, expect, it } from "vitest";
import { createMemeDesign } from "@/lib/meme";
import { addMemeSnapshot, createMemeBackup, createMemeSnapshot, MAX_MEME_SNAPSHOTS, parseMemeHistory, readMemeBackup, readMemeHistory, serializeMemeBackup, type MemeSnapshot } from "@/lib/meme-history";

const valid = { topText: "When the Wi-Fi dies", bottomText: "Me: offline", emoji: "🙃", colorId: "classic" };
const second = { topText: "Second meme", bottomText: "Second bottom", emoji: "😂", colorId: "purple" };

function snapshot(id: string, now: number): MemeSnapshot {
  return createMemeSnapshot(valid, id, now);
}

describe("local meme version history and backup", () => {
  it("creates an independent versioned snapshot with normalized input", () => {
    const input = { ...valid, topText: "  Hello   meme  " };
    const saved = createMemeSnapshot(input, "snapshot-1", 1_800_000_000_000);
    expect(saved.id).toBe("snapshot-1");
    expect(saved.createdAt).toBe(new Date(1_800_000_000_000).toISOString());
    expect(saved.format).toBe("himel-meme");
    expect(saved.version).toBe(1);
    expect(saved.input.topText).toBe("Hello meme");
    saved.input.topText = "Changed";
    expect(input.topText).toBe("  Hello   meme  ");
  });

  it("keeps the five newest snapshots and rejects duplicate IDs", () => {
    const snapshots = Array.from({ length: 6 }, (_, index) => snapshot(`snapshot-${index + 1}`, 1_800_000_000_000 + index)).reduce<MemeSnapshot[]>((current, item) => addMemeSnapshot(current, item), []);
    expect(snapshots).toHaveLength(MAX_MEME_SNAPSHOTS);
    expect(snapshots.map((item) => item.id)).toEqual(["snapshot-6", "snapshot-5", "snapshot-4", "snapshot-3", "snapshot-2"]);
    expect(() => addMemeSnapshot(snapshots, snapshots[0])).toThrow("duplicate_meme_snapshot");
  });

  it("round-trips validated browser storage and restores the complete design", () => {
    const saved = createMemeSnapshot(second, "snapshot-1", 1_800_000_000_000);
    const restored = readMemeHistory(JSON.stringify([saved]));
    expect(restored).toEqual([saved]);
    const design = createMemeDesign(restored[0].input);
    expect(design.elements.find((element) => element.id === "meme-top")?.text).toBe("Second meme");
    expect(design.elements.find((element) => element.id === "meme-bottom")?.text).toBe("Second bottom");
    expect(design.elements.find((element) => element.id === "meme-emoji")?.text).toBe("😂");
    expect(design.background.from).toBe("#3a0ca3");
  });

  it("discards malformed storage, unsupported versions and invalid inputs", () => {
    const saved = snapshot("snapshot-1", 1_800_000_000_000);
    expect(readMemeHistory("not-json")).toEqual([]);
    expect(readMemeHistory(JSON.stringify({ snapshots: [saved] }))).toEqual([]);
    expect(parseMemeHistory([{ ...saved, version: 2 }])).toEqual([]);
    expect(parseMemeHistory([{ ...saved, input: { ...saved.input, emoji: "🦖" } }])).toEqual([]);
    expect(parseMemeHistory([{ ...saved, input: { ...saved.input, topText: "" } }])).toEqual([]);
    expect(parseMemeHistory([saved, saved])).toHaveLength(1);
    expect(parseMemeHistory(Array.from({ length: 6 }, (_, index) => snapshot(`snapshot-${index}`, index)))).toEqual([]);
  });

  it("rejects invalid snapshot IDs, timestamps and meme input", () => {
    expect(() => createMemeSnapshot(valid, "", 1_800_000_000_000)).toThrow("invalid_meme_snapshot");
    expect(() => createMemeSnapshot(valid, "snapshot-1", Number.NaN)).toThrow("invalid_meme_snapshot");
    expect(() => createMemeSnapshot({ ...valid, colorId: "unknown" }, "snapshot-1", 1_800_000_000_000)).toThrow("invalid_meme_snapshot");
  });

  it("serializes a normalized versioned backup and rejects invalid input", () => {
    const input = { ...valid, topText: "  Hello   meme  " };
    const backup = createMemeBackup(input);
    expect(backup).toEqual({ format: "himel-meme-backup", version: 1, input: { ...valid, topText: "Hello meme" } });
    const serialized = serializeMemeBackup(input);
    expect(serialized.endsWith("\n")).toBe(true);
    expect(JSON.parse(serialized)).toEqual(backup);
    const restored = createMemeDesign(JSON.parse(serialized).input);
    expect(restored.elements.find((element) => element.id === "meme-top")?.text).toBe("Hello meme");
    expect(restored.elements.find((element) => element.id === "meme-bottom")?.text).toBe(valid.bottomText);
    expect(restored.elements.find((element) => element.id === "meme-emoji")?.text).toBe(valid.emoji);
    backup.input.topText = "Changed";
    expect(input.topText).toBe("  Hello   meme  ");
    expect(() => serializeMemeBackup({ ...valid, topText: "" })).toThrow("invalid_meme_backup");
    expect(() => serializeMemeBackup({ ...valid, colorId: "unknown" })).toThrow("invalid_meme_backup");
    expect(() => serializeMemeBackup({ ...valid, emoji: "🦖" })).toThrow("invalid_meme_backup");
  });

  it("round-trips valid backup JSON and rejects malformed or unsupported data", () => {
    const backup = createMemeBackup(valid);
    expect(readMemeBackup(serializeMemeBackup(valid))).toEqual(backup);
    const unnormalized = JSON.stringify({ format: "himel-meme-backup", version: 1, input: { ...valid, topText: "  Hello   meme  " } });
    expect(readMemeBackup(unnormalized)?.input.topText).toBe("Hello meme");
    const invalid = [
      "not-json",
      "null",
      "[]",
      JSON.stringify({ ...backup, format: "himel-meme" }),
      JSON.stringify({ ...backup, version: 2 }),
      JSON.stringify({ ...backup, input: { ...backup.input, emoji: "🦖" } }),
      JSON.stringify({ ...backup, input: { ...backup.input, topText: "" } }),
    ];
    for (const raw of invalid) expect(readMemeBackup(raw)).toBeNull();
  });
});
