import type { Metadata } from "next";
import { TicTacToe } from "@/components/tic-tac-toe";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Tic-tac-toe · Himel Fun World",
  description: "Play local two-player tic-tac-toe with score tracking.",
  alternates: languageAlternates("/games/tic-tac-toe"),
};

export default function TicTacToePage() {
  return <TicTacToe />;
}
