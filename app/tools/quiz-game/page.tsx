import type { Metadata } from "next";
import { QuizGame } from "@/components/quiz-game";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Bilingual quiz game · Himel Fun World",
  description: "Play a short Bangla and English general-knowledge quiz and test your score.",
  alternates: languageAlternates("/tools/quiz-game"),
};

export default function QuizGamePage() {
  return <QuizGame />;
}
