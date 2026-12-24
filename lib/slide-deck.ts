import type { PosterDesign } from "@/lib/design";

export type SlideDeck = {
  format: "himel-slide-deck";
  version: 1;
  slides: PosterDesign[];
};

export function isSlideDesign(value: unknown): value is PosterDesign {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const design = value as Partial<PosterDesign>;
  if (design.width !== 1920 || design.height !== 1080 || typeof design.background !== "object" || design.background === null) return false;
  const background = design.background as Record<string, unknown>;
  if (typeof background.from !== "string" || typeof background.to !== "string" || typeof background.angle !== "number" || !Number.isFinite(background.angle) || (background.transparent !== undefined && typeof background.transparent !== "boolean")) return false;
  if (!Array.isArray(design.elements) || design.elements.length > 100) return false;
  return design.elements.every((element) => {
    if (typeof element !== "object" || element === null || Array.isArray(element)) return false;
    const item = element as Record<string, unknown>;
    return typeof item.id === "string" && item.id.length > 0 && ["text", "shape", "emoji", "image"].includes(String(item.type)) &&
      [item.x, item.y, item.width, item.height, item.rotation].every((number) => typeof number === "number" && Number.isFinite(number)) &&
      (item.text === undefined || typeof item.text === "string") && (item.src === undefined || typeof item.src === "string");
  });
}

export function createSlideDeck(slides: readonly PosterDesign[]): SlideDeck {
  if (!slides.length || slides.some((design) => !isSlideDesign(design))) {
    throw new Error("invalid_slide_deck");
  }
  return {
    format: "himel-slide-deck",
    version: 1,
    slides: slides.map((design) => JSON.parse(JSON.stringify(design)) as PosterDesign),
  };
}

export function parseSlideDeck(value: unknown): SlideDeck | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const candidate = value as Record<string, unknown>;
  if (candidate.format !== "himel-slide-deck" || candidate.version !== 1 || !Array.isArray(candidate.slides)) return null;
  try {
    return createSlideDeck(candidate.slides as PosterDesign[]);
  } catch {
    return null;
  }
}

export function serializeSlideDeck(slides: readonly PosterDesign[]): string {
  return `${JSON.stringify(createSlideDeck(slides), null, 2)}\n`;
}
