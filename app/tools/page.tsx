import type { Metadata } from "next";
import { ToolsIndex } from "@/components/tools-index";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = { title: "Free tools · Himel Fun World", alternates: languageAlternates("/tools") };

export default function ToolsPage() {
  return <ToolsIndex />;
}
