import { describe, expect, it } from "vitest";
import { createSocialCardDesign } from "@/lib/social-card";
import { createSlideDeck, serializeSlideDeck } from "@/lib/slide-deck";

const design = createSocialCardDesign({ title: "BIG IDEA", tagline: "One slide", presetId: "slide", emoji: "🚀", colorId: "classic" });

describe("slide deck export", () => {
  it("creates a versioned deck with independent design data", () => {
    const deck = createSlideDeck([design]);
    expect(deck.format).toBe("himel-slide-deck");
    expect(deck.version).toBe(1);
    expect(deck.slides).toHaveLength(1);
    expect(deck.slides[0]).toEqual(design);
    expect(deck.slides[0]).not.toBe(design);
    deck.slides[0].elements[0].x = -1;
    expect(design.elements[0].x).not.toBe(-1);
  });

  it("serializes complete readable JSON with a trailing newline", () => {
    const serialized = serializeSlideDeck([design]);
    expect(serialized.endsWith("\n")).toBe(true);
    const parsed = JSON.parse(serialized) as ReturnType<typeof createSlideDeck>;
    expect(parsed.slides[0].width).toBe(1920);
    expect(parsed.slides[0].height).toBe(1080);
    expect(parsed.slides[0].elements.find((element) => element.id === "social-title")?.text).toBe("BIG IDEA");
  });

  it("rejects empty decks and non-slide dimensions", () => {
    expect(() => createSlideDeck([])).toThrow("invalid_slide_deck");
    expect(() => createSlideDeck([{ ...design, width: 1080 }])).toThrow("invalid_slide_deck");
    expect(() => createSlideDeck([{ ...design, height: 1920 }])).toThrow("invalid_slide_deck");
  });
});
