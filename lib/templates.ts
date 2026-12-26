import type { LocalizedText, PosterDesign, PosterTemplate, TemplateCategory } from "@/lib/design";

export const categories: TemplateCategory[] = [
  { id: "all", name: { en: "All", bn: "সব" } },
  { id: "funny", name: { en: "Funny", bn: "মজার" } },
  { id: "facebook", name: { en: "Facebook", bn: "ফেসবুক" } },
  { id: "instagram", name: { en: "Instagram", bn: "ইনস্টাগ্রাম" } },
  { id: "youtube", name: { en: "YouTube", bn: "ইউটিউব" } },
  { id: "meme", name: { en: "Memes", bn: "মিম" } },
  { id: "profile", name: { en: "Profile", bn: "প্রোফাইল" } },
  { id: "cover", name: { en: "Cover", bn: "কভার" } },
  { id: "eid", name: { en: "Eid", bn: "ঈদ" } },
  { id: "ramadan", name: { en: "Ramadan", bn: "রমজান" } },
  { id: "islamic", name: { en: "Islamic", bn: "ইসলামিক" } },
  { id: "wedding", name: { en: "Wedding", bn: "বিয়ে" } },
  { id: "birthday", name: { en: "Birthday", bn: "জন্মদিন" } },
  { id: "business", name: { en: "Business", bn: "ব্যবসা" } },
  { id: "festival", name: { en: "Festival", bn: "উৎসব" } },
  { id: "sports", name: { en: "Sports", bn: "খেলাধুলা" } },
  { id: "education", name: { en: "Education", bn: "শিক্ষা" } },
  { id: "motivational", name: { en: "Motivation", bn: "অনুপ্রেরণা" } },
  { id: "premium", name: { en: "Premium", bn: "প্রিমিয়াম" } },
];

type TemplateSeed = {
  id: string;
  category: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  emoji: string;
  colors: [string, string];
  accent: string;
  premium?: boolean;
  popular?: boolean;
};

