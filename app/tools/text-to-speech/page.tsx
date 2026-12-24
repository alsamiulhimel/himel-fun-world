import type { Metadata } from "next";
import { TextToSpeech } from "@/components/text-to-speech";

export const metadata: Metadata = {
  title: "Bangla and English text to speech · Himel Fun World",
  description: "Read Bangla or English text aloud with browser-installed voices, rate control and stop support.",
  alternates: { canonical: "/tools/text-to-speech" },
};

export default function TextToSpeechPage() {
  return <TextToSpeech />;
}
