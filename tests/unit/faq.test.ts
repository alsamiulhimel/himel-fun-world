import { describe, expect, it } from "vitest";
import { faqEntries } from "@/lib/faq";

describe("frequently asked questions", () => {
  it("contains eight complete bilingual entries for the current product scope", () => {
    expect(faqEntries.map((entry) => entry.id)).toEqual(["account-required", "local-processing", "export-formats", "offline-use", "browser-storage", "infographic-csv", "local-game-scores", "image-compression"]);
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

  it("describes local image conversion limits and format behavior", () => {
    const entry = faqEntries.find((item) => item.id === "image-compression");
    expect(entry?.answer.en).toContain("up to 10 MB");
    expect(entry?.answer.en).toContain("choosing a file does not upload it");
    expect(entry?.answer.en).toContain("16–4096 pixel maximum dimension");
    expect(entry?.answer.en).toContain("never enlarges the image");
    expect(entry?.answer.en).toContain("PNG ignores quality");
    expect(entry?.answer.en).toContain("JPEG uses a white background for transparency");
    expect(entry?.answer.en).toContain("A smaller output size is not guaranteed");
    expect(entry?.answer.bn).toContain("আপলোড হয় না");
    expect(entry?.answer.bn).toContain("ছবিটি বড় করা হয় না");
    expect(entry?.answer.bn).toContain("নিশ্চয়তা নেই");
  });

  it("distinguishes visit-local game scores from browser-local achievement counters", () => {
    const entry = faqEntries.find((item) => item.id === "local-game-scores");
    expect(entry?.answer.en).toContain("reset on reload");
    expect(entry?.answer.en).toContain("localStorage");
    expect(entry?.answer.en).toContain("do not sync to an account or a shared leaderboard");
    expect(entry?.answer.bn).toContain("রিলোড করলে রিসেট হয়");
    expect(entry?.answer.bn).toContain("localStorage");
    expect(entry?.answer.bn).toContain("শেয়ার্ড লিডারবোর্ডে সিঙ্ক হয় না");
  });
});
