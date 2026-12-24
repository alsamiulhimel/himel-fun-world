export type LocalizedText = { en: string; bn: string };
export type ElementType = "text" | "shape" | "emoji" | "image";

export type PosterElement = {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: number;
  color?: string;
  backgroundColor?: string;
  borderRadius?: number;
  align?: "left" | "center" | "right";
  src?: string;
  opacity?: number;
};

export type PosterDesign = {
  width: number;
  height: number;
  background: { from: string; to: string; angle: number; transparent?: boolean };
  elements: PosterElement[];
};

export type TemplateCategory = { id: string; name: LocalizedText };
export type PosterTemplate = {
  id: string;
  category: string;
  title: LocalizedText;
  description: LocalizedText;
  premium: boolean;
  popular: boolean;
  design: PosterDesign;
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function moveElement(element: PosterElement, dx: number, dy: number, design: PosterDesign): PosterElement {
  return {
    ...element,
    x: clamp(element.x + dx, -element.width / 2, design.width - element.width / 2),
    y: clamp(element.y + dy, -element.height / 2, design.height - element.height / 2),
  };
}

export function updateElement(elements: PosterElement[], id: string, patch: Partial<PosterElement>): PosterElement[] {
  return elements.map((element) => element.id === id ? { ...element, ...patch, id: element.id, type: element.type } : element);
}

export function removeElement(elements: PosterElement[], id: string): PosterElement[] {
  return elements.filter((element) => element.id !== id);
}

export function createTextElement(design: PosterDesign, text = "Your text"): PosterElement {
  return {
    id: `text-${Date.now()}`,
    type: "text",
    x: design.width / 2,
    y: design.height / 2,
    width: design.width * 0.8,
    height: 140,
    rotation: 0,
    text,
    fontSize: 64,
    fontFamily: "Arial, sans-serif",
    fontWeight: 800,
    color: "#ffffff",
    align: "center",
  };
}

export function isPosterDesign(value: unknown): value is PosterDesign {
  if (typeof value !== "object" || value === null) return false;
  const design = value as Partial<PosterDesign>;
  if (design.width !== 1080 || design.height !== 1080) return false;
  if (!design.background || typeof design.background.from !== "string" || typeof design.background.to !== "string") return false;
  if (!Array.isArray(design.elements) || design.elements.length > 100) return false;
  return design.elements.every((element) => {
    if (typeof element !== "object" || element === null) return false;
    const item = element as Partial<PosterElement>;
    return typeof item.id === "string" && ["text", "shape", "emoji", "image"].includes(item.type ?? "") &&
      [item.x, item.y, item.width, item.height, item.rotation].every((number) => typeof number === "number" && Number.isFinite(number));
  });
}

export function designToJson(design: PosterDesign): string {
  return JSON.stringify(design);
}

export function designFromJson(value: unknown): PosterDesign | null {
  if (typeof value === "string") {
    try {
      const parsed: unknown = JSON.parse(value);
      return isPosterDesign(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
  return isPosterDesign(value) ? value : null;
}
