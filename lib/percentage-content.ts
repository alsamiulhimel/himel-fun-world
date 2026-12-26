import type { LocalizedText } from "@/lib/design";

export const percentageContent = {
  name: { en: "Percentage calculator", bn: "শতাংশ ক্যালকুলেটর" },
  description: { en: "Calculate what a percentage of a number is, locally and without sending data.", bn: "কোনো সংখ্যার শতকরা অংশ স্থানীয়ভাবে বের করুন; কোনো ডেটা পাঠানো হয় না।" },
  heading: { en: "Percentage of a number", bn: "একটি সংখ্যার শতকরা অংশ" },
  amountLabel: { en: "Number", bn: "সংখ্যা" },
  percentLabel: { en: "Percentage (%)", bn: "শতাংশ (%)" },
  submit: { en: "Calculate percentage", bn: "শতাংশ বের করুন" },
  resultLabel: { en: "Result", bn: "ফলাফল" },
  invalidAmount: { en: "Enter a number from 0 to 1,000,000,000,000.", bn: "০ থেকে 1,000,000,000,000-এর মধ্যে একটি সংখ্যা দিন।" },
  invalidPercent: { en: "Enter a percentage from 0 to 100.", bn: "০ থেকে ১০০-এর মধ্যে শতাংশ দিন।" },
  note: { en: "Calculations run only in your browser. No values are saved or sent to a server. After an online revisit, this calculator can reopen and calculate offline.", bn: "হিসাব শুধু আপনার ব্রাউজারে হয়। কোনো মান সংরক্ষণ বা সার্ভারে পাঠানো হয় না। অনলাইনে একবার আবার দেখার পর এই ক্যালকুলেটর অফলাইনে খুলে হিসাব করা যায়।" },
} satisfies Record<string, LocalizedText>;
