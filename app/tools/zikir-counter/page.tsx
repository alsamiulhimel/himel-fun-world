import type { Metadata } from "next";
import { ZikirCounter } from "@/components/zikir-counter";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Dua and Zikr counter · Himel Fun World",
  description: "A local, persistent Dua and Zikr counter with a target and progress tracking.",
  alternates: languageAlternates("/tools/zikir-counter"),
};

export default function ZikirCounterPage() {
  return <ZikirCounter />;
}
