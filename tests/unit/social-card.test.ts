import { describe, expect, it } from "vitest";
import { createSocialCardDesign, SOCIAL_PRESETS } from "@/lib/social-card";

const valid = { title: "HIMEL", tagline: "Creative creator", presetId: "facebook-profile", emoji: "😎", colorId: "midnight" };

describe("social card presets", () => {
  it("provides exact profile and cover dimensions", () => {
    expect(SOCIAL_PRESETS.map((preset) => [preset.id, preset.width, preset.height])).toEqual([
      ["facebook-profile", 1080, 1080],
      ["facebook-cover", 1640, 624],
      ["youtube-profile", 1080, 1080],
      ["youtube-cover", 2560, 1440],
      ["youtube-thumbnail", 1280, 720],
      ["book-cover", 1600, 2560],
      ["invitation-card", 1080, 1350],
      ["eid-card", 1080, 1350],
      ["ramadan-card", 1080, 1350],
      ["t-shirt", 1200, 1600],
      ["slide", 1920, 1080],
      ["infographic", 1080, 1920],
      ["stream-overlay", 1920, 1080],
      ["certificate", 1754, 1240],
    ]);
  });

  it("creates every preset with custom content", () => {
    for (const preset of SOCIAL_PRESETS) {
      const design = createSocialCardDesign({ ...valid, presetId: preset.id });
      expect(design.width).toBe(preset.width);
      expect(design.height).toBe(preset.height);
      expect(design.elements.find((element) => element.id === "social-title")?.text).toBe("HIMEL");
      expect(design.elements.find((element) => element.id === "social-tagline")?.text).toBe("Creative creator");
    }
  });

  it("makes only the stream overlay background transparent", () => {
    for (const preset of SOCIAL_PRESETS) {
      const design = createSocialCardDesign({ ...valid, presetId: preset.id });
      expect(design.background.transparent).toBe(preset.id === "stream-overlay");
    }
  });

  it("separates text and emoji in landscape covers", () => {
    const design = createSocialCardDesign({ ...valid, presetId: "facebook-cover" });
    const title = design.elements.find((element) => element.id === "social-title")!;
    const emoji = design.elements.find((element) => element.id === "social-emoji")!;
    expect(title.x).toBeLessThan(emoji.x);
    expect(title.align).toBe("left");
  });

  it("normalizes text and allows an empty tagline", () => {
    const design = createSocialCardDesign({ ...valid, title: "  My   brand  ", tagline: "   " });
    expect(design.elements.find((element) => element.id === "social-title")?.text).toBe("My brand");
    expect(design.elements.find((element) => element.id === "social-tagline")?.text).toBe("");
  });

  it("reduces title size for long text", () => {
    const short = createSocialCardDesign(valid);
    const long = createSocialCardDesign({ ...valid, title: "x".repeat(50) });
    expect(long.elements.find((element) => element.id === "social-title")?.fontSize).toBeLessThan(short.elements.find((element) => element.id === "social-title")?.fontSize ?? 0);
  });

  it("rejects invalid content and options", () => {
    expect(() => createSocialCardDesign({ ...valid, title: "" })).toThrow("invalid_social_title");
    expect(() => createSocialCardDesign({ ...valid, title: "x".repeat(61) })).toThrow("invalid_social_title");
    expect(() => createSocialCardDesign({ ...valid, tagline: "x".repeat(101) })).toThrow("invalid_social_tagline");
    expect(() => createSocialCardDesign({ ...valid, presetId: "unknown" })).toThrow("invalid_social_preset");
    expect(() => createSocialCardDesign({ ...valid, emoji: "🦖" })).toThrow("invalid_social_emoji");
    expect(() => createSocialCardDesign({ ...valid, colorId: "unknown" })).toThrow("invalid_social_color");
  });
});
