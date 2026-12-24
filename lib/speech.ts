export const SPEECH_LANGUAGES = [
  { id: "bn-BD", name: { en: "Bangla (Bangladesh)", bn: "বাংলা (বাংলাদেশ)" } },
  { id: "en-US", name: { en: "English (United States)", bn: "ইংরেজি (মার্কিন যুক্তরাষ্ট্র)" } },
] as const;

export type SpeechLanguage = (typeof SPEECH_LANGUAGES)[number]["id"];
export type VoiceLike = { name: string; lang: string };

export function normalizeSpeechText(value: string): string {
  const text = value.trim().replace(/[ \t]+/g, " ");
  if (!text || Array.from(text).length > 500) throw new Error("invalid_speech_text");
  return text;
}

export function normalizeSpeechRate(value: number): number {
  if (!Number.isFinite(value) || value < 0.5 || value > 2) throw new Error("invalid_speech_rate");
  return Math.round(value * 10) / 10;
}

export function matchingVoices<T extends VoiceLike>(voices: readonly T[], language: string): T[] {
  const expected = language.toLowerCase().split("-")[0];
  return voices.filter((voice) => voice.lang.toLowerCase().split("-")[0] === expected);
}
