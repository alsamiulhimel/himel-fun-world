import type { Metadata } from "next";
import { ImageCompressor } from "@/components/image-compressor";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Image compressor and converter · Himel Fun World",
  description: "Compress and convert PNG, JPEG and WebP images locally in your browser.",
  alternates: languageAlternates("/tools/image-compressor"),
};

export default function ImageCompressorPage() {
  return <ImageCompressor />;
}
