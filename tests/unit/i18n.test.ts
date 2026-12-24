import { describe, expect, it } from "vitest";
import { dictionaries, getDictionary, languages } from "@/lib/i18n/dictionaries";

describe("internationalization", () => {
  it("supports Bangla and English", () => expect(languages).toEqual(["en", "bn"]));
  it("uses the same message keys in both languages", () => expect(Object.keys(dictionaries.en).sort()).toEqual(Object.keys(dictionaries.bn).sort()));
  it("has no empty translations", () => {
    for (const key of Object.keys(dictionaries.en) as (keyof typeof dictionaries.en)[]) {
      expect(dictionaries.en[key].trim().length).toBeGreaterThan(0);
      expect(dictionaries.bn[key].trim().length).toBeGreaterThan(0);
    }
  });
  it("returns the requested dictionary", () => {
    expect(getDictionary("en")).toBe(dictionaries.en);
    expect(getDictionary("bn")).toBe(dictionaries.bn);
    expect(dictionaries.bn.brand).not.toBe(dictionaries.en.brand);
  });
});
