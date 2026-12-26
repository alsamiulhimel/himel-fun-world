import type { Metadata } from "next";
import { EventReminders } from "@/components/event-reminders";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Local event reminders · Himel Fun World",
  description: "Save private event reminders in your browser with optional on-page notifications.",
  alternates: languageAlternates("/tools/event-reminders"),
};

export default function EventRemindersPage() {
  return <EventReminders />;
}
