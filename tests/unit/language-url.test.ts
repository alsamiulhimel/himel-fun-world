import { describe, expect, it } from "vitest";
import { languageSearch, resolveLanguage } from "@/lib/i18n/language-url";

describe("language URLs", () => {
  it("uses a valid query language before the saved preference", () => {
    expect(resolveLanguage("?lang=en", "bn")).toBe("en");
    expect(resolveLanguage("?lang=bn", "en")).toBe("bn");
  });

  it("falls back to a valid saved preference and rejects invalid values", () => {
    expect(resolveLanguage("", "en")).toBe("en");
    expect(resolveLanguage("?lang=fr", "bn")).toBe("bn");
    expect(resolveLanguage("?lang=fr", "invalid")).toBeNull();
    expect(resolveLanguage("", null)).toBeNull();
  });

  it("preserves existing query values when changing language", () => {
    const search = languageSearch("?project=private-project&utm_source=share", "en");
    const params = new URLSearchParams(search);
    expect(params.get("lang")).toBe("en");
    expect(params.get("project")).toBe("private-project");
    expect(params.get("utm_source")).toBe("share");
  });

  it("replaces an existing language without duplicate parameters", () => {
    const search = languageSearch("?lang=bn&utm_source=share", "en");
    const params = new URLSearchParams(search);
    expect(params.getAll("lang")).toEqual(["en"]);
    expect(params.get("utm_source")).toBe("share");
    expect(languageSearch("", "bn")).toBe("lang=bn");
  });
});
