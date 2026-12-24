import type { Language } from "@/lib/i18n/dictionaries";

export const CAPTION_TONES = ["funny", "inspirational", "promotional"] as const;
export const CAPTION_PLATFORMS = ["facebook", "instagram", "youtube"] as const;
export type CaptionTone = (typeof CAPTION_TONES)[number];
export type CaptionPlatform = (typeof CAPTION_PLATFORMS)[number];

const templates: Record<Language, Record<CaptionTone, string[]>> = {
  bn: {
    funny: [
      "{topic} নিয়ে আজ একটু হাসি না হেসে থাকা কঠিন! 😂 আপনার কী মনে হয়?",
      "{topic}: পরিকল্পনা একরকম, বাস্তবতা আরেকরকম! 😅",
      "আজকের মজার বিষয়: {topic}. কমেন্টে আপনার মজার অভিজ্ঞতা লিখুন!",
    ],
    inspirational: [
      "{topic} দিয়ে আজ ছোট একটি ভালো শুরু হোক।",
      "ছোট পদক্ষেপ, বড় পরিবর্তন—আজকের বিষয় {topic}.",
      "{topic} মনে করিয়ে দেয়: ধারাবাহিক চেষ্টাই সাফল্যের পথ তৈরি করে।",
    ],
    promotional: [
      "দারুণ {topic} আপনার জন্য অপেক্ষা করছে! বিস্তারিত জানতে মেসেজ করুন।",
      "{topic} নিয়ে বিশেষ অফার—আজই জেনে নিন বিস্তারিত!",
      "আপনার পরবর্তী {topic} পরিকল্পনায় আমরা পাশে আছি। আজই যোগাযোগ করুন!",
    ],
  },
  en: {
    funny: [
      "It is hard not to laugh about {topic} today! 😂 What do you think?",
      "{topic}: one plan in theory, another reality! 😅",
      "Today’s funny topic: {topic}. Share your funniest story in the comments!",
    ],
    inspirational: [
      "Let {topic} be your small, positive start today.",
      "Small steps, big change—today’s focus is {topic}.",
      "{topic} is a reminder that consistent effort builds the path to success.",
    ],
    promotional: [
      "An exciting {topic} offer is waiting for you! Message us for details.",
      "Special offer on {topic}—learn more today!",
      "We are here for your next {topic} plan. Get in touch today!",
    ],
  },
};

const platformTags: Record<CaptionPlatform, string[]> = {
  facebook: ["BanglaCaption", "FacebookBangla", "CreativePost"],
  instagram: ["InstaBangla", "CreativeBangla", "PosterDesign"],
  youtube: ["YouTubeBangla", "ShortsBangla", "CreativePost"],
};

export function normalizeCaptionTopic(value: string): string {
  const topic = value.trim().replace(/\s+/gu, " ");
  if (Array.from(topic).length < 2 || Array.from(topic).length > 80 || !/[\p{L}\p{N}]/u.test(topic)) {
    throw new Error("invalid_caption_topic");
  }
  return topic;
}

export function generateCaptions(value: string, tone: string, language: string): string[] {
  const topic = normalizeCaptionTopic(value);
  if (!CAPTION_TONES.includes(tone as CaptionTone)) throw new Error("invalid_caption_tone");
  if (language !== "bn" && language !== "en") throw new Error("invalid_caption_language");
  return templates[language][tone as CaptionTone].map((template) => template.replaceAll("{topic}", topic));
}

export function generateHashtags(value: string, platform: string): string[] {
  const topic = normalizeCaptionTopic(value);
  if (!CAPTION_PLATFORMS.includes(platform as CaptionPlatform)) throw new Error("invalid_caption_platform");
  const topicTag = Array.from(topic.replace(/[^\p{L}\p{N}\p{M}]/gu, "")).slice(0, 30).join("");
  if (!topicTag) throw new Error("invalid_caption_topic");
  return [...new Set([topicTag, "HimelFunWorld", ...platformTags[platform as CaptionPlatform]])];
}
