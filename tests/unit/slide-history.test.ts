import { describe, expect, it } from "vitest";
import { createSocialCardDesign } from "@/lib/social-card";
import { addSlideSnapshot, createSlideSnapshot, MAX_SLIDE_SNAPSHOTS, parseSlideHistory, readSlideHistory, type SlideSnapshot } from "@/lib/slide-history";

const design = createSocialCardDesign({ title: "BIG IDEA", tagline: "One slide", presetId: "slide", emoji: "🚀", colorId: "classic" });
const second = createSocialCardDesign({ title: "SECOND IDEA", tagline: "Two slides", presetId: "slide", emoji: "🌟", colorId: "purple" });

function snapshot(id: string, now: number): SlideSnapshot {
  return createSlideSnapshot([design, second], id, now);
}

describe("local slide version history", () => {
  it("creates an independent versioned snapshot", () => {
    const saved = snapshot("snapshot-1", 1_800_000_000_000);
    expect(saved.id).toBe("snapshot-1");
    expect(saved.createdAt).toBe(new Date(1_800_000_000_000).toISOString());
    expect(saved.deck.format).toBe("himel-slide-deck");
    expect(saved.deck.slides).toHaveLength(2);
    expect(saved.deck.slides[0]).not.toBe(design);
    saved.deck.slides[0].elements[0].x = -1;
    expect(design.elements[0].x).not.toBe(-1);
  });

  it("keeps the five newest snapshots and rejects duplicate IDs", () => {
    const snapshots = Array.from({ length: 6 }, (_, index) => snapshot(`snapshot-${index + 1}`, 1_800_000_000_000 + index)).reduce<SlideSnapshot[]>((current, item) => addSlideSnapshot(current, item), []);
    expect(snapshots).toHaveLength(MAX_SLIDE_SNAPSHOTS);
    expect(snapshots.map((item) => item.id)).toEqual(["snapshot-6", "snapshot-5", "snapshot-4", "snapshot-3", "snapshot-2"]);
    expect(() => addSlideSnapshot(snapshots, snapshots[0])).toThrow("duplicate_slide_snapshot");
  });

  it("round-trips validated browser storage", () => {
    const saved = snapshot("snapshot-1", 1_800_000_000_000);
    const restored = readSlideHistory(JSON.stringify([saved]));
    expect(restored).toEqual([saved]);
    expect(restored[0].deck.slides[1].elements.find((element) => element.id === "social-title")?.text).toBe("SECOND IDEA");
  });

  it("discards malformed storage and invalid deck data", () => {
    const saved = snapshot("snapshot-1", 1_800_000_000_000);
    expect(readSlideHistory("not-json")).toEqual([]);
    expect(readSlideHistory(JSON.stringify({ snapshots: [saved] }))).toEqual([]);
    expect(parseSlideHistory([{ ...saved, deck: { ...saved.deck, version: 2 } }])).toEqual([]);
    expect(parseSlideHistory([{ ...saved, deck: { ...saved.deck, slides: [{ ...design, elements: [{ id: "bad" }] }] } }])).toEqual([]);
    expect(parseSlideHistory([saved, saved])).toHaveLength(1);
    expect(parseSlideHistory(Array.from({ length: 6 }, (_, index) => snapshot(`snapshot-${index}`, index)))).toEqual([]);
  });

  it("rejects invalid snapshot IDs and timestamps", () => {
    expect(() => createSlideSnapshot([design], "", 1_800_000_000_000)).toThrow("invalid_slide_snapshot");
    expect(() => createSlideSnapshot([design], "snapshot-1", Number.NaN)).toThrow("invalid_slide_snapshot");
    expect(() => createSlideSnapshot([], "snapshot-1", 1_800_000_000_000)).toThrow("invalid_slide_deck");
  });
});
