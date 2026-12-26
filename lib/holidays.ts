import type { LocalizedText } from "@/lib/design";

export type HolidaySuggestion = {
  id: string;
  monthDay: string;
  dateLabel: LocalizedText;
  name: LocalizedText;
  suggestion: LocalizedText;
  templateId: string;
};

export const holidayCalendarContent = {
  title: { en: "Annual poster calendar", bn: "বার্ষিক পোস্টার ক্যালেন্ডার" },
  description: { en: "Eight fixed annual observances with editable poster ideas; regional and movable holidays are not included.", bn: "সম্পাদনযোগ্য পোস্টার ধারণাসহ আটটি নির্দিষ্ট বার্ষিক দিবস; আঞ্চলিক ও পরিবর্তনশীল তারিখের ছুটি এতে নেই।" },
  cta: { en: "Customize this poster", bn: "এই পোস্টারটি সম্পাদনা করুন" },
} satisfies Record<string, LocalizedText>;

export const holidaySuggestions: readonly HolidaySuggestion[] = [
  {
    id: "mother-language-day",
    monthDay: "02-21",
    dateLabel: { en: "21 February", bn: "২১ ফেব্রুয়ারি" },
    name: { en: "International Mother Language Day", bn: "আন্তর্জাতিক মাতৃভাষা দিবস" },
    suggestion: { en: "Celebrate Bangla with a bold quiz or learning poster.", bn: "একটি বোল্ড কুইজ বা শিক্ষামূলক পোস্টারে বাংলা উদ্‌যাপন করুন।" },
    templateId: "education-quiz",
  },
  {
    id: "world-book-day",
    monthDay: "04-23",
    dateLabel: { en: "23 April", bn: "২৩ এপ্রিল" },
    name: { en: "World Book and Copyright Day", bn: "বিশ্ব বই ও কপিরাইট দিবস" },
    suggestion: { en: "Celebrate reading with an original book-themed quiz poster.", bn: "একটি মৌলিক বই-ভিত্তিক কুইজ পোস্টার দিয়ে পড়ার অভ্যাস উদ্‌যাপন করুন।" },
    templateId: "education-quiz",
  },
  {
    id: "environment-day",
    monthDay: "06-05",
    dateLabel: { en: "5 June", bn: "৫ জুন" },
    name: { en: "World Environment Day", bn: "বিশ্ব পরিবেশ দিবস" },
    suggestion: { en: "Turn one small eco-friendly action into a shareable poster.", bn: "একটি ছোট পরিবেশবান্ধব কাজকে শেয়ারযোগ্য পোস্টারে রূপ দিন।" },
    templateId: "sunday-reset",
  },
  {
    id: "friendship-day",
    monthDay: "07-30",
    dateLabel: { en: "30 July", bn: "৩০ জুলাই" },
    name: { en: "International Day of Friendship", bn: "আন্তর্জাতিক বন্ধুত্ব দিবস" },
    suggestion: { en: "Make a funny thank-you poster for a friend.", bn: "একজন বন্ধুকে মজার ধন্যবাদ-পোস্টার বানান।" },
    templateId: "friday-feeling",
  },
  {
    id: "literacy-day",
    monthDay: "09-08",
    dateLabel: { en: "8 September", bn: "৮ সেপ্টেম্বর" },
    name: { en: "International Literacy Day", bn: "আন্তর্জাতিক সাক্ষরতা দিবস" },
    suggestion: { en: "Celebrate reading and learning with an original literacy poster.", bn: "পড়া ও শেখার আনন্দ নিয়ে একটি মৌলিক সাক্ষরতা পোস্টার তৈরি করুন।" },
    templateId: "education-quiz",
  },
  {
    id: "tourism-day",
    monthDay: "09-27",
    dateLabel: { en: "27 September", bn: "২৭ সেপ্টেম্বর" },
    name: { en: "World Tourism Day", bn: "বিশ্ব পর্যটন দিবস" },
    suggestion: { en: "Turn a favorite local destination into an original travel poster.", bn: "পছন্দের কোনো স্থানীয় গন্তব্য নিয়ে একটি মৌলিক ভ্রমণ পোস্টার তৈরি করুন।" },
    templateId: "saturday-chill",
  },
  {
    id: "teachers-day",
    monthDay: "10-05",
    dateLabel: { en: "5 October", bn: "৫ অক্টোবর" },
    name: { en: "World Teachers' Day", bn: "বিশ্ব শিক্ষক দিবস" },
    suggestion: { en: "Thank a teacher with a colorful motivational card.", bn: "একটি রঙিন অনুপ্রেরণামূলক কার্ড দিয়ে শিক্ষককে ধন্যবাদ জানান।" },
    templateId: "monday-motivation",
  },
  {
    id: "food-day",
    monthDay: "10-16",
    dateLabel: { en: "16 October", bn: "১৬ অক্টোবর" },
    name: { en: "World Food Day", bn: "বিশ্ব খাদ্য দিবস" },
    suggestion: { en: "Celebrate a shared meal with an original food poster.", bn: "একটি মৌলিক খাদ্য পোস্টার দিয়ে সবার সঙ্গে খাবারের আনন্দ উদ্‌যাপন করুন।" },
    templateId: "sunday-reset",
  },
];
