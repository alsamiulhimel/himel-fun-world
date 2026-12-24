import type { PosterDesign } from "@/lib/design";

export type SlideDeck = {
  format: "himel-slide-deck";
  version: 1;
  slides: PosterDesign[];
};

export function createSlideDeck(slides: readonly PosterDesign[]): SlideDeck {
  if (!slides.length || slides.some((design) => design.width !== 1920 || design.height !== 1080 || !Array.isArray(design.elements))) {
    throw new Error("invalid_slide_deck");
  }
  return {
    format: "himel-slide-deck",
    version: 1,
    slides: slides.map((design) => JSON.parse(JSON.stringify(design)) as PosterDesign),
  };
}

export function serializeSlideDeck(slides: readonly PosterDesign[]): string {
  return `${JSON.stringify(createSlideDeck(slides), null, 2)}\n`;
}
