import { describe, expect, it } from "vitest";
import { FONT_PAIRINGS, fontPairingCss, getFontPairing } from "@/lib/font-pairing";

describe("font pairing catalog", () => {
  it("offers four unique bilingual pairings", () => {
    expect(FONT_PAIRINGS).toHaveLength(4);
    expect(new Set(FONT_PAIRINGS.map((pairing) => pairing.id)).size).toBe(4);
    for (const pairing of FONT_PAIRINGS) {
      expect(pairing.name.en).toBeTruthy();
      expect(pairing.name.bn).toBeTruthy();
      expect(pairing.usage.en).toBeTruthy();
      expect(pairing.usage.bn).toBeTruthy();
      expect(pairing.headingFamily).toBeTruthy();
      expect(pairing.bodyFamily).toBeTruthy();
      expect(pairing.banglaFamily).toBeTruthy();
    }
  });

  it("includes Bangla system-font fallbacks in every pairing", () => {
    for (const pairing of FONT_PAIRINGS) expect(pairing.banglaFamily).toMatch(/Bengali|Kalpurush|Hind Siliguri|SolaimanLipi/);
  });

  it("finds a known pairing and rejects unknown IDs", () => {
    expect(getFontPairing("editorial").name.en).toBe("Classic editorial");
    expect(() => getFontPairing("unknown")).toThrow("invalid_font_pairing");
    expect(() => getFontPairing("'; injected")).toThrow("invalid_font_pairing");
  });
});

describe("font pairing CSS", () => {
  it("copies heading, body and Bangla stacks for the selected pairing", () => {
    const css = fontPairingCss("editorial");
    expect(css).toContain(".poster-heading");
    expect(css).toContain("font-family: Georgia, 'Times New Roman', serif;");
    expect(css).toContain(".poster-body");
    expect(css).toContain("font-family: Arial, Helvetica, sans-serif;");
    expect(css).toContain(".poster-bangla");
    expect(css).toContain("'Noto Serif Bengali'");
  });

  it("changes all stacks with the pairing", () => {
    const css = fontPairingCss("monospace-tech");
    expect(css).toContain("'Courier New', Courier, monospace");
    expect(css).toContain("ui-monospace, SFMono-Regular, Consolas, monospace");
    expect(css).not.toContain("Georgia");
  });

  it("does not generate CSS for arbitrary input", () => {
    expect(() => fontPairingCss("body { display: none }")).toThrow("invalid_font_pairing");
  });
});
