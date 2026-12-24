import type { Metadata } from "next";
import { DevelopersView } from "@/components/developers-view";

export const metadata: Metadata = {
  title: "Developer API · Himel Fun World",
  description: "Read-only versioned API documentation for public Himel Fun World poster templates.",
  alternates: { canonical: "/developers" },
};

export default function DevelopersPage() {
  return <DevelopersView />;
}
