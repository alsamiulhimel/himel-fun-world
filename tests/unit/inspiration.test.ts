import { describe, expect, it } from "vitest";
import { filterInspirationTemplates } from "@/lib/inspiration";
import { templates } from "@/lib/templates";

describe("inspiration feed filtering", () => {
  it("returns every original template for the all feed", () => {
    expect(filterInspirationTemplates("all")).toEqual(templates);
    expect(filterInspirationTemplates("all")).toHaveLength(22);
  });

  it("filters Eid, Ramadan, funny and meme templates", () => {
    expect(filterInspirationTemplates("eid").map((template) => template.id)).toEqual(["eid-mubarak"]);
    expect(filterInspirationTemplates("ramadan").map((template) => template.id)).toEqual(["ramadan-night"]);
    expect(filterInspirationTemplates("funny").map((template) => template.id)).toEqual(["funny-face", "friday-feeling", "saturday-chill", "sunday-reset", "monday-recovery"]);
    expect(filterInspirationTemplates("meme").map((template) => template.id)).toEqual(["meme-classic"]);
  });

  it("returns an empty feed for an unknown category", () => {
    expect(filterInspirationTemplates("unknown")).toEqual([]);
  });

  it("does not mutate the source collection", () => {
    const before = templates.map((template) => template.id);
    filterInspirationTemplates("eid");
    expect(templates.map((template) => template.id)).toEqual(before);
  });
});
