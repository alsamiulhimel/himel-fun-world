import type { Metadata } from "next";
import { StickerPack } from "@/components/sticker-pack";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Original emoji sticker pack · Himel Fun World",
  description: "Download original transparent PNG emoji stickers and looping 256×256 LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR and LIKE GIFs rendered locally in your browser.",
  alternates: languageAlternates("/tools/sticker-pack"),
};

export default function StickerPackPage() {
  return <StickerPack />;
}
