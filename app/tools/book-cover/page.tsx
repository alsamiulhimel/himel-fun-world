import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Book cover maker · Himel Fun World",
  description: "Create a custom portrait 1600×2560 book cover with PNG, JPG, silent animated WebM or native Print / Save PDF export.",
  alternates: languageAlternates("/tools/book-cover"),
};

export default function BookCoverPage() {
  return <SocialCardMaker initialPreset="book-cover" variant="book" />;
}
