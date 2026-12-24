import type { Metadata } from "next";
import { ColorPalette } from "@/components/color-palette";

export const metadata: Metadata = {
  title: "Color palette generator · Himel Fun World",
  description: "Generate analogous, complementary, triadic and monochromatic color palettes locally.",
  alternates: { canonical: "/tools/color-palette" },
};

export default function ColorPalettePage() {
  return <ColorPalette />;
}
