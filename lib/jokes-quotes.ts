import type { Language } from "@/lib/i18n/dictionaries";

export type ContentCategory = "jokes" | "quotes";
type LocalizedContent = { text: Record<Language, string> };

export const contentCollections: Record<ContentCategory, LocalizedContent[]> = {
  jokes: [
    { text: { en: "Why did the poster bring a ladder? It wanted to reach a higher audience.", bn: "পোস্টারটি মই কেন আনল? আরও বেশি মানুষের কাছে পৌঁছাতে চেয়েছিল!" } },
    { text: { en: "My calendar is full—every day is marked ‘maybe’.", bn: "আমার ক্যালেন্ডার ভর্তি—প্রতিটি দিনে লেখা ‘হয়তো’।" } },
    { text: { en: "I told my computer a joke. It laughed in bytes.", bn: "কম্পিউটারকে একটি জোক শোনালাম। সে বাইটে হেসে উঠল।" } },
    { text: { en: "Why did the clock get promoted? It was always on time.", bn: "ঘড়িটির প্রমোশন হলো কেন? সে সব সময় সময়মতো থাকত!" } },
    { text: { en: "My plant started a band. It already had good roots.", bn: "গাছটি ব্যান্ডদল খুলল। তার শিকড় তো আগে থেকেই মজবুত!" } },
    { text: { en: "The pencil opened a school. Its first subject was drawing.", bn: "পেন্সিলটি একটি স্কুল খুলল। প্রথম বিষয় ছিল আঁকাআঁকি।" } },
  ],
  quotes: [
    { text: { en: "Small ideas grow when you give them time and care.", bn: "সময় ও যত্ন পেলে ছোট ধারণাও বেড়ে ওঠে।" } },
    { text: { en: "Creativity begins where perfectionism takes a break.", bn: "নিখুঁত হওয়ার চিন্তা থামলে সৃজনশীলতা শুরু হয়।" } },
    { text: { en: "A kind word can brighten someone’s whole day.", bn: "একটি সদয় কথা কারও পুরো দিন আলোকিত করতে পারে।" } },
    { text: { en: "Make something today that makes you smile tomorrow.", bn: "আজ এমন কিছু তৈরি করো, যা কাল তোমাকে হাসাবে।" } },
    { text: { en: "Progress is a series of small, brave steps.", bn: "এগিয়ে যাওয়া মানে ছোট ছোট সাহসী পদক্ষেপের ধারাবাহিকতা।" } },
    { text: { en: "The best design is the one that makes people feel something.", bn: "সেরা ডিজাইন সেটিই, যা মানুষের মনে অনুভূতি জাগায়।" } },
  ],
};

export function nextContentIndex(current: number, length: number): number {
  if (!Number.isInteger(current) || current < 0) throw new Error("invalid_content_index");
  if (!Number.isInteger(length) || length <= 0 || current >= length) throw new Error("invalid_content_length");
  return (current + 1) % length;
}
