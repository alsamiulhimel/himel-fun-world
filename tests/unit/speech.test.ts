import { describe, expect, it } from "vitest";
import { matchingVoices, normalizeSpeechRate, normalizeSpeechText, SPEECH_LANGUAGES } from "@/lib/speech";

describe("browser speech helpers", () => {
  it("offers Bangla and English language choices", () => {
    expect(SPEECH_LANGUAGES.map((item) => item.id)).toEqual(["bn-BD", "en-US"]);
  });

  it("normalizes whitespace and preserves Unicode text", () => {
    expect(normalizeSpeechText("  হ্যালো   বিশ্ব  ")).toBe("হ্যালো বিশ্ব");
    expect(normalizeSpeechText("  Hello   world  ")).toBe("Hello world");
  });

  it("rejects empty and overlong text", () => {
    expect(() => normalizeSpeechText("   ")).toThrow("invalid_speech_text");
    expect(() => normalizeSpeechText("x".repeat(501))).toThrow("invalid_speech_text");
    expect(normalizeSpeechText("x".repeat(500))).toHaveLength(500);
  });

  it("validates and normalizes speech rates", () => {
    expect(normalizeSpeechRate(0.5)).toBe(0.5);
    expect(normalizeSpeechRate(1.26)).toBe(1.3);
    expect(normalizeSpeechRate(2)).toBe(2);
    for (const value of [0.49, 2.01, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => normalizeSpeechRate(value)).toThrow("invalid_speech_rate");
    }
  });

  it("filters voices by language without mutating the source", () => {
    const voices = [
      { name: "Bangla Test", lang: "bn-BD" },
      { name: "English US", lang: "en-US" },
      { name: "English UK", lang: "en-GB" },
    ];
    expect(matchingVoices(voices, "en-US").map((voice) => voice.name)).toEqual(["English US", "English UK"]);
    expect(matchingVoices(voices, "bn-BD").map((voice) => voice.name)).toEqual(["Bangla Test"]);
    expect(voices).toHaveLength(3);
  });
});
