import type { Metadata } from "next";
import { ToolsIndex } from "@/components/tools-index";

export const metadata: Metadata = { title: "Free tools · Himel Fun World" };

export default function ToolsPage() {
  return <ToolsIndex />;
}
