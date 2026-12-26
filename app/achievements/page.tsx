import type { Metadata } from "next";
import { AchievementsView } from "@/components/achievements-view";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Badges and achievements · Himel Fun World",
  description: "Track local badges for quizzes, games and creative exports.",
  alternates: languageAlternates("/achievements"),
};

export default function AchievementsPage() {
  return <AchievementsView />;
}
