import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";
import { languageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Profile and cover maker · Himel Fun World",
  description: "Create Facebook posts, profile pictures and covers plus YouTube profile pictures and covers at exact dimensions with PNG/JPG and silent animated WebM export.",
  alternates: languageAlternates("/tools/profile-cover-maker"),
};

export default function ProfileCoverMakerPage() {
  return <SocialCardMaker />;
}
