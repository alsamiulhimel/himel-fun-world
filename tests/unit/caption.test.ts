import { describe, expect, it } from "vitest";
import { CAPTION_PLATFORMS, CAPTION_TONES, generateCaptions, generateHashtags, normalizeCaptionTopic } from "@/lib/caption";

describe("caption topic validation", () => {
  it("trims and collapses whitespace", () => {
    expect(normalizeCaptionTopic("  ঈদ   মোবারক  ")).toBe("ঈদ মোবারক");
  });

  it.each(["", " ", "ক", "😀😀", "x".repeat(81)])("rejects invalid topic %j", (topic) => {
    expect(() => normalizeCaptionTopic(topic)).toThrow("invalid_caption_topic");
  });

  it("accepts an 80-character topic", () => {
    expect(normalizeCaptionTopic("x".repeat(80))).toHaveLength(80);
  });
});

describe("caption generation", () => {
  it("creates three Bangla captions for every tone", () => {
    for (const tone of CAPTION_TONES) {
      const captions = generateCaptions("ঈদ মোবারক", tone, "bn");
      expect(captions).toHaveLength(3);
      expect(new Set(captions).size).toBe(3);
      for (const caption of captions) expect(caption).toContain("ঈদ মোবারক");
    }
  });

  it("creates English captions independently of the UI language", () => {
    const captions = generateCaptions("Monday fun", "inspirational", "en");
    expect(captions).toHaveLength(3);
    expect(captions[0]).toBe("Let Monday fun be your small, positive start today.");
  });

  it("rejects unsupported tones and languages", () => {
    expect(() => generateCaptions("Valid topic", "unknown", "bn")).toThrow("invalid_caption_tone");
    expect(() => generateCaptions("Valid topic", "funny", "hi")).toThrow("invalid_caption_language");
  });
});

describe("hashtag generation", () => {
  it("creates a Unicode Bangla topic tag and Facebook tags", () => {
    expect(generateHashtags("ঈদ মোবারক!", "facebook")).toEqual(["ঈদমোবারক", "HimelFunWorld", "BanglaCaption", "FacebookBangla", "CreativePost"]);
  });

  it("uses platform-specific tags without duplicates", () => {
    for (const platform of CAPTION_PLATFORMS) {
      const tags = generateHashtags("Monday fun", platform);
      expect(tags).toHaveLength(5);
      expect(new Set(tags).size).toBe(5);
      expect(tags[0]).toBe("Mondayfun");
      expect(tags.every((tag) => !/\s/.test(tag))).toBe(true);
    }
    expect(generateHashtags("Monday fun", "instagram")).toContain("InstaBangla");
    expect(generateHashtags("Monday fun", "youtube")).toContain("ShortsBangla");
  });

  it("limits long topic tags and rejects unsupported platforms", () => {
    expect(generateHashtags("x".repeat(80), "facebook")[0]).toHaveLength(30);
    expect(() => generateHashtags("Valid topic", "tiktok")).toThrow("invalid_caption_platform");
  });
});
