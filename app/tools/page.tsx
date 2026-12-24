import type { Metadata } from "next";
import { ToolsIndex } from "@/components/tools-index";

export const metadata: Metadata = { title: "Free tools · Himel Fun World", alternates: { canonical: "/tools" } };

export default function ToolsPage() {
  return <ToolsIndex />;
}
