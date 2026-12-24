import { describe, expect, it } from "vitest";
import { contrastRatio, contrastingTextColor, generatePalette, parseHex, rgbToHex, rgbToHsl } from "@/lib/color";

describe("color utilities", () => {
  it("parses short and long HEX colors", () => {
    expect(parseHex("#abc")).toEqual({ r: 170, g: 187, b: 204 });
    expect(parseHex("c1121f")).toEqual({ r: 193, g: 18, b: 31 });
    expect(rgbToHex(parseHex("#AbC"))).toBe("#aabbcc");
  });

  it.each(["red", "#12", "#gg0000", "#1234"])("rejects invalid HEX %s", (value) => {
    expect(() => parseHex(value)).toThrow("invalid_hex");
  });

  it("converts RGB to HSL", () => {
    expect(rgbToHsl({ r: 255, g: 0, b: 0 })).toEqual({ h: 0, s: 100, l: 50 });
    expect(rgbToHsl({ r: 255, g: 255, b: 255 })).toEqual({ h: 0, s: 0, l: 100 });
  });

  it("generates a complementary palette", () => {
    expect(generatePalette("#ff0000", "complementary")).toEqual(["#ff0000", "#ff5500", "#00ffff", "#00aaff", "#00ffaa"]);
  });

  it("generates triadic colors", () => {
    expect(generatePalette("#ff0000", "triadic").slice(0, 3)).toEqual(["#ff0000", "#00ff00", "#0000ff"]);
  });

  it("generates five analogous colors", () => {
    const palette = generatePalette("#c1121f", "analogous");
    expect(palette).toHaveLength(5);
    expect(new Set(palette).size).toBe(5);
  });

  it("generates monochromatic lightness variations", () => {
    const palette = generatePalette("#ff0000", "monochromatic");
    expect(palette).toHaveLength(5);
    expect(new Set(palette).size).toBe(5);
  });

  it("calculates contrast and picks readable text", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBe(21);
    expect(contrastingTextColor("#000000")).toBe("#ffffff");
    expect(contrastingTextColor("#ffffff")).toBe("#000000");
  });
});
