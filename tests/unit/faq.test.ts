import { describe, expect, it } from "vitest";
import { faqEntries } from "@/lib/faq";

describe("frequently asked questions", () => {
  it("contains five complete bilingual entries for the current product scope", () => {
    expect(faqEntries.map((entry) => entry.id)).toEqual(["account-required", "local-processing", "export-formats", "offline-use", "browser-storage"]);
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
});
