import type { Metadata } from "next";
import { EventReminders } from "@/components/event-reminders";

export const metadata: Metadata = {
  title: "Local event reminders · Himel Fun World",
  description: "Save private event reminders in your browser with optional on-page notifications.",
};

export default function EventRemindersPage() {
  return <EventReminders />;
}
