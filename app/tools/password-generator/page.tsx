import type { Metadata } from "next";
import { PasswordGenerator } from "@/components/password-generator";

export const metadata: Metadata = {
  title: "Secure password generator · Himel Fun World",
  description: "Generate a strong random password locally in Bangla or English. Nothing is stored or sent to a server.",
};

export default function PasswordGeneratorPage() {
  return <PasswordGenerator />;
}
