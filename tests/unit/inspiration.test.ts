import { describe, expect, it } from "vitest";
import { filterInspirationTemplates } from "@/lib/inspiration";
import { holidayCalendarContent, holidaySuggestions } from "@/lib/holidays";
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

describe("annual poster calendar", () => {
  it("contains eight unique fixed dates in chronological order", () => {
    expect(holidaySuggestions.map((holiday) => holiday.id)).toEqual(["mother-language-day", "world-book-day", "environment-day", "friendship-day", "literacy-day", "tourism-day", "teachers-day", "food-day"]);
    expect(holidaySuggestions.map((holiday) => holiday.monthDay)).toEqual(["02-21", "04-23", "06-05", "07-30", "09-08", "09-27", "10-05", "10-16"]);
    expect(new Set(holidaySuggestions.map((holiday) => holiday.id)).size).toBe(8);
    for (const holiday of holidaySuggestions) {
      const [month, day] = holiday.monthDay.split("-").map(Number);
      const date = new Date(Date.UTC(2025, month - 1, day));
      expect(date.getUTCMonth() + 1).toBe(month);
      expect(date.getUTCDate()).toBe(day);
    }
  });

  it("provides complete bilingual content and existing editor targets", () => {
    for (const value of Object.values(holidayCalendarContent)) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    for (const holiday of holidaySuggestions) {
      for (const value of [holiday.dateLabel, holiday.name, holiday.suggestion]) {
        expect(value.en.trim()).toBeTruthy();
        expect(value.bn.trim()).toBeTruthy();
      }
      expect(templates.some((template) => template.id === holiday.templateId)).toBe(true);
    }
  });

  it("uses original local suggestions without external URLs", () => {
    expect(JSON.stringify(holidaySuggestions)).not.toMatch(/https?:\/\//);
  });
});