const seeds: TemplateSeed[] = [
  { id: "funny-face", category: "funny", title: { en: "MONDay? REALLY?", bn: "সোমবার? Really?" }, subtitle: { en: "Coffee first. Smile later.", bn: "আগে কফি, পরে হাসি।" }, emoji: "😩", colors: ["#ef233c", "#8d0801"], accent: "#ffd166", popular: true },
  { id: "facebook-funny", category: "facebook", title: { en: "FUNNY BANGLADESH", bn: "ফানny বাংলাদেশ" }, subtitle: { en: "Share if you can relate", bn: "মিললে শেয়ার করুন" }, emoji: "😂", colors: ["#e63946", "#9d0208"], accent: "#fff3b0", popular: true },
  { id: "red-laugh", category: "instagram", title: { en: "LAUGH OUT LOUD", bn: "জোরে হাসুন" }, subtitle: { en: "Good vibes only", bn: "শুধু ভালো ভাইব" }, emoji: "🤣", colors: ["#ff4d6d", "#c9184a"], accent: "#ffea00" },
  { id: "yt-thumbnail", category: "youtube", title: { en: "I TRIED THIS!", bn: "আমি এটা ট্রাই করলাম!" }, subtitle: { en: "You won't believe the result", bn: "ফলাফল বিশ্বাস হবে না" }, emoji: "😱", colors: ["#d00000", "#370617"], accent: "#ffba08", popular: true },
  { id: "meme-classic", category: "meme", title: { en: "WHEN THE WI-FI DIES", bn: "যখন Wi-Fi মরে যায়" }, subtitle: { en: "Me: automatically offline", bn: "আমিও অটোমেটিক অফলাইন" }, emoji: "🙃", colors: ["#6a040f", "#dc2f02"], accent: "#ffdd00" },
  { id: "profile-hero", category: "profile", title: { en: "HIMEL", bn: "হিমেল" }, subtitle: { en: "Professional fun creator", bn: "প্রফেশনাল ফান ক্রিয়েটর" }, emoji: "😎", colors: ["#03071e", "#dc2f02"], accent: "#ffba08" },
  { id: "cover-bold", category: "cover", title: { en: "CREATE. LAUGH. REPEAT.", bn: "তৈরি করুন। হাসুন। повтор করুন।" }, subtitle: { en: "Himel Fun World", bn: "হিমেল ফান ওয়ার্ল্ড" }, emoji: "🎨", colors: ["#9d0208", "#03071e"], accent: "#ffd60a" },
  { id: "eid-mubarak", category: "eid", title: { en: "EID MUBARAK", bn: "ঈদ মোবারক" }, subtitle: { en: "Joy, peace and togetherness", bn: "আনন্দ, শান্তি ও একসাথে" }, emoji: "🌙", colors: ["#007f5f", "#03071e"], accent: "#ffd60a", popular: true },
  { id: "ramadan-night", category: "ramadan", title: { en: "RAMADAN KAREEM", bn: "রমজান করিম" }, subtitle: { en: "A month of reflection", bn: "আত্মোপলব্ধির মাস" }, emoji: "🕌", colors: ["#10002b", "#5a189a"], accent: "#ffdf80" },
  { id: "islamic-quote", category: "islamic", title: { en: "BE KIND", bn: "সদয় হোন" }, subtitle: { en: "Small deeds, great rewards", bn: "ছোট আমল, মহান প্রতিদান" }, emoji: "🤲", colors: ["#014f46", "#032b26"], accent: "#ffe8a3" },
  { id: "wedding-wishes", category: "wedding", title: { en: "TWO HEARTS. ONE STORY.", bn: "দুটি হৃদয়। একটি গল্প।" }, subtitle: { en: "Congratulations!", bn: "অভিনন্দন!" }, emoji: "💍", colors: ["#9d174d", "#4a044e"], accent: "#ffd6e0" },
  { id: "birthday-bash", category: "birthday", title: { en: "HAPPY BIRTHDAY!", bn: "শুভ জন্মদিন!" }, subtitle: { en: "Make a wish and laugh", bn: "ইচ্ছা পূরণ হোক, হাসি থাকুক" }, emoji: "🎂", colors: ["#7b2cbf", "#e63946"], accent: "#ffe66d", popular: true },
  { id: "business-promo", category: "business", title: { en: "BIG SALE", bn: "বড় সেল" }, subtitle: { en: "Today only · Limited offer", bn: "শুধু আজ · সীমিত অফার" }, emoji: "🛍️", colors: ["#d00000", "#6a040f"], accent: "#ffea00" },
  { id: "pohela-boishakh", category: "festival", title: { en: "SHUBHO NOBOBORSHO", bn: "শুভ নববর্ষ" }, subtitle: { en: "New year, new smiles", bn: "নতুন বছর, নতুন হাসি" }, emoji: "🌸", colors: ["#e5383b", "#7f4f24"], accent: "#fff1e6" },
  { id: "sports-fan", category: "sports", title: { en: "GAME ON!", bn: "খেলা শুরু!" }, subtitle: { en: "Support your team", bn: "আপনার দলকে সমর্থন করুন" }, emoji: "🏏", colors: ["#006400", "#03071e"], accent: "#ffdd00" },
  { id: "education-quiz", category: "education", title: { en: "QUIZ TIME!", bn: "কুইজ সময়!" }, subtitle: { en: "Learn something new today", bn: "আজ নতুন কিছু শিখুন" }, emoji: "🧠", colors: ["#3a0ca3", "#4361ee"], accent: "#ffe66d" },
  { id: "monday-motivation", category: "motivational", title: { en: "YOU'VE GOT THIS", bn: "আপনি পারবেন" }, subtitle: { en: "One small step every day", bn: "প্রতিদিন একটি ছোট পদক্ষেপ" }, emoji: "💪", colors: ["#e76f51", "#9d0208"], accent: "#fff3b0" },
  { id: "premium-gold", category: "premium", title: { en: "GOLDEN MOMENTS", bn: "সোনালি মুহূর্ত" }, subtitle: { en: "Premium design collection", bn: "প্রিমিয়াম ডিজাইন কালেকশন" }, emoji: "👑", colors: ["#212529", "#6c4d00"], accent: "#ffd60a", premium: true },
  { id: "friday-feeling", category: "funny", title: { en: "FRIDAY FEELING", bn: "শুক্রবারের অনুভূতি" }, subtitle: { en: "Weekend loading...", bn: "উইকএন্ড লোড হচ্ছে..." }, emoji: "🕺", colors: ["#7b2cbf", "#3a0ca3"], accent: "#ffea00" },
  { id: "saturday-chill", category: "funny", title: { en: "SATURDAY CHILL", bn: "শনিবারের বিশ্রাম" }, subtitle: { en: "No alarms. Just snacks.", bn: "অ্যালার্ম নেই। শুধু নাস্তা।" }, emoji: "🛋️", colors: ["#0077b6", "#03045e"], accent: "#ffd60a" },
  { id: "sunday-reset", category: "funny", title: { en: "SUNDAY RESET", bn: "রবিবারের রিসেট" }, subtitle: { en: "Rest today. Reboot tomorrow.", bn: "আজ বিশ্রাম। কাল নতুন শুরু।" }, emoji: "😌", colors: ["#2a9d8f", "#264653"], accent: "#f4a261" },
  { id: "monday-recovery", category: "funny", title: { en: "MONDAY RECOVERY", bn: "সোমবারের রিকভারি" }, subtitle: { en: "Slow start. Strong finish.", bn: "ধীর শুরু। শক্তিশালী সমাপ্তি।" }, emoji: "☕", colors: ["#6d597a", "#355070"], accent: "#e56b6f" },
];

