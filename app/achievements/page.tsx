import type { Metadata } from "next";
import { AchievementsView } from "@/components/achievements-view";

export const metadata: Metadata = {
  title: "Badges and achievements · Himel Fun World",
  description: "Track local badges for quizzes, games and creative exports.",
  alternates: { canonical: "/achievements" },
};

export default function AchievementsPage() {
  return <AchievementsView />;
}
