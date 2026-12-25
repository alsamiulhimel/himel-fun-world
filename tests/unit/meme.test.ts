import { describe, expect, it } from "vitest";
import { isPosterDesign } from "@/lib/design";
import { createMemeDesign, MEME_COLORS, MEME_EMOJIS, validateMemeText } from "@/lib/meme";
import { posterAnimationFrame } from "@/lib/export-poster";

const valid = { topText: "When the Wi-Fi dies", bottomText: "Me: offline", emoji: "🙃", colorId: "classic" };

describe("meme validation", () => {
  it("trims text and normalizes spaces", () => {
    expect(validateMemeText("  Hello   meme  ")).toBe("Hello meme");
  });

  it.each(["", "   ", "x".repeat(121)])("rejects invalid text %j", (value) => {
    expect(() => validateMemeText(value)).toThrow("invalid_meme_text");
  });

  it("accepts Bangla and a 120-character boundary", () => {
    expect(validateMemeText("মজার মিম")).toBe("মজার মিম");
    expect(validateMemeText("x".repeat(120))).toHaveLength(120);
  });
});

describe("meme design", () => {
  it("creates a valid square poster with custom text", () => {
    const design = createMemeDesign(valid);
    expect(isPosterDesign(design)).toBe(true);
    expect(design.width).toBe(1080);
    expect(design.height).toBe(1080);
    expect(design.elements.find((element) => element.id === "meme-top")?.text).toBe(valid.topText);
    expect(design.elements.find((element) => element.id === "meme-bottom")?.text).toBe(valid.bottomText);
    expect(design.elements.find((element) => element.id === "meme-emoji")?.text).toBe("🙃");
  });

  it("supports every original color and emoji option", () => {
    for (const color of MEME_COLORS) {
      const design = createMemeDesign({ ...valid, colorId: color.id });
      expect(design.background.from).toBe(color.from);
      expect(design.background.to).toBe(color.to);
    }
    for (const emoji of MEME_EMOJIS) {
      expect(createMemeDesign({ ...valid, emoji }).elements.find((element) => element.id === "meme-emoji")?.text).toBe(emoji);
    }
  });

  it("reduces font sizes for longer text", () => {
    const short = createMemeDesign(valid);
    const long = createMemeDesign({ ...valid, topText: "x".repeat(80), bottomText: "y".repeat(80) });
    expect(long.elements.find((element) => element.id === "meme-top")?.fontSize).toBeLessThan(short.elements.find((element) => element.id === "meme-top")?.fontSize ?? 0);
    expect(long.elements.find((element) => element.id === "meme-bottom")?.fontSize).toBeLessThan(short.elements.find((element) => element.id === "meme-bottom")?.fontSize ?? 0);
  });

  it("animates only the emoji and supports a clean loop boundary", () => {
    const design = createMemeDesign(valid);
    const original = design.elements.find((element) => element.id === "meme-emoji")!;
    const frame = posterAnimationFrame(design, "meme-emoji", 24);
    const animated = frame.elements.find((element) => element.id === "meme-emoji")!;
    expect(animated.y).toBe(original.y + 24);
    expect(animated.rotation).toBe(original.rotation + 8);
    expect(frame.elements.find((element) => element.id === "meme-top")).toEqual(design.elements.find((element) => element.id === "meme-top"));
    expect(posterAnimationFrame(design, "meme-emoji", 0)).toEqual(design);
    expect(() => posterAnimationFrame(design, "missing", 1)).toThrow("invalid_animation_element");
    expect(() => posterAnimationFrame(design, "meme-emoji", Number.NaN)).toThrow("invalid_animation_offset");
  });

  it("rejects invalid options", () => {
    expect(() => createMemeDesign({ ...valid, emoji: "🦖" })).toThrow("invalid_meme_emoji");
    expect(() => createMemeDesign({ ...valid, colorId: "unknown" })).toThrow("invalid_meme_color");
  });
});