function makeDesign(seed: TemplateSeed, index: number): PosterDesign {
  const titleSize = seed.title.en.length > 20 ? 82 : seed.title.en.length > 13 ? 96 : 116;
  return {
    width: 1080,
    height: 1080,
    background: { from: seed.colors[0], to: seed.colors[1], angle: 135 + (index % 3) * 30 },
    elements: [
      { id: "halo", type: "shape", x: 790, y: 280, width: 440, height: 440, rotation: 0, backgroundColor: seed.accent, borderRadius: 220, opacity: 0.96 },
      { id: "face", type: "emoji", x: 790, y: 285, width: 300, height: 300, rotation: index % 2 ? 8 : -8, text: seed.emoji, fontSize: 230 },
      { id: "title", type: "text", x: 540, y: 570, width: 900, height: 250, rotation: 0, text: seed.title.bn, fontSize: titleSize, fontFamily: "Arial, sans-serif", fontWeight: 900, color: seed.accent, align: "left" },
      { id: "subtitle", type: "text", x: 520, y: 835, width: 850, height: 100, rotation: 0, text: seed.subtitle.bn, fontSize: 40, fontFamily: "Arial, sans-serif", fontWeight: 600, color: "#ffffff", align: "left" },
      { id: "badge", type: "shape", x: 200, y: 90, width: 220, height: 64, rotation: -3, backgroundColor: seed.accent, borderRadius: 32, opacity: 1 },
      { id: "badge-text", type: "text", x: 200, y: 90, width: 220, height: 64, rotation: -3, text: "HIMEL FUN", fontSize: 25, fontFamily: "Arial, sans-serif", fontWeight: 900, color: "#3d2c00", align: "center" },
    ],
  };
}

export const templates: PosterTemplate[] = seeds.map((seed, index) => ({
  id: seed.id,
  category: seed.category,
  title: seed.title,
  description: seed.subtitle,
  premium: seed.premium ?? false,
  popular: seed.popular ?? false,
  design: makeDesign(seed, index),
}));

export function getTemplate(id: string): PosterTemplate | undefined {
  return templates.find((template) => template.id === id);
}

export function getCategory(id: string): TemplateCategory | undefined {
  return categories.find((category) => category.id === id);
}
