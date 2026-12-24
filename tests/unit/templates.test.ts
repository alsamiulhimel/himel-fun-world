import { describe, expect, it } from "vitest";
import { isPosterDesign } from "@/lib/design";
import { categories, getCategory, getTemplate, templates } from "@/lib/templates";

describe("template catalog", () => {
  it.each(templates)("has a valid design for $id", (template) => {
    expect(isPosterDesign(template.design)).toBe(true);
    expect(template.title.en.length).toBeGreaterThan(0);
    expect(template.title.bn.length).toBeGreaterThan(0);
  });
  it("has exactly 18 templates and 19 filters", () => {
    expect(templates).toHaveLength(18);
    expect(categories).toHaveLength(19);
  });
  it("uses unique template and category ids", () => {
    expect(new Set(templates.map((item) => item.id)).size).toBe(templates.length);
    expect(new Set(categories.map((item) => item.id)).size).toBe(categories.length);
  });
  it("references valid categories and covers every non-all filter", () => {
    const ids = new Set(categories.map((item) => item.id));
    expect(templates.every((item) => ids.has(item.category))).toBe(true);
    expect(new Set(templates.map((item) => item.category))).toEqual(new Set([...ids].filter((id) => id !== "all")));
  });
  it("provides safe catalog getters", () => {
    expect(getTemplate(templates[0].id)).toEqual(templates[0]);
    expect(getTemplate("missing")).toBeUndefined();
    expect(getCategory("all")?.id).toBe("all");
    expect(getCategory("missing")).toBeUndefined();
  });
  it("has valid premium, popular and element id metadata", () => {
    expect(templates.filter((item) => item.premium)).toHaveLength(1);
    expect(templates.filter((item) => item.popular).length).toBeGreaterThanOrEqual(4);
    for (const template of templates) expect(new Set(template.design.elements.map((item) => item.id)).size).toBe(template.design.elements.length);
  });
});
