import { describe, expect, it } from "vitest";
import { faqEntries } from "@/lib/faq";

describe("frequently asked questions", () => {
  it("contains six complete bilingual entries for the current product scope", () => {
    expect(faqEntries.map((entry) => entry.id)).toEqual(["account-required", "local-processing", "export-formats", "offline-use", "browser-storage", "infographic-csv"]);
    for (const entry of faqEntries) {
      expect(entry.question.en.trim()).toBeTruthy();
      expect(entry.question.bn.trim()).toBeTruthy();
      expect(entry.answer.en.trim()).toBeTruthy();
      expect(entry.answer.bn.trim()).toBeTruthy();
    }
  });

  it("uses unique IDs and no external content URLs", () => {
    expect(new Set(faqEntries.map((entry) => entry.id)).size).toBe(faqEntries.length);
    expect(JSON.stringify(faqEntries)).not.toMatch(/https?:\/\//);
  });

  it("keeps server-processing and offline limitations explicit", () => {
    expect(faqEntries.find((entry) => entry.id === "local-processing")?.answer.en).toContain("explicitly save a project");
    expect(faqEntries.find((entry) => entry.id === "offline-use")?.answer.en).toContain("not complete yet");
  });

  it("describes strict paste-only infographic input and the current chart choices", () => {
    const entry = faqEntries.find((item) => item.id === "infographic-csv");
    expect(entry?.answer.en).toContain("exactly three label,value rows");
    expect(entry?.answer.en).toContain("labels up to 12 characters");
    expect(entry?.answer.en).toContain("values from 0 to 100");
    expect(entry?.answer.en).toContain("Seven chart types");
    expect(entry?.answer.en).toContain("No file is uploaded");
    expect(entry?.answer.en).toContain("Create design");
    expect(entry?.answer.bn).toContain("সাত ধরনের চার্ট");
    expect(entry?.answer.bn).toContain("কোনো ফাইল আপলোড হয় না");
  });
});
