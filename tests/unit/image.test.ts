import { describe, expect, it } from "vitest";
import { calculateDimensions, formatBytes, imageExtension, validateImageFile, validateMaxDimension, validateQuality } from "@/lib/image";

describe("image utilities", () => {
  it.each(["image/png", "image/jpeg", "image/webp"])("accepts %s", (type) => {
    expect(() => validateImageFile({ type, size: 1024 })).not.toThrow();
  });

  it("rejects unsupported image types", () => {
    expect(() => validateImageFile({ type: "image/gif", size: 1024 })).toThrow("invalid_image_type");
    expect(() => validateImageFile({ type: "text/plain", size: 1024 })).toThrow("invalid_image_type");
  });

  it("rejects empty and oversized files", () => {
    expect(() => validateImageFile({ type: "image/png", size: 0 })).toThrow("empty_image");
    expect(() => validateImageFile({ type: "image/png", size: 10 * 1024 * 1024 + 1 })).toThrow("image_too_large");
  });

  it.each([0, 0.05, 1.1, Number.NaN])("rejects invalid quality %s", (quality) => {
    expect(() => validateQuality(quality)).toThrow("invalid_quality");
  });

  it.each([15, 4097, 100.5])("rejects invalid max dimension %s", (dimension) => {
    expect(() => validateMaxDimension(dimension)).toThrow("invalid_dimension");
  });

  it("preserves aspect ratio when resizing", () => {
    expect(calculateDimensions(1920, 1080, 960)).toEqual({ width: 960, height: 540 });
    expect(calculateDimensions(800, 1200, 600)).toEqual({ width: 400, height: 600 });
  });

  it("does not upscale smaller images", () => {
    expect(calculateDimensions(320, 240, 1920)).toEqual({ width: 320, height: 240 });
  });

  it("maps output extensions", () => {
    expect(imageExtension("image/png")).toBe("png");
    expect(imageExtension("image/jpeg")).toBe("jpg");
    expect(imageExtension("image/webp")).toBe("webp");
  });

  it("formats byte sizes", () => {
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(2048)).toBe("2.0 KB");
    expect(formatBytes(2 * 1024 * 1024)).toBe("2.00 MB");
  });
});
