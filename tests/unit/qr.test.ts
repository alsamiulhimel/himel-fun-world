import QRCode from "qrcode";
import { describe, expect, it } from "vitest";
import {
  normalizeQrText,
  validateQrErrorCorrection,
  validateQrMargin,
  validateQrSize,
} from "@/lib/qr";

describe("QR validation", () => {
  it("trims valid text and supports Bangla", () => {
    expect(normalizeQrText("  https://example.com  ")).toBe("https://example.com");
    expect(normalizeQrText("  হ্যালো  ")).toBe("হ্যালো");
  });

  it.each(["", "   ", "\n\t"])("rejects empty content %j", (value) => {
    expect(() => normalizeQrText(value)).toThrow("qr_text_required");
  });

  it("rejects content over 2000 Unicode code points", () => {
    expect(normalizeQrText("ক".repeat(2000))).toHaveLength(2000);
    expect(() => normalizeQrText("ক".repeat(2001))).toThrow("qr_text_too_long");
  });

  it.each([127, 1025, 256.5, Number.NaN])("rejects invalid size %s", (size) => {
    expect(() => validateQrSize(size)).toThrow("invalid_qr_size");
  });

  it("accepts boundary sizes", () => {
    expect(() => validateQrSize(128)).not.toThrow();
    expect(() => validateQrSize(1024)).not.toThrow();
  });

  it.each([-1, 9, 1.5, Number.NaN])("rejects invalid margin %s", (margin) => {
    expect(() => validateQrMargin(margin)).toThrow("invalid_qr_margin");
  });

  it("accepts only standard error correction levels", () => {
    for (const level of ["L", "M", "Q", "H"]) expect(() => validateQrErrorCorrection(level)).not.toThrow();
    expect(() => validateQrErrorCorrection("X")).toThrow("invalid_qr_error_correction");
  });
});

describe("QR PNG generation", () => {
  it("generates a real PNG at the requested dimensions", async () => {
    const dataUrl = await QRCode.toDataURL("https://example.com", { width: 320, margin: 2, errorCorrectionLevel: "Q" });
    expect(dataUrl.startsWith("data:image/png;base64,")).toBe(true);
    const png = Buffer.from(dataUrl.split(",")[1], "base64");
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(320);
    expect(png.readUInt32BE(20)).toBe(320);
  });

  it("encodes Bangla text without a server", async () => {
    const dataUrl = await QRCode.toDataURL("হিমেল ফান ওয়ার্ল্ড", { width: 256 });
    expect(dataUrl.startsWith("data:image/png;base64,")).toBe(true);
    expect(dataUrl.length).toBeGreaterThan(500);
  });
});
