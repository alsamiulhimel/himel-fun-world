import type { Language } from "@/lib/i18n/dictionaries";

type LocalizedText = Record<Language, string>;

export const FONT_PAIRINGS = [
  {
    id: "editorial",
    name: { en: "Classic editorial", bn: "ক্লাসিক এডিটোরিয়াল" },
    usage: { en: "Elegant articles and serious invitations", bn: "মার্জিত নিবন্ধ ও আনুষ্ঠানিক আমন্ত্রণপত্র" },
    headingFamily: "Georgia, 'Times New Roman', serif",
    bodyFamily: "Arial, Helvetica, sans-serif",
    banglaFamily: "'Noto Serif Bengali', 'Kalpurush', 'SolaimanLipi', serif",
  },
  {
    id: "bold-social",
    name: { en: "Bold social", bn: "বোল্ড সোশ্যাল" },
    usage: { en: "Loud posters, memes and thumbnails", bn: "জোরালো পোস্টার, মিম ও থাম্বনেইল" },
    headingFamily: "Impact, 'Arial Black', sans-serif",
    bodyFamily: "Verdana, Geneva, sans-serif",
    banglaFamily: "'Noto Sans Bengali', 'Hind Siliguri', 'Kalpurush', sans-serif",
  },
  {
    id: "modern-clean",
    name: { en: "Modern clean", bn: "আধুনিক ক্লিন" },
    usage: { en: "Simple profiles, cards and presentations", bn: "সহজ প্রোফাইল, কার্ড ও প্রেজেন্টেশন" },
    headingFamily: "'Trebuchet MS', Arial, sans-serif",
    bodyFamily: "'Segoe UI', Tahoma, sans-serif",
    banglaFamily: "'Noto Sans Bengali', 'Hind Siliguri', sans-serif",
  },
  {
    id: "monospace-tech",
    name: { en: "Monospace tech", bn: "মোনোস্পেস টেক" },
    usage: { en: "Code-inspired designs and tech posters", bn: "কোড-অনুপ্রাণিত ডিজাইন ও টেক পোস্টার" },
    headingFamily: "'Courier New', Courier, monospace",
    bodyFamily: "ui-monospace, SFMono-Regular, Consolas, monospace",
    banglaFamily: "'Noto Sans Bengali', 'Kalpurush', sans-serif",
  },
] as const;

export type FontPairingId = (typeof FONT_PAIRINGS)[number]["id"];

export function getFontPairing(id: string) {
  const pairing = FONT_PAIRINGS.find((candidate) => candidate.id === id);
  if (!pairing) throw new Error("invalid_font_pairing");
  return pairing;
}

export function fontPairingCss(id: string): string {
  const pairing = getFontPairing(id);
  return `.poster-heading {\n  font-family: ${pairing.headingFamily};\n}\n\n.poster-body {\n  font-family: ${pairing.bodyFamily};\n}\n\n.poster-bangla {\n  font-family: ${pairing.banglaFamily};\n}`;
}
