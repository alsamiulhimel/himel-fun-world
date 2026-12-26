import type { Metadata } from "next";
import { GamesIndex } from "@/components/games-index";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Games · Himel Fun World",
  description: "Play bilingual quizzes and local two-player games.",
  alternates: languageAlternates("/games"),
};

export default function GamesPage() {
  return <GamesIndex />;
}
