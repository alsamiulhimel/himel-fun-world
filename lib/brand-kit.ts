import { generatePalette, parseHex, rgbToHex, type Harmony } from "@/lib/color";
import { getFontPairing, type FontPairingId } from "@/lib/font-pairing";

export const BRAND_KIT_STORAGE_KEY = "hfw-brand-kit-v1";
export const BRAND_HARMONIES: Harmony[] = ["analogous", "complementary", "triadic", "monochromatic"];

export type BrandKit = {
  version: 1;
  name: string;
  tagline: string;
  baseColor: string;
  harmony: Harmony;
  fontPairing: FontPairingId;
};

export type BrandKitInput = Omit<BrandKit, "version">;

export const defaultBrandKit: BrandKit = {
  version: 1,
  name: "Himel Fun World",
  tagline: "Create. Laugh. Repeat.",
  baseColor: "#c1121f",
  harmony: "analogous",
  fontPairing: "bold-social",
};

export function validateBrandName(value: unknown): string {
  if (typeof value !== "string") throw new Error("invalid_brand_name");
  const name = value.trim();
  if (!name || name.length > 60 || !/[\p{L}\p{N}]/u.test(name) || /[\u0000-\u001f]/.test(name)) throw new Error("invalid_brand_name");
  return name;
}

export function validateBrandTagline(value: unknown): string {
  if (typeof value !== "string") throw new Error("invalid_brand_tagline");
  const tagline = value.trim();
  if (tagline.length > 100 || /[\u0000-\u001f]/.test(tagline)) throw new Error("invalid_brand_tagline");
  return tagline;
}

export function createBrandKit(input: BrandKitInput): BrandKit {
  if (typeof input !== "object" || input === null) throw new Error("invalid_brand_kit");
  const candidate = input as Record<string, unknown>;
  if (typeof candidate.baseColor !== "string") throw new Error("invalid_hex");
  const baseColor = rgbToHex(parseHex(candidate.baseColor));
  if (typeof candidate.harmony !== "string" || !BRAND_HARMONIES.includes(candidate.harmony as Harmony)) throw new Error("invalid_brand_harmony");
  if (typeof candidate.fontPairing !== "string") throw new Error("invalid_font_pairing");
  getFontPairing(candidate.fontPairing);
  return {
    version: 1,
    name: validateBrandName(candidate.name),
    tagline: validateBrandTagline(candidate.tagline),
    baseColor,
    harmony: candidate.harmony as Harmony,
    fontPairing: candidate.fontPairing as FontPairingId,
  };
}

export function brandKitColors(kit: BrandKit): string[] {
  const valid = createBrandKit(kit);
  return generatePalette(valid.baseColor, valid.harmony);
}

export function brandKitCss(kit: BrandKit): string {
  const valid = createBrandKit(kit);
  const colors = generatePalette(valid.baseColor, valid.harmony);
  const fonts = getFontPairing(valid.fontPairing);
  return `:root {\n${colors.map((color, index) => `  --brand-color-${index + 1}: ${color};`).join("\n")}\n  --brand-font-heading: ${fonts.headingFamily};\n  --brand-font-body: ${fonts.bodyFamily};\n  --brand-font-bangla: ${fonts.banglaFamily};\n}`;
}

export function brandKitExport(kit: BrandKit) {
  const valid = createBrandKit(kit);
  const fonts = getFontPairing(valid.fontPairing);
  return {
    ...valid,
    colors: generatePalette(valid.baseColor, valid.harmony),
    fonts: { heading: fonts.headingFamily, body: fonts.bodyFamily, bangla: fonts.banglaFamily },
  };
}

export function brandKitJson(kit: BrandKit): string {
  return JSON.stringify(brandKitExport(kit), null, 2);
}

export function parseBrandKit(value: unknown): BrandKit {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return { ...defaultBrandKit };
  const candidate = value as Record<string, unknown>;
  if (candidate.version !== 1) return { ...defaultBrandKit };
  try {
    return createBrandKit(candidate as unknown as BrandKitInput);
  } catch {
    return { ...defaultBrandKit };
  }
}

export function readBrandKit(raw: string | null): BrandKit {
  if (!raw) return { ...defaultBrandKit };
  try {
    return parseBrandKit(JSON.parse(raw));
  } catch {
    return { ...defaultBrandKit };
  }
}
