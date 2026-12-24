import { describe, expect, it } from "vitest";
import { contentCollections, nextContentIndex } from "@/lib/jokes-quotes";

describe("jokes and quotes content", () => {
  it("contains six original bilingual entries in each category", () => {
    expect(contentCollections.jokes).toHaveLength(6);
    expect(contentCollections.quotes).toHaveLength(6);
    for (const category of [contentCollections.jokes, contentCollections.quotes]) {
      expect(new Set(category.map((item) => item.text.en)).size).toBe(category.length);
      for (const item of category) {
        expect(item.text.en.trim()).toBeTruthy();
        expect(item.text.bn.trim()).toBeTruthy();
        expect(item.text.en.length).toBeLessThan(200);
        expect(item.text.bn.length).toBeLessThan(200);
      }
    }
  });
});

describe("content navigation", () => {
  it("advances to the next item", () => {
    expect(nextContentIndex(0, 6)).toBe(1);
    expect(nextContentIndex(4, 6)).toBe(5);
  });

  it("wraps from the last item to the first", () => {
    expect(nextContentIndex(5, 6)).toBe(0);
  });

  it.each([
    { current: -1, length: 6 },
    { current: 1.5, length: 6 },
    { current: 6, length: 6 },
    { current: 0, length: 0 },
    { current: 0, length: 1.5 },
  ])("rejects invalid navigation $current/$length", ({ current, length }) => {
    expect(() => nextContentIndex(current, length)).toThrow();
  });
});
