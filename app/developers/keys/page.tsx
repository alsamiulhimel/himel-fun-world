import type { Metadata } from "next";
import { DeveloperKeysView } from "@/components/developer-keys-view";

export const metadata: Metadata = {
  title: "Developer keys · Himel Fun World",
  robots: { index: false, follow: false },
};

export default function DeveloperKeysPage() {
  return <DeveloperKeysView />;
}
