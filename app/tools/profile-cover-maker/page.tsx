import type { Metadata } from "next";
import { SocialCardMaker } from "@/components/social-card-maker";

export const metadata: Metadata = {
  title: "Profile and cover maker · Himel Fun World",
  description: "Create Facebook and YouTube profile pictures and covers at exact dimensions.",
};

export default function ProfileCoverMakerPage() {
  return <SocialCardMaker />;
}
