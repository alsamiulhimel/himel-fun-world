import { describe, expect, it } from "vitest";
import { brandKitColors, brandKitCss, brandKitExport, brandKitJson, createBrandKit, defaultBrandKit, parseBrandKit, readBrandKit, validateBrandName, validateBrandTagline, type BrandKitInput } from "@/lib/brand-kit";

const input: BrandKitInput = { name: "  আমার ব্র্যান্ড  ", tagline: "  হাসি দিয়ে তৈরি  ", baseColor: "#AbC", harmony: "complementary", fontPairing: "editorial" };

describe("brand kit validation", () => {
  it("normalizes text and HEX input without mutating the default", () => {
    const kit = createBrandKit(input);
    expect(kit).toEqual({ version: 1, name: "আমার ব্র্যান্ড", tagline: "হাসি দিয়ে তৈরি", baseColor: "#aabbcc", harmony: "complementary", fontPairing: "editorial" });
    expect(defaultBrandKit.name).toBe("Himel Fun World");
    expect(input.name).toBe("  আমার ব্র্যান্ড  ");
  });

  it.each(["", "!!!", "x".repeat(61), "bad\nname", null])("rejects invalid brand name %j", (name) => {
    expect(() => validateBrandName(name)).toThrow("invalid_brand_name");
  });

  it("allows an empty tagline but rejects long or control-character text", () => {
    expect(validateBrandTagline("  ")).toBe("");
    expect(() => validateBrandTagline("x".repeat(101))).toThrow("invalid_brand_tagline");
    expect(() => validateBrandTagline("bad\u0000tagline")).toThrow("invalid_brand_tagline");
  });

  it.each([
    { ...input, baseColor: "red" },
    { ...input, harmony: "unknown" },
    { ...input, fontPairing: "unknown" },
  ])("rejects invalid options %j", (candidate) => {
    expect(() => createBrandKit(candidate as BrandKitInput)).toThrow();
  });
});

describe("brand kit derivatives and exports", () => {
  it("derives five colors from the saved base and harmony", () => {
    const kit = createBrandKit(input);
    expect(brandKitColors(kit)).toHaveLength(5);
    expect(brandKitColors(kit)).toEqual(brandKitColors(kit));
    expect(brandKitColors({ ...kit, harmony: "triadic" })).not.toEqual(brandKitColors(kit));
  });

  it("generates CSS only from normalized colors and approved font stacks", () => {
    const kit = createBrandKit({ ...input, name: "Brand }; * { display: none }" });
    const css = brandKitCss(kit);
    expect(css).toContain("--brand-color-1: #aabbcc;");
    expect(css).toContain("--brand-color-5:");
    expect(css).toContain("--brand-font-heading: Georgia, 'Times New Roman', serif;");
    expect(css).toContain("--brand-font-bangla:");
    expect(css).not.toContain("display: none");
    expect(css).not.toContain(kit.name);
  });

  it("exports versioned JSON with derived colors and all three font roles", () => {
    const kit = createBrandKit(input);
    const exported = brandKitExport(kit);
    expect(exported.version).toBe(1);
    expect(exported.colors).toHaveLength(5);
    expect(exported.fonts.heading).toContain("Georgia");
    expect(exported.fonts.body).toContain("Arial");
    expect(exported.fonts.bangla).toContain("Bengali");
    expect(JSON.parse(brandKitJson(kit))).toEqual(exported);
  });
});

describe("brand kit persistence", () => {
  it("restores a valid versioned kit", () => {
    const kit = createBrandKit(input);
    expect(parseBrandKit(kit)).toEqual(kit);
    expect(readBrandKit(JSON.stringify(kit))).toEqual(kit);
  });

  it.each([null, [], "bad", { version: 2 }, { version: 1, name: "" }, { version: 1, ...input, baseColor: "red" }])("falls back safely for malformed storage %j", (value) => {
    expect(parseBrandKit(value)).toEqual(defaultBrandKit);
  });

  it("handles missing and malformed JSON", () => {
    expect(readBrandKit(null)).toEqual(defaultBrandKit);
    expect(readBrandKit("{bad")).toEqual(defaultBrandKit);
  });
});
