import type { Metadata } from "next";
import { StickerPack } from "@/components/sticker-pack";

export const metadata: Metadata = {
  title: "Original emoji sticker pack · Himel Fun World",
  description: "Download original transparent PNG emoji stickers and looping 256×256 LOL, WOW, COOL and LOVE GIFs rendered locally in your browser.",
  alternates: { canonical: "/tools/sticker-pack" },
};

export default function StickerPackPage() {
  return <StickerPack />;
}
