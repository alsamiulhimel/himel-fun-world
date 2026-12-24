import type { Metadata } from "next";
import { StickerPack } from "@/components/sticker-pack";

export const metadata: Metadata = {
  title: "Original emoji sticker pack · Himel Fun World",
  description: "Download original 512×512 transparent PNG emoji stickers rendered locally in your browser.",
  alternates: { canonical: "/tools/sticker-pack" },
};

export default function StickerPackPage() {
  return <StickerPack />;
}
