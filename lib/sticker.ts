import type { Language } from "@/lib/i18n/dictionaries";
import { encodeAnimatedGif, quantizeGifFrame, type GifFrame } from "@/lib/gif";

export type Sticker = {
  readonly id: string;
  readonly emoji: string;
  readonly label: Record<Language, string>;
  readonly from: string;
  readonly to: string;
};

export const STICKERS = [
  { id: "lol", emoji: "😂", label: { en: "LOL", bn: "হাসি" }, from: "#ffd166", to: "#ef233c" },
  { id: "wow", emoji: "😱", label: { en: "WOW", bn: "বিস্ময়" }, from: "#4361ee", to: "#3a0ca3" },
  { id: "cool", emoji: "😎", label: { en: "COOL", bn: "কুল" }, from: "#06d6a0", to: "#03071e" },
  { id: "love", emoji: "😍", label: { en: "LOVE", bn: "ভালোবাসা" }, from: "#ff70a6", to: "#9d174d" },
  { id: "think", emoji: "🤔", label: { en: "HMM", bn: "ভেবে দেখি" }, from: "#ffd60a", to: "#e76f51" },
  { id: "sleepy", emoji: "😴", label: { en: "SLEEPY", bn: "ঘুম পাচ্ছে" }, from: "#8ecae6", to: "#023047" },
  { id: "party", emoji: "🎉", label: { en: "PARTY", bn: "পার্টি" }, from: "#f72585", to: "#7209b7" },
  { id: "win", emoji: "🏆", label: { en: "WIN", bn: "জয়" }, from: "#ffdd00", to: "#d00000" },
  { id: "funny", emoji: "🤣", label: { en: "FUNNY", bn: "মজার" }, from: "#ff9f1c", to: "#e71d36" },
  { id: "heart", emoji: "💖", label: { en: "HEART", bn: "হৃদয়" }, from: "#ff8fa3", to: "#c9184a" },
  { id: "star", emoji: "⭐", label: { en: "STAR", bn: "স্টার" }, from: "#ffe66d", to: "#f77f00" },
  { id: "thumbs", emoji: "👍", label: { en: "LIKE", bn: "লাইক" }, from: "#80ed99", to: "#007f5f" },
] as const satisfies readonly Sticker[];

export function getSticker(id: string): Sticker {
  const sticker = STICKERS.find((candidate) => candidate.id === id);
  if (!sticker) throw new Error("invalid_sticker");
  return sticker;
}

export function stickerFilename(id: string): string {
  return `himel-sticker-${getSticker(id).id}.png`;
}

export function stickerGifFilename(id: string): string {
  return `himel-sticker-${getSticker(id).id}.gif`;
}

function drawSticker(context: CanvasRenderingContext2D, sticker: Sticker, language: Language, emojiOffsetY = 0): void {
  const gradient = context.createLinearGradient(0, 0, 512, 512);
  gradient.addColorStop(0, sticker.from);
  gradient.addColorStop(1, sticker.to);
  context.beginPath();
  context.arc(256, 256, 234, 0, Math.PI * 2);
  context.fillStyle = gradient;
  context.fill();
  context.lineWidth = 12;
  context.strokeStyle = "rgba(255, 255, 255, 0.88)";
  context.stroke();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = '200px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
  context.fillText(sticker.emoji, 256, 215 + emojiOffsetY, 360);
  context.font = "800 34px Arial, 'Hind Siliguri', sans-serif";
  context.fillStyle = "#ffffff";
  context.shadowColor = "rgba(0, 0, 0, 0.35)";
  context.shadowBlur = 8;
  context.fillText(sticker.label[language], 256, 410, 400);
}

function stickerCanvas(size: number, sticker: Sticker, language: Language, emojiOffsetY = 0): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("sticker_export_failed");
  context.scale(size / 512, size / 512);
  drawSticker(context, sticker, language, emojiOffsetY);
  return canvas;
}

export async function renderSticker(sticker: Sticker, language: Language): Promise<Blob> {
  const canvas = stickerCanvas(512, sticker, language);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("sticker_export_failed")), "image/png");
  });
}

export function renderStickerGif(sticker: Sticker, language: Language): Blob {
  const frames: GifFrame[] = [0, -12, -20, -12].map((emojiOffsetY) => {
    const canvas = stickerCanvas(256, sticker, language, emojiOffsetY);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("sticker_export_failed");
    return { indices: quantizeGifFrame(context.getImageData(0, 0, 256, 256).data), delayHundredths: 40 };
  });
  return encodeAnimatedGif(256, 256, frames);
}
