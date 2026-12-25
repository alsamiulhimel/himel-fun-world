import { describe, expect, it } from "vitest";
import { parseHex } from "@/lib/color";
import { getSticker, STICKERS, stickerFilename, stickerGifFilename } from "@/lib/sticker";

describe("original sticker catalog", () => {
  it("contains twelve unique original emoji designs", () => {
    expect(STICKERS).toHaveLength(12);
    expect(new Set(STICKERS.map((sticker) => sticker.id)).size).toBe(12);
    expect(new Set(STICKERS.map((sticker) => sticker.emoji)).size).toBe(12);
  });

  it("has bilingual labels and valid colors for every sticker", () => {
    for (const sticker of STICKERS) {
      expect(sticker.label.en).toBeTruthy();
      expect(sticker.label.bn).toBeTruthy();
      expect(parseHex(sticker.from)).toBeTruthy();
      expect(parseHex(sticker.to)).toBeTruthy();
      expect(sticker.id).toMatch(/^[a-z]+$/);
    }
  });

  it("finds known stickers and creates safe filenames", () => {
    expect(getSticker("lol").label.bn).toBe("হাসি");
    expect(stickerFilename("lol")).toBe("himel-sticker-lol.png");
    expect(stickerFilename("thumbs")).toBe("himel-sticker-thumbs.png");
    expect(stickerGifFilename("lol")).toBe("himel-sticker-lol.gif");
    expect(stickerGifFilename("wow")).toBe("himel-sticker-wow.gif");
    expect(stickerGifFilename("cool")).toBe("himel-sticker-cool.gif");
    expect(stickerGifFilename("love")).toBe("himel-sticker-love.gif");
    expect(stickerGifFilename("think")).toBe("himel-sticker-think.gif");
    expect(stickerGifFilename("sleepy")).toBe("himel-sticker-sleepy.gif");
    expect(stickerGifFilename("party")).toBe("himel-sticker-party.gif");
    expect(stickerGifFilename("win")).toBe("himel-sticker-win.gif");
    expect(stickerGifFilename("funny")).toBe("himel-sticker-funny.gif");
    expect(stickerGifFilename("heart")).toBe("himel-sticker-heart.gif");
    expect(stickerGifFilename("star")).toBe("himel-sticker-star.gif");
    expect(stickerGifFilename("thumbs")).toBe("himel-sticker-thumbs.gif");
  });

  it.each(["", "unknown", "../secret", "LOL"])("rejects unknown sticker ID %j", (id) => {
    expect(() => getSticker(id)).toThrow("invalid_sticker");
    expect(() => stickerFilename(id)).toThrow("invalid_sticker");
    expect(() => stickerGifFilename(id)).toThrow("invalid_sticker");
  });
});
