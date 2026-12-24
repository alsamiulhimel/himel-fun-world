import type { Metadata } from "next";
import { InspirationFeed } from "@/components/inspiration-feed";

export const metadata: Metadata = {
  title: "Poster inspiration feed · Himel Fun World",
  description: "Browse original funny poster ideas in a Pinterest-style feed and open them in the editor.",
  alternates: { canonical: "/inspiration" },
};

export default function InspirationPage() {
  return <InspirationFeed />;
}
