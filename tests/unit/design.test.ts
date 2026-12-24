import { describe, expect, it } from "vitest";
import { clamp, createTextElement, designFromJson, designToJson, isPosterDesign, moveElement, removeElement, updateElement, type PosterDesign, type PosterElement } from "@/lib/design";
import { templates } from "@/lib/templates";

const design: PosterDesign = structuredClone(templates[0].design);
const element: PosterElement = design.elements[0];

describe("design operations", () => {
  it("clamps to the minimum", () => expect(clamp(-5, 0, 10)).toBe(0));
  it("clamps to the maximum", () => expect(clamp(15, 0, 10)).toBe(10));
  it("keeps values within bounds", () => expect(clamp(5, 0, 10)).toBe(5));
  it("moves an element by a delta", () => {
    const moved = moveElement(element, 20, 30, design);
    expect(moved.x).toBe(element.x + 20);
    expect(moved.y).toBe(element.y + 30);
  });
  it("clamps moved elements to the canvas", () => expect(moveElement(element, -5000, 5000, design).x).toBeGreaterThan(-element.width));
  it("updates only the selected element", () => {
    const updated = updateElement(design.elements, element.id, { rotation: 12 });
    expect(updated.find((item) => item.id === element.id)?.rotation).toBe(12);
  });
  it("preserves element identity and type during updates", () => {
    const updated = updateElement(design.elements, element.id, { id: "other", type: "image" });
    expect(updated[0].id).toBe(element.id);
    expect(updated[0].type).toBe(element.type);
  });
  it("leaves other elements unchanged", () => {
    const updated = updateElement(design.elements, element.id, { rotation: 12 });
    expect(updated[1]).toEqual(design.elements[1]);
  });
  it("removes an existing element", () => expect(removeElement(design.elements, element.id).some((item) => item.id === element.id)).toBe(false));
  it("keeps elements when removing a missing id", () => expect(removeElement(design.elements, "missing")).toHaveLength(design.elements.length));
  it("creates a centered text element", () => {
    const created = createTextElement(design, "Hello");
    expect(created.x).toBe(design.width / 2);
    expect(created.text).toBe("Hello");
  });
  it("round-trips design JSON", () => expect(designFromJson(designToJson(design))).toEqual(design));
  it("parses a serialized design", () => expect(designFromJson(JSON.stringify(design))).toEqual(design));
  it("rejects malformed design JSON", () => expect(designFromJson("{bad")).toBeNull());
  it("rejects wrong canvas dimensions", () => expect(isPosterDesign({ ...design, width: 500 })).toBe(false));
  it("rejects invalid element types", () => expect(isPosterDesign({ ...design, elements: [{ ...element, type: "video" }] })).toBe(false));
});
