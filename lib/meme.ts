import type { PosterDesign } from "@/lib/design";

export const MEME_EMOJIS = ["😂", "🙃", "😩", "🤣", "😎", "🤔"] as const;
export const MEME_COLORS = [
  { id: "classic", from: "#6a040f", to: "#dc2f02", accent: "#ffdd00", name: { en: "Classic red", bn: "ক্লাসিক লাল" } },
  { id: "midnight", from: "#03071e", to: "#370617", accent: "#ffd60a", name: { en: "Midnight", bn: "মিডনাইট" } },
  { id: "purple", from: "#3a0ca3", to: "#7209b7", accent: "#ffe66d", name: { en: "Purple", bn: "বেগুনি" } },
  { id: "forest", from: "#006400", to: "#03071e", accent: "#ffdd00", name: { en: "Forest", bn: "সবুজ" } },
] as const;

export type MemeColorId = (typeof MEME_COLORS)[number]["id"];
export type MemeInput = { topText: string; bottomText: string; emoji: string; colorId: string };

export function validateMemeText(value: string): string {
  const text = value.trim().replace(/[ \t]+/g, " ");
  if (!text || Array.from(text).length > 120) throw new Error("invalid_meme_text");
  return text;
}

export function createMemeDesign(input: MemeInput): PosterDesign {
  const topText = validateMemeText(input.topText);
  const bottomText = validateMemeText(input.bottomText);
  if (!MEME_EMOJIS.includes(input.emoji as (typeof MEME_EMOJIS)[number])) throw new Error("invalid_meme_emoji");
  const color = MEME_COLORS.find((item) => item.id === input.colorId);
  if (!color) throw new Error("invalid_meme_color");
  const topLength = Array.from(topText).length;
  const bottomLength = Array.from(bottomText).length;
  return {
    width: 1080,
    height: 1080,
    background: { from: color.from, to: color.to, angle: 135 },
    elements: [
      { id: "meme-halo", type: "shape", x: 540, y: 500, width: 480, height: 480, rotation: 0, backgroundColor: color.accent, borderRadius: 240, opacity: 0.96 },
      { id: "meme-emoji", type: "emoji", x: 540, y: 500, width: 340, height: 340, rotation: -5, text: input.emoji, fontSize: 250 },
      { id: "meme-top", type: "text", x: 540, y: 160, width: 940, height: 180, rotation: 0, text: topText, fontSize: topLength > 60 ? 52 : topLength > 30 ? 64 : 76, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 900, color: color.accent, align: "center" },
      { id: "meme-bottom", type: "text", x: 540, y: 895, width: 940, height: 170, rotation: 0, text: bottomText, fontSize: bottomLength > 60 ? 44 : bottomLength > 30 ? 52 : 60, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: "#ffffff", align: "center" },
    ],
  };
}
