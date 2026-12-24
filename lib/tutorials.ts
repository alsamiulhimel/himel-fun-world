import type { Language } from "@/lib/i18n/dictionaries";

type LocalizedText = Record<Language, string>;
export type TutorialStep = { title: LocalizedText; body: LocalizedText };
export type Tutorial = {
  id: string;
  href: string;
  title: LocalizedText;
  description: LocalizedText;
  minutes: number;
  steps: readonly TutorialStep[];
};

export const tutorials = [
  {
    id: "first-funny-poster",
    href: "/editor/funny-face",
    title: { en: "Create your first funny poster", bn: "আপনার প্রথম মজার পোস্টার তৈরি করুন" },
    description: { en: "A five-minute tour of the existing drag-and-drop editor, from template to PNG or JPG download.", bn: "টেমপ্লেট থেকে PNG বা JPG ডাউনলোড পর্যন্ত বিদ্যমান ড্র্যাগ-অ্যান্ড-ড্রপ এডিটরের পাঁচ মিনিটের গাইড।" },
    minutes: 5,
    steps: [
      {
        title: { en: "Open the funny-face template", bn: "funny-face টেমপ্লেটটি খুলুন" },
        body: { en: "Choose Start creating below. The editor opens with an original red-gradient layout.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। এডিটরে মৌলিক লাল-গ্রাডিয়েন্টের ডিজাইনটি খুলবে।" },
      },
      {
        title: { en: "Edit the message", bn: "বার্তাটি বদলান" },
        body: { en: "Select the title or subtitle on the canvas, then edit its text in the panel. Keep it short enough to read on a phone.", bn: "ক্যানভাসে শিরোনাম বা সাবটাইটেল নির্বাচন করুন, তারপর প্যানেলে তার লেখা বদলান। ফোনে পড়ার সুবিধার জন্য লেখাটি ছোট রাখুন।" },
      },
      {
        title: { en: "Customize the design", bn: "ডিজাইনটি নিজস্ব করুন" },
        body: { en: "Drag elements to move them, adjust font size and colors, or add another text element. Check the preview before continuing.", bn: "এলিমেন্ট টেনে সরান, ফন্টের আকার ও রং বদলান অথবা আরেকটি টেক্সট যোগ করুন। এগিয়ে যাওয়ার আগে প্রিভিউ দেখুন।" },
      },
      {
        title: { en: "Download the poster", bn: "পোস্টারটি ডাউনলোড করুন" },
        body: { en: "Choose PNG or JPG export. Your browser downloads the finished design directly; no image upload is needed.", bn: "PNG বা JPG এক্সপোর্ট বেছে নিন। ব্রাউজার সরাসরি সমাপ্ত ডিজাইনটি ডাউনলোড করবে; কোনো ছবি আপলোড করতে হবে না।" },
      },
    ],
  },
  {
    id: "facebook-profile-poster",
    href: "/tools/profile-cover-maker",
    title: { en: "Make a Facebook-ready profile poster", bn: "ফেসবুকের জন্য প্রোফাইল পোস্টার বানান" },
    description: { en: "A three-minute guide to the exact 1080×1080 Facebook profile preset and local PNG/JPG export.", bn: "ঠিক 1080×1080 ফেসবুক প্রোফাইল প্রিসেট ও স্থানীয় PNG/JPG এক্সপোর্টের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Open the profile maker", bn: "প্রোফাইল মেকারটি খুলুন" },
        body: { en: "Choose Start creating below. Keep the Facebook profile · 1080×1080 preset selected.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। Facebook profile · 1080×1080 প্রিসেটটি নির্বাচিত রাখুন।" },
      },
      {
        title: { en: "Add your details", bn: "আপনার তথ্য যোগ করুন" },
        body: { en: "Edit the name, tagline, emoji and color theme, then choose Create design to update the preview.", bn: "নাম, ট্যাগলাইন, ইমোজি ও রঙের থিম বদলে ডিজাইন তৈরি করুন বাটনে ক্লিক করে প্রিভিউ আপডেট করুন।" },
      },
      {
        title: { en: "Download the exact-size image", bn: "সঠিক মাপের ছবিটি ডাউনলোড করুন" },
        body: { en: "Download PNG or JPG. The exported Facebook profile image is 1080×1080 pixels.", bn: "PNG বা JPG ডাউনলোড করুন। এক্সপোর্ট করা ফেসবুক প্রোফাইল ছবিটি 1080×1080 পিক্সেলের হবে।" },
      },
    ],
  },
] as const satisfies readonly Tutorial[];
