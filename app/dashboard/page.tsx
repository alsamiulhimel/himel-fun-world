import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard-view";

export const metadata: Metadata = { title: "My designs · Himel Fun World" };

export default function DashboardPage() {
  return <DashboardView />;
}
