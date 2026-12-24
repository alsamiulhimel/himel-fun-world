import type { Metadata } from "next";
import { GamesIndex } from "@/components/games-index";

export const metadata: Metadata = {
  title: "Games · Himel Fun World",
  description: "Play bilingual quizzes and local two-player games.",
};

export default function GamesPage() {
  return <GamesIndex />;
}
