import { describe, expect, it } from "vitest";
import { tutorials } from "@/lib/tutorials";

describe("original tutorials", () => {
  it("contains one complete five-minute bilingual editor tutorial", () => {
    expect(tutorials).toHaveLength(1);
    const tutorial = tutorials[0];
    expect(tutorial.id).toBe("first-funny-poster");
    expect(tutorial.minutes).toBe(5);
    expect(tutorial.steps).toHaveLength(4);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
  });

  it("uses unique IDs and steps without external content URLs", () => {
    expect(new Set(tutorials.map((tutorial) => tutorial.id)).size).toBe(tutorials.length);
    expect(new Set(tutorials[0].steps.map((step) => step.title.en)).size).toBe(tutorials[0].steps.length);
    expect(JSON.stringify(tutorials)).not.toMatch(/https?:\/\//);
  });
});
