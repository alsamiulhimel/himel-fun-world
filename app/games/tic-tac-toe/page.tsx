import type { Metadata } from "next";
import { TicTacToe } from "@/components/tic-tac-toe";

export const metadata: Metadata = {
  title: "Tic-tac-toe · Himel Fun World",
  description: "Play local two-player tic-tac-toe with score tracking.",
  alternates: { canonical: "/games/tic-tac-toe" },
};

export default function TicTacToePage() {
  return <TicTacToe />;
}
