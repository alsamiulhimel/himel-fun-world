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
    description: { en: "A five-minute tour of the existing drag-and-drop editor, from template to PNG/JPG download or Print / Save PDF.", bn: "টেমপ্লেট থেকে PNG/JPG ডাউনলোড বা প্রিন্ট / PDF সংরক্ষণ পর্যন্ত বিদ্যমান ড্র্যাগ-অ্যান্ড-ড্রপ এডিটরের পাঁচ মিনিটের গাইড।" },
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
        body: { en: "Choose PNG or JPG export, or Print / Save PDF for one custom-size 1080×1080 page. Your browser exports the finished design directly; no image upload or account is needed.", bn: "PNG বা JPG এক্সপোর্ট বেছে নিন অথবা এক পৃষ্ঠার কাস্টম 1080×1080 আকারের জন্য প্রিন্ট / PDF সংরক্ষণ বেছে নিন। ব্রাউজার সরাসরি সমাপ্ত ডিজাইনটি এক্সপোর্ট করবে; কোনো ছবি আপলোড বা অ্যাকাউন্টের প্রয়োজন নেই।" },
      },
    ],
  },
  {
    id: "facebook-profile-poster",
    href: "/tools/profile-cover-maker",
    title: { en: "Make a Facebook-ready profile poster", bn: "ফেসবুকের জন্য প্রোফাইল পোস্টার বানান" },
    description: { en: "A three-minute guide to the exact 1080×1080 Facebook profile preset, alternative 1200×630 post preset and local PNG/JPG/WebM export.", bn: "ঠিক 1080×1080 ফেসবুক প্রোফাইল প্রিসেট, বিকল্প 1200×630 পোস্ট প্রিসেট ও স্থানীয় PNG/JPG/WebM এক্সপোর্টের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Open the profile maker", bn: "প্রোফাইল মেকারটি খুলুন" },
        body: { en: "Choose Start creating below. Keep the Facebook profile · 1080×1080 preset selected, or choose Facebook post · 1200×630 for a landscape post.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। Facebook profile · 1080×1080 প্রিসেটটি নির্বাচিত রাখুন অথবা ল্যান্ডস্কেপ পোস্টের জন্য Facebook post · 1200×630 বেছে নিন।" },
      },
      {
        title: { en: "Add your details", bn: "আপনার তথ্য যোগ করুন" },
        body: { en: "Edit the name, tagline, emoji and color theme, then choose Create design to update the preview.", bn: "নাম, ট্যাগলাইন, ইমোজি ও রঙের থিম বদলে ডিজাইন তৈরি করুন বাটনে ক্লিক করে প্রিভিউ আপডেট করুন।" },
      },
      {
        title: { en: "Download the exact-size image or animation", bn: "সঠিক মাপের ছবি বা অ্যানিমেশন ডাউনলোড করুন" },
        body: { en: "Download PNG or JPG, or choose the silent animated WebM with a bouncing emoji. The exported Facebook profile is 1080×1080 pixels and the alternative post is 1200×630 pixels; WebM export runs locally and requires MediaRecorder support.", bn: "PNG বা JPG ডাউনলোড করুন অথবা লাফানো ইমোজিসহ নীরব অ্যানিমেটেড WebM বেছে নিন। এক্সপোর্ট করা ফেসবুক প্রোফাইলটি 1080×1080 পিক্সেল এবং বিকল্প পোস্টটি 1200×630 পিক্সেলের হবে; WebM এক্সপোর্ট স্থানীয়ভাবে তৈরি হয় এবং MediaRecorder সমর্থন লাগবে।" },
      },
    ],
  },
  {
    id: "local-meme-maker",
    href: "/tools/meme-maker",
    title: { en: "Make a meme without uploading an image", bn: "ছবি আপলোড ছাড়াই মিম বানান" },
    description: { en: "A three-minute guide to original text, emoji and color choices with local PNG/JPG export and Print / Save PDF.", bn: "মৌলিক লেখা, ইমোজি ও রঙের পছন্দ, স্থানীয় PNG/JPG এক্সপোর্ট এবং প্রিন্ট / PDF সংরক্ষণের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Open the meme maker", bn: "মিম মেকারটি খুলুন" },
        body: { en: "Choose Start creating below. The meme maker opens with an editable example and a live preview.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। সম্পাদনযোগ্য উদাহরণ ও লাইভ প্রিভিউসহ মিম মেকারটি খুলবে।" },
      },
      {
        title: { en: "Write and generate the meme", bn: "লেখা দিয়ে মিমটি তৈরি করুন" },
        body: { en: "Enter top and bottom text, pick an emoji and color theme, then choose Create meme. If you edit again, regenerate before downloading.", bn: "উপরের ও নিচের লেখা দিন, ইমোজি ও রঙের থিম বেছে নিয়ে মিম তৈরি করুন বাটনে ক্লিক করুন। আবার বদলালে ডাউনলোডের আগে পুনরায় তৈরি করুন।" },
      },
      {
        title: { en: "Download or print the finished meme", bn: "তৈরি মিমটি ডাউনলোড বা প্রিন্ট করুন" },
        body: { en: "Choose PNG or JPG, or choose Print / Save PDF for a custom-size 1080×1080 page. Export renders in your browser, so no image upload or account is required.", bn: "PNG বা JPG বেছে নিন অথবা কাস্টম আকারের 1080×1080 পৃষ্ঠার জন্য প্রিন্ট / PDF সংরক্ষণ বেছে নিন। ব্রাউজারেই এক্সপোর্ট হবে, তাই ছবি আপলোড বা অ্যাকাউন্টের প্রয়োজন নেই।" },
      },
    ],
  },
  {
    id: "local-qr-maker",
    href: "/tools/qr-maker",
    title: { en: "Create a local QR code", bn: "স্থানীয়ভাবে QR কোড তৈরি করুন" },
    description: { en: "A two-minute guide to content, size, margin and error correction with local PNG download and A4 portrait Print / Save PDF.", bn: "কনটেন্ট, আকার, মার্জিন ও এরর কারেকশন, স্থানীয় PNG ডাউনলোড এবং A4 পোর্ট্রেট প্রিন্ট / PDF সংরক্ষণের দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Open the QR maker", bn: "QR মেকারটি খুলুন" },
        body: { en: "Choose Start creating below. The QR maker opens with editable sample content and default options.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। সম্পাদনযোগ্য নমুনা কনটেন্ট ও ডিফল্ট অপশনসহ QR মেকারটি খুলবে।" },
      },
      {
        title: { en: "Enter content and generate", bn: "কনটেন্ট দিয়ে QR তৈরি করুন" },
        body: { en: "Enter a link or text, adjust size, margin and error correction, then choose Generate QR. Editing afterward clears the old result.", bn: "লিংক বা লেখা দিন, আকার, মার্জিন ও এরর কারেকশন ঠিক করে QR তৈরি করুন বাটনে ক্লিক করুন। পরে বদলালে আগের ফলাফল মুছে যাবে।" },
      },
      {
        title: { en: "Download the QR image", bn: "QR ছবিটি ডাউনলোড করুন" },
        body: { en: "Choose Download QR to save a PNG, or Print / Save PDF for one A4 portrait page with only the QR image. Generation and printing happen locally in your browser and need no account; large images scale to fit the page.", bn: "PNG সংরক্ষণ করতে QR ডাউনলোড করুন বেছে নিন অথবা শুধু QR ছবিসহ এক পৃষ্ঠার A4 পোর্ট্রেটের জন্য প্রিন্ট / PDF সংরক্ষণ বেছে নিন। ব্রাউজারেই QR তৈরি ও প্রিন্ট হয়, তাই অ্যাকাউন্টের প্রয়োজন নেই; বড় ছবি পৃষ্ঠার সঙ্গে মানানসই হয়।" },
      },
    ],
  },
  {
    id: "infographic-csv-charts",
    href: "/tools/infographic",
    title: { en: "Turn three rows into an infographic", bn: "তিনটি সারি দিয়ে ইনফোগ্রাফিক বানান" },
    description: { en: "A four-minute guide to paste-only CSV, eight chart types and local PNG/JPG/WebM/PDF export.", bn: "পেস্ট-করা CSV, আট ধরনের চার্ট ও স্থানীয় PNG/JPG/WebM/PDF এক্সপোর্টের চার মিনিটের গাইড।" },
    minutes: 4,
    steps: [
      {
        title: { en: "Open the infographic maker", bn: "ইনফোগ্রাফিক মেকারটি খুলুন" },
        body: { en: "Choose Start creating below. The infographic maker opens with an editable title and three example data rows.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। সম্পাদনযোগ্য শিরোনাম ও তিনটি নমুনা ডেটা সারিসহ ইনফোগ্রাফিক মেকারটি খুলবে।" },
      },
      {
        title: { en: "Load CSV and choose a chart", bn: "CSV বসান ও চার্ট বেছে নিন" },
        body: { en: "Paste exactly three label,value rows with values from 0 to 100 and choose Load CSV into form. Then pick a vertical bar, horizontal bar, line, lollipop, dot plot, step, combo or funnel chart.", bn: "০ থেকে ১০০-এর মধ্যে মানসহ ঠিক তিনটি label,value সারি পেস্ট করে CSV ফর্মে বসান বেছে নিন। তারপর উল্লম্ব বার, অনুভূমিক বার, লাইন, ললিপপ, ডট প্লট, স্টেপ, কম্বো বা ফানেল চার্ট বাছুন।" },
      },
      {
        title: { en: "Create, download or print the infographic", bn: "ইনফোগ্রাফিক তৈরি, ডাউনলোড বা প্রিন্ট করুন" },
        body: { en: "Choose Create design to update the preview, then download PNG or JPG, choose the silent animated WebM with a bouncing emoji, or choose Print / Save PDF. The 1080×1920 export and custom-size print page run locally and need no file upload; WebM export requires MediaRecorder support.", bn: "প্রিভিউ আপডেট করতে ডিজাইন তৈরি করুন, তারপর PNG বা JPG ডাউনলোড করুন, লাফানো ইমোজিসহ নীরব অ্যানিমেটেড WebM বেছে নিন অথবা প্রিন্ট / PDF সংরক্ষণ বেছে নিন। 1080×1920 এক্সপোর্ট ও কাস্টম আকারের প্রিন্ট পৃষ্ঠা স্থানীয়ভাবে তৈরি হয়, তাই ফাইল আপলোডের প্রয়োজন নেই; WebM এক্সপোর্টের জন্য MediaRecorder সমর্থন লাগবে।" },
      },
    ],
  },
  {
    id: "slide-snapshot-backup",
    href: "/tools/slide-maker",
    title: { en: "Save and restore a slide deck", bn: "স্লাইড ডেকের স্ন্যাপশট সংরক্ষণ ও পুনরুদ্ধার" },
    description: { en: "A three-minute guide to five browser-local snapshots, confirmed restore and a separate JSON backup.", bn: "ব্রাউজারে সংরক্ষিত পাঁচটি স্ন্যাপশট, নিশ্চিত পুনরুদ্ধার ও আলাদা JSON ব্যাকআপের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Create a deck in the slide maker", bn: "স্লাইড মেকারে ডেক তৈরি করুন" },
        body: { en: "Choose Start creating below. Edit the title and tagline, choose Create design, and duplicate a slide if you need another one.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। শিরোনাম ও ট্যাগলাইন বদলে ডিজাইন তৈরি করুন চাপুন; প্রয়োজন হলে স্লাইড ডুপ্লিকেট করুন।" },
      },
      {
        title: { en: "Save a local snapshot", bn: "স্থানীয় স্ন্যাপশট সংরক্ষণ করুন" },
        body: { en: "Under Local version history, choose Save snapshot. Create the design first if the form has unsaved edits. The five newest snapshots stay only in this browser.", bn: "Local version history অংশে স্ন্যাপশট সংরক্ষণ করুন চাপুন। ফর্মে অসমাপ্ত পরিবর্তন থাকলে আগে ডিজাইন তৈরি করুন চাপুন। সর্বশেষ পাঁচটি স্ন্যাপশট শুধু এই ব্রাউজারে থাকে।" },
      },
      {
        title: { en: "Restore or download a JSON backup", bn: "পুনরুদ্ধার করুন বা JSON ব্যাকআপ ডাউনলোড করুন" },
        body: { en: "Choose Restore snapshot and confirm to replace the current deck. Snapshots survive reloads but clearing site data removes them. Download deck JSON for a separate backup; cloud sync is not included.", bn: "স্ন্যাপশট পুনরুদ্ধার বেছে নিয়ে নিশ্চিত করলে বর্তমান ডেকের জায়গায় সেটি খুলবে। রিলোডের পরও স্ন্যাপশট থাকে, কিন্তু সাইট ডেটা মুছলে মুছে যায়। আলাদা ব্যাকআপের জন্য ডেক JSON ডাউনলোড করুন; ক্লাউড সিঙ্ক নেই।" },
      },
    ],
  },
  {
    id: "local-brand-kit",
    href: "/tools/brand-kit",
    title: { en: "Build a reusable brand kit", bn: "পুনরায় ব্যবহারযোগ্য ব্র্যান্ড কিট তৈরি করুন" },
    description: { en: "A three-minute guide to saving a palette and fonts, copying CSS and downloading JSON locally.", bn: "রঙের প্যালেট ও ফন্ট সংরক্ষণ, CSS কপি এবং স্থানীয় JSON ডাউনলোডের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Choose your brand basics", bn: "ব্র্যান্ডের মৌলিক তথ্য দিন" },
        body: { en: "Choose Start creating below. Enter a brand name and optional tagline, then pick a base HEX color, color harmony and font pairing.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। ব্র্যান্ডের নাম ও ঐচ্ছিক ট্যাগলাইন দিন, তারপর বেস HEX রঙ, রঙের হারমনি ও ফন্ট পেয়ারিং বাছুন।" },
      },
      {
        title: { en: "Save the kit and review the preview", bn: "কিট সংরক্ষণ করুন ও প্রিভিউ দেখুন" },
        body: { en: "Choose Save brand kit. The preview updates with five palette colors and your heading, body and Bangla font stacks; export buttons stay disabled while edits are unsaved.", bn: "ব্র্যান্ড কিট সংরক্ষণ করুন চাপুন। প্রিভিউতে পাঁচটি প্যালেট রঙ এবং আপনার হেডিং, বডি ও বাংলা ফন্ট স্ট্যাক দেখা যাবে; অসমাপ্ত সম্পাদনার সময় এক্সপোর্ট বাটন বন্ধ থাকে।" },
      },
      {
        title: { en: "Copy CSS or download JSON", bn: "CSS কপি করুন বা JSON ডাউনলোড করুন" },
        body: { en: "Choose Copy brand CSS for use in your own styles, or Download JSON for a versioned local backup. The kit stays in this browser and does not sync across devices.", bn: "নিজের স্টাইলে ব্যবহারের জন্য ব্র্যান্ড CSS কপি করুন অথবা ভার্সনসহ স্থানীয় ব্যাকআপের জন্য JSON ডাউনলোড করুন। কিটটি এই ব্রাউজারে থাকে এবং ডিভাইসগুলোর মধ্যে সিঙ্ক হয় না।" },
      },
    ],
  },
  {
    id: "local-invoice-maker",
    href: "/tools/invoice-maker",
    title: { en: "Create an invoice with automatic totals", bn: "স্বয়ংক্রিয় মোটসহ ইনভয়েস তৈরি করুন" },
    description: { en: "A three-minute guide to invoice details, validated line items, BDT totals and local document export.", bn: "ইনভয়েসের তথ্য, যাচাই করা পণ্যতালিকা, BDT মোট ও স্থানীয় ডকুমেন্ট এক্সপোর্টের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Enter the invoice and party details", bn: "ইনভয়েস ও পক্ষগুলোর তথ্য দিন" },
        body: { en: "Choose Start creating below. Enter an invoice number and date, then add your business and the customer's name and address.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। ইনভয়েস নম্বর ও তারিখ দিন, তারপর আপনার ব্যবসা এবং গ্রাহকের নাম ও ঠিকানা যোগ করুন।" },
      },
      {
        title: { en: "Add items and review the total", bn: "পণ্য যোগ করুন ও মোট দেখুন" },
        body: { en: "Complete up to three item rows with a description, whole-number quantity and price of up to two decimal places. Blank rows are ignored. Choose Create invoice to calculate the BDT total and update the preview.", bn: "সর্বোচ্চ তিনটি পণ্যের সারিতে বিবরণ, পূর্ণসংখ্যার পরিমাণ ও দশমিকের পর সর্বোচ্চ দুই ঘরসহ মূল্য দিন। খালি সারি বাদ দেওয়া হয়। BDT মোট হিসাব করতে ও প্রিভিউ আপডেট করতে ইনভয়েস তৈরি করুন চাপুন।" },
      },
      {
        title: { en: "Download or print the invoice", bn: "ইনভয়েস ডাউনলোড বা প্রিন্ট করুন" },
        body: { en: "Download the A4-portrait invoice as PNG or JPG, or choose Print / Save PDF. Invoice data is not uploaded or saved to a server.", bn: "A4 পোর্ট্রেইট ইনভয়েসটি PNG বা JPG হিসেবে ডাউনলোড করুন অথবা প্রিন্ট / PDF সংরক্ষণ বেছে নিন। ইনভয়েসের তথ্য কোনো সার্ভারে আপলোড বা সংরক্ষণ হয় না।" },
      },
    ],
  },
  {
    id: "local-cv-maker",
    href: "/tools/cv-maker",
    title: { en: "Build a one-page CV with education", bn: "শিক্ষাসহ এক পৃষ্ঠার সিভি তৈরি করুন" },
    description: { en: "A four-minute guide to profile details, validated skills and experience, optional education and A4 document/WebM export.", bn: "প্রোফাইলের তথ্য, যাচাই করা দক্ষতা ও অভিজ্ঞতা, ঐচ্ছিক শিক্ষা এবং A4 ডকুমেন্ট/WebM এক্সপোর্টের চার মিনিটের গাইড।" },
    minutes: 4,
    steps: [
      {
        title: { en: "Add your profile and summary", bn: "আপনার প্রোফাইল ও সারসংক্ষেপ যোগ করুন" },
        body: { en: "Choose Start creating below. Enter your name, role and contact details, then write a professional summary of up to 160 characters.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। নাম, পদবি ও যোগাযোগের তথ্য দিন, তারপর সর্বোচ্চ ১৬০ অক্ষরের পেশাদার সারসংক্ষেপ লিখুন।" },
      },
      {
        title: { en: "Add validated skills and experience", bn: "যাচাই করা দক্ষতা ও অভিজ্ঞতা যোগ করুন" },
        body: { en: "Add up to five skills and three experience entries. Use commas or new lines for skills and one new line per experience entry; the form explains the character limits.", bn: "সর্বোচ্চ পাঁচটি দক্ষতা ও তিনটি অভিজ্ঞতার তথ্য যোগ করুন। দক্ষতার জন্য কমা বা নতুন লাইন এবং প্রতিটি অভিজ্ঞতার জন্য একটি নতুন লাইন ব্যবহার করুন; ফর্মে অক্ষরের সীমা দেওয়া আছে।" },
      },
      {
        title: { en: "Include optional education", bn: "ঐচ্ছিক শিক্ষার তথ্য দিন" },
        body: { en: "Add up to two education entries, one per line. When education is present, the CV switches to a compact layout so the sections fit on one A4 page.", bn: "সর্বোচ্চ দুটি শিক্ষার তথ্য দিন, প্রতি লাইনে একটি। শিক্ষা যোগ করলে সিভিটি সংকুচিত বিন্যাসে যায়, যাতে সব বিভাগ এক A4 পৃষ্ঠায় ধরে।" },
      },
      {
        title: { en: "Create, download or print", bn: "তৈরি করুন, ডাউনলোড বা প্রিন্ট করুন" },
        body: { en: "Choose Create design and review the preview. Download PNG or JPG, choose the silent animated WebM with a bouncing emoji, or choose Print / Save PDF for a single A4-portrait document. WebM export runs locally and requires MediaRecorder support.", bn: "ডিজাইন তৈরি করুন চেপে প্রিভিউ দেখুন। PNG বা JPG ডাউনলোড করুন, লাফানো ইমোজিসহ নীরব অ্যানিমেটেড WebM বেছে নিন অথবা এক পৃষ্ঠার A4 পোর্ট্রেইট ডকুমেন্টের জন্য প্রিন্ট / PDF সংরক্ষণ বেছে নিন। WebM এক্সপোর্ট স্থানীয়ভাবে তৈরি হয় এবং MediaRecorder সমর্থন লাগবে।" },
      },
    ],
  },
  {
    id: "local-certificate-maker",
    href: "/tools/certificate-maker",
    title: { en: "Design a printable achievement certificate", bn: "প্রিন্টযোগ্য অর্জনের সার্টিফিকেট ডিজাইন করুন" },
    description: { en: "A three-minute guide to editable certificate content, exact-size image/WebM export and A4-landscape printing.", bn: "সম্পাদনযোগ্য সার্টিফিকেটের লেখা, সঠিক মাপের ছবি/WebM এক্সপোর্ট ও A4 ল্যান্ডস্কেপ প্রিন্টের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Edit the certificate content", bn: "সার্টিফিকেটের লেখা বদলান" },
        body: { en: "Choose Start creating below. Edit the certificate heading and recipient line, then pick an emoji and color theme.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। সার্টিফিকেটের শিরোনাম ও প্রাপকের লাইন বদলান, তারপর ইমোজি ও রঙের থিম বাছুন।" },
      },
      {
        title: { en: "Create and review the preview", bn: "তৈরি করুন ও প্রিভিউ দেখুন" },
        body: { en: "Choose Create design to update the 1754×1240 A4-landscape preview. If you edit again, regenerate the design before exporting.", bn: "1754×1240 A4 ল্যান্ডস্কেপ প্রিভিউ আপডেট করতে ডিজাইন তৈরি করুন চাপুন। আবার বদলালে এক্সপোর্টের আগে ডিজাইনটি পুনরায় তৈরি করুন।" },
      },
      {
        title: { en: "Download or print the certificate", bn: "সার্টিফিকেট ডাউনলোড বা প্রিন্ট করুন" },
        body: { en: "Download PNG or JPG, choose the silent animated WebM with a bouncing emoji, or choose Print / Save PDF to produce a single A4-landscape document. WebM export runs locally and requires MediaRecorder support.", bn: "PNG বা JPG ডাউনলোড করুন, লাফানো ইমোজিসহ নীরব অ্যানিমেটেড WebM বেছে নিন অথবা এক পৃষ্ঠার A4 ল্যান্ডস্কেপ ডকুমেন্টের জন্য প্রিন্ট / PDF সংরক্ষণ বেছে নিন। WebM এক্সপোর্ট স্থানীয়ভাবে তৈরি হয় এবং MediaRecorder সমর্থন লাগবে।" },
      },
    ],
  },
  {
    id: "local-stream-overlay",
    href: "/tools/stream-overlay",
    title: { en: "Create a transparent live-stream overlay", bn: "স্বচ্ছ লাইভ স্ট্রিম ওভারলে তৈরি করুন" },
    description: { en: "A three-minute guide to editable overlay content, preview-only helpers and transparent PNG export.", bn: "সম্পাদনযোগ্য ওভারলে, শুধু প্রিভিউর সহায়ক ও স্বচ্ছ PNG এক্সপোর্টের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Edit the overlay content", bn: "ওভারলের লেখা বদলান" },
        body: { en: "Choose Start creating below. Edit the title and tagline, pick an emoji and color theme, then choose Create design to update the preview.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। শিরোনাম ও ট্যাগলাইন বদলান, ইমোজি ও রঙের থিম বাছুন, তারপর প্রিভিউ আপডেট করতে ডিজাইন তৈরি করুন চাপুন।" },
      },
      {
        title: { en: "Use preview-only helpers", bn: "শুধু প্রিভিউর সহায়কগুলো ব্যবহার করুন" },
        body: { en: "Safe-zone guides and the optional brightness pulse appear only in the preview; reduced-motion preferences disable the pulse. Neither changes PNG export.", bn: "সেফ-জোন গাইড ও ঐচ্ছিক উজ্জ্বলতার পালস শুধু প্রিভিউতে দেখা যায়; মোশন কমানোর পছন্দ পালস বন্ধ করে। দুটোই PNG এক্সপোর্টে প্রভাব ফেলে না।" },
      },
      {
        title: { en: "Download the transparent PNG", bn: "স্বচ্ছ PNG ডাউনলোড করুন" },
        body: { en: "Download the 1920×1080 overlay as a transparent PNG. JPG and animated export are not included.", bn: "1920×1080 ওভারলেটি স্বচ্ছ PNG হিসেবে ডাউনলোড করুন। JPG ও অ্যানিমেটেড এক্সপোর্ট অন্তর্ভুক্ত নয়।" },
      },
    ],
  },
  {
    id: "local-book-cover",
    href: "/tools/book-cover",
    title: { en: "Design a portrait book cover", bn: "পোর্ট্রেইট বইয়ের প্রচ্ছদ ডিজাইন করুন" },
    description: { en: "A three-minute guide to editable title and author content, exact-size previews and local PNG/JPG/WebM/PDF export.", bn: "সম্পাদনযোগ্য শিরোনাম ও লেখকের তথ্য, সঠিক মাপের প্রিভিউ ও স্থানীয় PNG/JPG/WebM/PDF এক্সপোর্টের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Edit the title and author line", bn: "শিরোনাম ও লেখকের লাইন বদলান" },
        body: { en: "Choose Start creating below. Edit the book title and author line, then pick an emoji and color theme.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। বইয়ের শিরোনাম ও লেখকের লাইন বদলান, তারপর ইমোজি ও রঙের থিম বাছুন।" },
      },
      {
        title: { en: "Create and review the portrait preview", bn: "তৈরি করুন ও পোর্ট্রেইট প্রিভিউ দেখুন" },
        body: { en: "Choose Create design to update the exact 1600×2560 portrait preview. If you edit again, regenerate the design before exporting.", bn: "ঠিক 1600×2560 পোর্ট্রেইট প্রিভিউ আপডেট করতে ডিজাইন তৈরি করুন চাপুন। আবার বদলালে এক্সপোর্টের আগে ডিজাইনটি পুনরায় তৈরি করুন।" },
      },
      {
        title: { en: "Download or print the cover", bn: "প্রচ্ছদ ডাউনলোড বা প্রিন্ট করুন" },
        body: { en: "Download the finished cover as PNG or JPG, choose Download animated WebM for a 1.6-second silent looping emoji animation, or choose Print / Save PDF for a custom-size page. Export runs locally in your browser and needs no image upload.", bn: "সমাপ্ত প্রচ্ছদটি PNG বা JPG হিসেবে ডাউনলোড করুন, ১.৬ সেকেন্ডের নীরব লুপিং ইমোজি অ্যানিমেশনের জন্য অ্যানিমেটেড WebM ডাউনলোড বেছে নিন অথবা কাস্টম আকারের পৃষ্ঠার জন্য প্রিন্ট / PDF সংরক্ষণ বেছে নিন। এক্সপোর্ট আপনার ব্রাউজারেই স্থানীয়ভাবে হয়, তাই ছবি আপলোডের প্রয়োজন নেই।" },
      },
    ],
  },
  {
    id: "local-youtube-thumbnail",
    href: "/tools/youtube-thumbnail",
    title: { en: "Design a YouTube thumbnail", bn: "ইউটিউব থাম্বনেইল ডিজাইন করুন" },
    description: { en: "A three-minute guide to bold editable content, the exact 1280×720 preview and local PNG/JPG/WebM/PDF export.", bn: "বড় সম্পাদনযোগ্য লেখা, ঠিক 1280×720 প্রিভিউ ও স্থানীয় PNG/JPG/WebM/PDF এক্সপোর্টের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Edit the thumbnail message", bn: "থাম্বনেইলের বার্তা বদলান" },
        body: { en: "Choose Start creating below. Edit the bold title and tagline, then pick an emoji and color theme.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। বড় শিরোনাম ও ট্যাগলাইন বদলান, তারপর ইমোজি ও রঙের থিম বাছুন।" },
      },
      {
        title: { en: "Create and review the landscape preview", bn: "তৈরি করুন ও ল্যান্ডস্কেপ প্রিভিউ দেখুন" },
        body: { en: "Choose Create design to update the exact 1280×720 landscape preview. If you edit again, regenerate the design before exporting.", bn: "ঠিক 1280×720 ল্যান্ডস্কেপ প্রিভিউ আপডেট করতে ডিজাইন তৈরি করুন চাপুন। আবার বদলালে এক্সপোর্টের আগে ডিজাইনটি পুনরায় তৈরি করুন।" },
      },
      {
        title: { en: "Download or print the thumbnail", bn: "থাম্বনেইল ডাউনলোড বা প্রিন্ট করুন" },
        body: { en: "Download the finished thumbnail as PNG or JPG, choose Download animated WebM for a 1.6-second silent looping emoji animation, or choose Print / Save PDF for a custom-size page. The export is 1280×720 pixels and runs locally without an image upload.", bn: "সমাপ্ত থাম্বনেইলটি PNG বা JPG হিসেবে ডাউনলোড করুন, ১.৬ সেকেন্ডের নীরব লুপিং ইমোজি অ্যানিমেশনের জন্য অ্যানিমেটেড WebM ডাউনলোড বেছে নিন অথবা কাস্টম আকারের পৃষ্ঠার জন্য প্রিন্ট / PDF সংরক্ষণ বেছে নিন। এক্সপোর্টটি 1280×720 পিক্সেলের হবে এবং ছবি আপলোড ছাড়াই স্থানীয়ভাবে তৈরি হবে।" },
      },
    ],
  },
  {
    id: "local-t-shirt-designer",
    href: "/tools/t-shirt-design",
    title: { en: "Create a custom T-shirt design", bn: "নিজস্ব টি-শার্টের ডিজাইন তৈরি করুন" },
    description: { en: "A three-minute guide to editable print text, emoji and colors, the locked 1200×1600 preset and local PNG/JPG/WebM/PDF export.", bn: "সম্পাদনযোগ্য প্রিন্টের লেখা, ইমোজি ও রং, নির্দিষ্ট 1200×1600 প্রিসেট ও স্থানীয় PNG/JPG/WebM/PDF এক্সপোর্টের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Edit the print design", bn: "প্রিন্টের ডিজাইনটি বদলান" },
        body: { en: "Choose Start creating below. Keep the locked T-shirt design · 1200×1600 preset selected, then edit the title and tagline and pick an emoji and color theme.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। নির্দিষ্ট T-shirt design · 1200×1600 প্রিসেটটি নির্বাচিত রাখুন, তারপর শিরোনাম ও ট্যাগলাইন বদলে ইমোজি ও রঙের থিম বাছুন।" },
      },
      {
        title: { en: "Review the T-shirt preview", bn: "টি-শার্টের প্রিভিউ দেখুন" },
        body: { en: "Choose Create design to update the exact 1200×1600 portrait preview. If you edit again, regenerate the design before exporting.", bn: "ঠিক 1200×1600 পোর্ট্রেইট প্রিভিউ আপডেট করতে ডিজাইন তৈরি করুন চাপুন। আবার বদলালে এক্সপোর্টের আগে ডিজাইনটি পুনরায় তৈরি করুন।" },
      },
      {
        title: { en: "Download or print the design", bn: "ডিজাইন ডাউনলোড বা প্রিন্ট করুন" },
        body: { en: "Download the finished design as PNG or JPG, choose the silent animated WebM with a bouncing emoji, or choose Print / Save PDF for a custom-size page. The export is 1200×1600 pixels and runs locally without an image upload; WebM export requires MediaRecorder support.", bn: "সমাপ্ত ডিজাইনটি PNG বা JPG হিসেবে ডাউনলোড করুন, লাফানো ইমোজিসহ নীরব অ্যানিমেটেড WebM বেছে নিন অথবা কাস্টম আকারের পৃষ্ঠার জন্য প্রিন্ট / PDF সংরক্ষণ বেছে নিন। এক্সপোর্টটি 1200×1600 পিক্সেলের হবে এবং ছবি আপলোড ছাড়াই স্থানীয়ভাবে তৈরি হবে; WebM এক্সপোর্টের জন্য MediaRecorder সমর্থন লাগবে।" },
      },
    ],
  },
  {
    id: "local-invitation-maker",
    href: "/tools/invitation-maker",
    title: { en: "Create a wedding or event invitation", bn: "বিয়ে বা অনুষ্ঠানের আমন্ত্রণপত্র তৈরি করুন" },
    description: { en: "A three-minute guide to editable names and event details, the locked 1080×1350 preset and local PNG/JPG/WebM/PDF export.", bn: "সম্পাদনযোগ্য নাম ও অনুষ্ঠানের তথ্য, নির্দিষ্ট 1080×1350 প্রিসেট ও স্থানীয় PNG/JPG/WebM/PDF এক্সপোর্টের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Edit names and event details", bn: "নাম ও অনুষ্ঠানের তথ্য বদলান" },
        body: { en: "Choose Start creating below. Keep the locked Invitation card · 1080×1350 preset selected, then edit the names, date and venue line and pick an emoji and color theme.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। নির্দিষ্ট Invitation card · 1080×1350 প্রিসেটটি নির্বাচিত রাখুন, তারপর নাম, তারিখ ও ভেন্যুর লাইন বদলে ইমোজি ও রঙের থিম বাছুন।" },
      },
      {
        title: { en: "Review the invitation preview", bn: "আমন্ত্রণপত্রের প্রিভিউ দেখুন" },
        body: { en: "Choose Create design to update the exact 1080×1350 portrait preview. If you edit again, regenerate the design before exporting.", bn: "ঠিক 1080×1350 পোর্ট্রেইট প্রিভিউ আপডেট করতে ডিজাইন তৈরি করুন চাপুন। আবার বদলালে এক্সপোর্টের আগে ডিজাইনটি পুনরায় তৈরি করুন।" },
      },
      {
        title: { en: "Download or print the invitation", bn: "আমন্ত্রণপত্র ডাউনলোড বা প্রিন্ট করুন" },
        body: { en: "Download the finished invitation as PNG or JPG, choose Download animated WebM for a 1.6-second silent looping emoji animation, or choose Print / Save PDF for a custom-size page. The export is 1080×1350 pixels and runs locally without an image upload.", bn: "সমাপ্ত আমন্ত্রণপত্রটি PNG বা JPG হিসেবে ডাউনলোড করুন, ১.৬ সেকেন্ডের নীরব লুপিং ইমোজি অ্যানিমেশনের জন্য অ্যানিমেটেড WebM ডাউনলোড বেছে নিন অথবা কাস্টম আকারের পৃষ্ঠার জন্য প্রিন্ট / PDF সংরক্ষণ বেছে নিন। এক্সপোর্টটি 1080×1350 পিক্সেলের হবে এবং ছবি আপলোড ছাড়াই স্থানীয়ভাবে তৈরি হবে।" },
      },
    ],
  },
  {
    id: "local-color-palette",
    href: "/tools/color-palette",
    title: { en: "Generate a five-color palette", bn: "পাঁচ রঙের প্যালেট তৈরি করুন" },
    description: { en: "A two-minute guide to HEX input, four harmonies, five local swatches and click-to-copy colors.", bn: "HEX ইনপুট, চার ধরনের হারমনি, পাঁচটি স্থানীয় রঙের সোয়াচ ও ক্লিক করে রঙ কপির দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Choose a base color and harmony", bn: "বেস রঙ ও হারমনি বেছে নিন" },
        body: { en: "Choose Start creating below. Enter a valid three- or six-digit HEX color, with or without #, or use the color picker. Then choose analogous, complementary, triadic or monochromatic harmony.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। # সহ বা ছাড়া সঠিক তিন বা ছয় অঙ্কের HEX রঙ দিন অথবা কালার পিকার ব্যবহার করুন। তারপর অ্যানালগাস, কমপ্লিমেন্টারি, ট্রায়াডিক বা মনোক্রোমেটিক হারমনি বেছে নিন।" },
      },
      {
        title: { en: "Generate five swatches", bn: "পাঁচটি সোয়াচ তৈরি করুন" },
        body: { en: "Choose Generate palette to create five colors locally. Invalid HEX shows an error and keeps the previous palette; no account or upload is needed.", bn: "স্থানীয়ভাবে পাঁচটি রঙ তৈরি করতে প্যালেট তৈরি করুন বেছে নিন। ভুল HEX থাকলে ত্রুটি দেখা যাবে এবং আগের প্যালেটটি থাকবে; অ্যাকাউন্ট বা আপলোডের প্রয়োজন নেই।" },
      },
      {
        title: { en: "Copy a color", bn: "একটি রঙ কপি করুন" },
        body: { en: "Select any swatch to copy its HEX value with your browser's clipboard. If clipboard access is unavailable, the tool shows an error.", bn: "ব্রাউজারের ক্লিপবোর্ড দিয়ে HEX মান কপি করতে যেকোনো সোয়াচ নির্বাচন করুন। ক্লিপবোর্ড ব্যবহার করা না গেলে টুলটি ত্রুটি দেখাবে।" },
      },
    ],
  },
  {
    id: "local-font-pairing",
    href: "/tools/font-pairing",
    title: { en: "Pair heading, body and Bangla fonts", bn: "হেডিং, বডি ও বাংলা ফন্টের পেয়ারিং করুন" },
    description: { en: "A two-minute guide to four system-font pairings, editable sample text and copyable CSS without downloading font files.", bn: "চারটি সিস্টেম-ফন্ট পেয়ারিং, সম্পাদনযোগ্য নমুনা লেখা ও ফন্ট ফাইল ডাউনলোড ছাড়াই CSS কপির দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Enter sample text and choose a pairing", bn: "নমুনা লেখা দিন ও পেয়ারিং বেছে নিন" },
        body: { en: "Choose Start creating below. Enter up to 120 characters of Bangla or English sample text, then select one of the four font pairings.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। সর্বোচ্চ ১২০ অক্ষরের বাংলা বা ইংরেজি নমুনা লেখা দিন, তারপর চারটি ফন্ট পেয়ারিং থেকে একটি বেছে নিন।" },
      },
      {
        title: { en: "Compare the three font stacks", bn: "তিনটি ফন্ট স্ট্যাক তুলনা করুন" },
        body: { en: "Review the heading, body and Bangla previews with the selected stacks. Appearance depends on installed system fonts and fallbacks; no font files are downloaded.", bn: "নির্বাচিত স্ট্যাকসহ হেডিং, বডি ও বাংলার প্রিভিউ দেখুন। ডিভাইসে ইনস্টল করা সিস্টেম ফন্ট ও ফলব্যাকের উপর চেহারা নির্ভর করে; কোনো ফন্ট ফাইল ডাউনলোড হয় না।" },
      },
      {
        title: { en: "Copy the CSS", bn: "CSS কপি করুন" },
        body: { en: "Choose Copy font CSS to copy the selected pairing's .poster-heading, .poster-body and .poster-bangla rules. Clipboard failures are shown as an error.", bn: "নির্বাচিত পেয়ারিংয়ের .poster-heading, .poster-body ও .poster-bangla নিয়ম কপি করতে ফন্ট CSS কপি করুন বেছে নিন। ক্লিপবোর্ড ব্যর্থ হলে ত্রুটি দেখা যাবে।" },
      },
    ],
  },
  {
    id: "local-age-bmi-calculator",
    href: "/tools/age-bmi-calculator",
    title: { en: "Calculate calendar age and BMI locally", bn: "স্থানীয়ভাবে বয়স ও BMI বের করুন" },
    description: { en: "A three-minute guide to calendar-aware age, BMI categories, validation and the general screening disclaimer.", bn: "ক্যালেন্ডার-ভিত্তিক বয়স, BMI বিভাগ, যাচাইকরণ ও সাধারণ স্ক্রিনিং ডিসক্লেমারের তিন মিনিটের গাইড।" },
    minutes: 3,
    steps: [
      {
        title: { en: "Calculate your calendar age", bn: "আপনার ক্যালেন্ডার বয়স বের করুন" },
        body: { en: "Choose Start creating below. Enter your birth date and calculation date, then choose Calculate age. The result shows years, months and days plus total days; a future birth date relative to the calculation date is rejected.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। জন্মতারিখ ও হিসাবের তারিখ দিয়ে বয়স বের করুন বেছে নিন। ফলাফলে বছর, মাস ও দিনের সঙ্গে মোট দিন দেখা যাবে; হিসাবের তারিখের পরের জন্মতারিখ গ্রহণ করা হয় না।" },
      },
      {
        title: { en: "Calculate BMI and its category", bn: "BMI ও তার বিভাগ বের করুন" },
        body: { en: "Enter weight in kilograms and height in centimetres, then choose Calculate BMI. The tool rounds to one decimal place and labels the result Underweight, Normal, Overweight or Obese.", bn: "কিলোগ্রামে ওজন ও সেন্টিমিটারে উচ্চতা দিয়ে BMI বের করুন বেছে নিন। টুলটি দশমিকের পর এক ঘর পর্যন্ত মান দেখায় এবং কম ওজন, স্বাভাবিক, অতিরিক্ত ওজন বা স্থূলতা বিভাগ দেয়।" },
      },
      {
        title: { en: "Review validation and the BMI notice", bn: "যাচাইকরণ ও BMI নোটিশটি দেখুন" },
        body: { en: "Weight and height must be positive numbers. BMI is a general screening indicator, not medical advice. Both calculations run locally without an account.", bn: "ওজন ও উচ্চতা ধনাত্মক সংখ্যা হতে হবে। BMI একটি সাধারণ স্ক্রিনিং সূচক, চিকিৎসা পরামর্শ নয়। দুটো হিসাবই অ্যাকাউন্ট ছাড়াই স্থানীয়ভাবে হয়।" },
      },
    ],
  },
  {
    id: "local-password-generator",
    href: "/tools/password-generator",
    title: { en: "Generate a strong password locally", bn: "স্থানীয়ভাবে শক্ত পাসওয়ার্ড তৈরি করুন" },
    description: { en: "A two-minute guide to length and character options, cryptographic local generation, validation and clipboard copying.", bn: "দৈর্ঘ্য ও অক্ষরের বিকল্প, ক্রিপ্টোগ্রাফিক স্থানীয় তৈরি, যাচাইকরণ ও ক্লিপবোর্ডে কপির দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Choose length and character sets", bn: "দৈর্ঘ্য ও অক্ষরের সেট বেছে নিন" },
        body: { en: "Choose Start creating below. Enter a whole-number length from 8 to 64 and select at least one of uppercase letters, lowercase letters, numbers or symbols.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। ৮ থেকে ৬৪-এর মধ্যে পূর্ণসংখ্যার দৈর্ঘ্য দিন এবং বড় হাতের অক্ষর, ছোট হাতের অক্ষর, সংখ্যা বা প্রতীকের মধ্যে অন্তত একটি সেট বাছুন।" },
      },
      {
        title: { en: "Generate with local cryptography", bn: "স্থানীয় ক্রিপ্টোগ্রাফি দিয়ে তৈরি করুন" },
        body: { en: "Choose Generate password. The generator uses crypto.getRandomValues in your browser; nothing is saved or sent to a server.", bn: "পাসওয়ার্ড তৈরি করুন বেছে নিন। জেনারেটরটি আপনার ব্রাউজারে crypto.getRandomValues ব্যবহার করে; কিছু সংরক্ষণ বা সার্ভারে পাঠানো হয় না।" },
      },
      {
        title: { en: "Copy and review validation", bn: "কপি করুন ও যাচাইকরণ দেখুন" },
        body: { en: "An invalid length or no selected character set clears the output and shows an error. For a valid result, use Copy to place it on your browser's clipboard; clipboard failures are shown as an error.", bn: "ভুল দৈর্ঘ্য বা কোনো অক্ষরের সেট বাছা না থাকলে আউটপুট মুছে যায় এবং ত্রুটি দেখা যায়। সঠিক ফলাফলের জন্য ব্রাউজারের ক্লিপবোর্ডে রাখতে কপি করুন ব্যবহার করুন; ক্লিপবোর্ড ব্যর্থ হলে ত্রুটি দেখা যাবে।" },
      },
    ],
  },
  {
    id: "local-quiz-game",
    href: "/tools/quiz-game",
    title: { en: "Play the five-question bilingual quiz", bn: "পাঁচ প্রশ্নের দ্বিভাষিক কুইজ খেলুন" },
    description: { en: "A two-minute guide to answer locking, instant feedback, scoring, final percentage and restart.", bn: "উত্তর লক, তাৎক্ষণিক ফিডব্যাক, স্কোর, চূড়ান্ত শতাংশ ও পুনরায় শুরুর দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Answer one question at a time", bn: "একবারে একটি প্রশ্নের উত্তর দিন" },
        body: { en: "Choose Start creating below and answer the five original Bangla or English questions. Options lock after selection; a correct answer adds one point, while a wrong answer reveals the correct option without adding a point.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করে পাঁচটি মৌলিক বাংলা বা ইংরেজি প্রশ্নের উত্তর দিন। উত্তর বাছার পর অপশনগুলো লক হয়ে যায়; সঠিক উত্তরে এক পয়েন্ট যোগ হয়, আর ভুল উত্তরে সঠিক অপশনটি দেখায় কিন্তু পয়েন্ট যোগ হয় না।" },
      },
      {
        title: { en: "Advance and review your score", bn: "এগিয়ে যান ও স্কোর দেখুন" },
        body: { en: "Read the feedback, then choose Next question. On the fifth question choose See results to view your score out of five and the rounded percentage.", bn: "ফিডব্যাক পড়ে পরের প্রশ্ন বেছে নিন। পঞ্চম প্রশ্নে ফলাফল দেখুন বেছে নিয়ে পাঁচের মধ্যে আপনার স্কোর ও নিকটতম পূর্ণসংখ্যায় শতাংশ দেখুন।" },
      },
      {
        title: { en: "Restart after finishing", bn: "শেষ করার পর আবার শুরু করুন" },
        body: { en: "On the results screen choose Play again to return to question one with a zero score. You can also switch between Bangla and English; all questions are original local content with no external feed.", bn: "ফলাফলের পর্দায় আবার খেলুন বেছে নিয়ে শূন্য স্কোর নিয়ে প্রথম প্রশ্নে ফিরে যান। বাংলা ও ইংরেজির মধ্যেও বদলাতে পারেন; সব প্রশ্নই মৌলিক স্থানীয় কনটেন্ট, কোনো বাহ্যিক ফিড নেই।" },
      },
    ],
  },
  {
    id: "local-tic-tac-toe",
    href: "/games/tic-tac-toe",
    title: { en: "Play local two-player tic-tac-toe", bn: "স্থানীয় দুই খেলোয়াড়ের টিক-ট্যাক-টো খেলুন" },
    description: { en: "A two-minute guide to alternating turns, win and draw detection, score tracking and round controls.", bn: "পালাবদল, জয় ও ড্র শনাক্তকরণ, স্কোর ট্র্যাকিং ও রাউন্ড নিয়ন্ত্রণের দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Take turns on the nine-cell board", bn: "নয় ঘরের বোর্ডে পালা করে খেলুন" },
        body: { en: "Choose Start creating below. X starts, then players alternate selecting empty cells. Occupied cells are disabled, and two players share the same device.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। X দিয়ে শুরু হয়, তারপর খেলোয়াড়রা খালি ঘর বাছাই করে পালা বদলান। দখল করা ঘর বন্ধ থাকে এবং দুই খেলোয়াড় একই ডিভাইস ব্যবহার করেন।" },
      },
      {
        title: { en: "Finish a win or draw", bn: "জয় বা ড্র দিয়ে রাউন্ড শেষ করুন" },
        body: { en: "Complete any of the eight rows, columns or diagonals to win and highlight the winning line. A full board without a winner is a draw; the board locks and the appropriate score increases.", bn: "আটটি সারি, কলাম বা তির্যক রেখার যেকোনো একটি সম্পূর্ণ করে জিতুন এবং বিজয়ী রেখাটি হাইলাইট হবে। বিজয়ী ছাড়া বোর্ড পূর্ণ হলে ড্র হয়; বোর্ড লক হয় এবং সংশ্লিষ্ট স্কোর বাড়ে।" },
      },
      {
        title: { en: "Start a round or reset the score", bn: "নতুন রাউন্ড শুরু করুন বা স্কোর রিসেট করুন" },
        body: { en: "Choose Next round to clear the board and return to X while preserving scores. Reset score separately zeros X, O and draws. Scores last for this visit only.", bn: "বোর্ড খালি করে স্কোর অক্ষুণ্ণ রেখে X-এ ফিরতে পরের রাউন্ড বেছে নিন। X, O ও ড্র আলাদাভাবে শূন্য করতে স্কোর রিসেট ব্যবহার করুন। স্কোর শুধু এই ভিজিটের জন্য থাকে।" },
      },
    ],
  },
  {
    id: "local-emi-calculator",
    href: "/tools/emi-calculator",
    title: { en: "Calculate a loan EMI locally", bn: "স্থানীয়ভাবে লোনের EMI বের করুন" },
    description: { en: "A two-minute guide to reducing-balance EMI, zero-interest loans, validation and local BDT results.", bn: "Reducing-balance EMI, শূন্য সুদের লোন, যাচাইকরণ ও স্থানীয় BDT ফলাফলের দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Enter the loan details", bn: "লোনের তথ্য দিন" },
        body: { en: "Choose Start creating below. Enter a positive loan amount, a non-negative annual interest rate and a whole-number term in months greater than zero, then choose Calculate EMI.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। ধনাত্মক লোনের পরিমাণ, শূন্য বা তার বেশি বার্ষিক সুদের হার ও শূন্যের বেশি পূর্ণ সংখ্যার মেয়াদ মাসে দিয়ে EMI বের করুন বেছে নিন।" },
      },
      {
        title: { en: "Review EMI and total repayment", bn: "EMI ও মোট পরিশোধ দেখুন" },
        body: { en: "The reducing-balance estimate shows monthly EMI, total interest and total payment in BDT with two decimal places. At zero interest, the principal is divided by the months and total interest is zero.", bn: "Reducing-balance পদ্ধতির অনুমানে মাসিক EMI, মোট সুদ ও মোট পরিশোধ BDT-তে দশমিকের পর দুই ঘরসহ দেখা যাবে। শূন্য সুদে লোনের পরিমাণকে মাস দিয়ে ভাগ করা হয় এবং মোট সুদ শূন্য হয়।" },
      },
      {
        title: { en: "Review validation and the estimate notice", bn: "যাচাইকরণ ও অনুমানের নোটিশ দেখুন" },
        body: { en: "Invalid input clears the result and shows a specific error. The calculation runs locally without an account and sends no loan details to a server; actual lender rates, fees and final rounding may differ.", bn: "ভুল ইনপুট দিলে আগের ফলাফল মুছে যায় এবং নির্দিষ্ট ত্রুটি দেখা যায়। হিসাবটি অ্যাকাউন্ট ছাড়াই স্থানীয়ভাবে হয় এবং কোনো লোনের তথ্য সার্ভারে পাঠানো হয় না; প্রকৃত লেন্ডারের হার, ফি ও চূড়ান্ত rounding আলাদা হতে পারে।" },
      },
    ],
  },
  {
    id: "local-image-compressor",
    href: "/tools/image-compressor",
    title: { en: "Convert and resize an image locally", bn: "স্থানীয়ভাবে ছবির ফরম্যাট ও আকার বদলান" },
    description: { en: "A two-minute guide to local PNG/JPEG/WebP conversion, quality, resizing and downloads.", bn: "স্থানীয় PNG/JPEG/WebP রূপান্তর, কোয়ালিটি, রিসাইজ ও ডাউনলোডের দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Choose the image and output format", bn: "ছবি ও আউটপুট ফরম্যাট বাছুন" },
        body: { en: "Choose Start creating below, then select a PNG, JPEG or WebP file up to 10 MB and an output format. Quality from 10–100% applies to JPEG/WebP; PNG ignores it. Choosing a file does not upload it.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করে সর্বোচ্চ ১০ MB-এর PNG, JPEG বা WebP ফাইল ও আউটপুট ফরম্যাট বাছুন। ১০–১০০% কোয়ালিটি JPEG/WebP-তে প্রযোজ্য; PNG-তে নয়। ফাইল বাছাই করলেই তা আপলোড হয় না।" },
      },
      {
        title: { en: "Resize and convert", bn: "আকার বদলে রূপান্তর করুন" },
        body: { en: "Set a maximum dimension from 16 to 4096 pixels; the tool never enlarges the image. Choose Convert image and review the output dimensions, format and byte size. A smaller file is not guaranteed, and JPEG uses a white background for transparency.", bn: "সর্বোচ্চ ডাইমেনশন ১৬ থেকে ৪০৯৬ পিক্সেলের মধ্যে দিন; টুলটি ছবিটি বড় করে না। ছবি রূপান্তর করুন বেছে আউটপুটের ডাইমেনশন, ফরম্যাট ও বাইট আকার দেখুন। ফাইল ছোট হবে তার নিশ্চয়তা নেই, এবং স্বচ্ছতার জন্য JPEG-এ সাদা ব্যাকগ্রাউন্ড ব্যবহৃত হয়।" },
      },
      {
        title: { en: "Download the converted image", bn: "রূপান্তরিত ছবিটি ডাউনলোড করুন" },
        body: { en: "Choose Download image to save himel-image.png, himel-image.jpg or himel-image.webp. The original is not overwritten, and conversion runs locally without an account.", bn: "himel-image.png, himel-image.jpg বা himel-image.webp সংরক্ষণ করতে ছবি ডাউনলোড করুন বেছে নিন। মূল ফাইলটি বদলায় না এবং অ্যাকাউন্ট ছাড়াই রূপান্তর স্থানীয়ভাবে হয়।" },
      },
    ],
  },
  {
    id: "animated-meme-webm",
    href: "/tools/meme-maker",
    title: { en: "Export an animated meme as WebM", bn: "মিমটি অ্যানিমেটেড WebM হিসেবে এক্সপোর্ট করুন" },
    description: { en: "A two-minute guide to a local 1.6-second silent WebM with a bouncing emoji and dirty-preview protection.", bn: "লাফানো ইমোজি ও পুরোনো প্রিভিউ রক্ষার সুবিধাসহ স্থানীয় ১.৬ সেকেন্ডের নীরব WebM-এর দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Create the current meme", bn: "বর্তমান মিমটি তৈরি করুন" },
        body: { en: "Choose Start creating below. Edit the top and bottom text, emoji and color theme, then choose Create meme. After any later edit, regenerate before exporting so the download cannot use a stale preview.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। উপরের ও নিচের লেখা, ইমোজি ও রঙের থিম বদলে মিম তৈরি করুন চাপুন। পরে কিছু বদলালে ডাউনলোডে পুরোনো প্রিভিউ যাতে না যায়, তার জন্য আবার তৈরি করুন।" },
      },
      {
        title: { en: "Download the animated WebM", bn: "অ্যানিমেটেড WebM ডাউনলোড করুন" },
        body: { en: "Choose Download animated WebM and wait about two seconds. The 1080×1080 silent video lasts 1.6 seconds and loops the emoji bounce. Export requires MediaRecorder support and runs locally without uploading text or images.", bn: "অ্যানিমেটেড WebM ডাউনলোড বেছে প্রায় দুই সেকেন্ড অপেক্ষা করুন। 1080×1080 নীরব ভিডিওটি ১.৬ সেকেন্ড স্থায়ী এবং ইমোজির লাফানো লুপ করে। এক্সপোর্টের জন্য MediaRecorder সমর্থন লাগবে এবং লেখা বা ছবি আপলোড ছাড়াই স্থানীয়ভাবে কাজ হবে।" },
      },
      {
        title: { en: "Review the file and its limits", bn: "ফাইল ও তার সীমাবদ্ধতা দেখুন" },
        body: { en: "The download is named himel-meme.webm and plays in compatible browsers and players. It has no audio or timeline editor; choose PNG or JPG when you need a still image.", bn: "ডাউনলোড করা ফাইলটির নাম himel-meme.webm এবং এটি সামঞ্জস্যপূর্ণ ব্রাউজার ও প্লেয়ারে চলে। এতে কোনো অডিও বা টাইমলাইন এডিটর নেই; স্থির ছবির জন্য PNG বা JPG বেছে নিন।" },
      },
    ],
  },
  {
    id: "local-sticker-pack",
    href: "/tools/sticker-pack",
    title: { en: "Download transparent stickers and looping GIFs", bn: "স্বচ্ছ স্টিকার ও লুপিং GIFগুলো ডাউনলোড করুন" },
    description: { en: "A two-minute guide to 12 transparent PNG stickers and the LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR and LIKE cards’ reduced-motion-aware previews and four-frame GIF exports.", bn: "১২টি স্বচ্ছ PNG স্টিকার এবং LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR ও LIKE কার্ডের মোশন-সচেতন প্রিভিউ ও চার ফ্রেমের GIF এক্সপোর্টের দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Choose a sticker and language", bn: "স্টিকার ও ভাষা বেছে নিন" },
        body: { en: "Choose Start creating below. Review the 12 original emoji designs and switch between Bangla and English; the selected language is used for the sticker label. The LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR and LIKE cards also have separate animated GIF buttons.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। ১২টি মৌলিক ইমোজি ডিজাইন দেখুন এবং বাংলা ও ইংরেজির মধ্যে বদলান; নির্বাচিত ভাষাটি স্টিকারের লেবেলে ব্যবহৃত হবে। LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR ও LIKE কার্ডে আলাদা অ্যানিমেটেড GIF বাটনও রয়েছে।" },
      },
      {
        title: { en: "Download a transparent PNG", bn: "স্বচ্ছ PNG ডাউনলোড করুন" },
        body: { en: "Choose Download sticker under any design to save a 512×512 PNG with transparent corners. For example, LOL saves as himel-sticker-lol.png. Rendering is local and needs no account or image upload.", bn: "যেকোনো ডিজাইনের নিচে স্টিকার ডাউনলোড করুন বেছে 512×512 PNG সংরক্ষণ করুন, যার কোণগুলো স্বচ্ছ। যেমন, LOL ফাইলটি himel-sticker-lol.png নামে সংরক্ষিত হবে। রেন্ডারিং স্থানীয়ভাবে হয় এবং অ্যাকাউন্ট বা ছবি আপলোডের প্রয়োজন নেই।" },
      },
      {
        title: { en: "Export the looping LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR and LIKE GIFs", bn: "লুপিং LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR ও LIKE GIFগুলো এক্সপোর্ট করুন" },
        body: { en: "On the LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR or LIKE card, choose Download animated GIF to save himel-sticker-lol.gif, himel-sticker-wow.gif, himel-sticker-cool.gif, himel-sticker-love.gif, himel-sticker-think.gif, himel-sticker-sleepy.gif, himel-sticker-party.gif, himel-sticker-win.gif, himel-sticker-funny.gif, himel-sticker-heart.gif, himel-sticker-star.gif or himel-sticker-thumbs.gif: 256×256, four-frame looping GIFs with transparent corners. Reduced motion disables only the preview bounce.", bn: "LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR বা LIKE কার্ডে অ্যানিমেটেড GIF ডাউনলোড করুন বেছে himel-sticker-lol.gif, himel-sticker-wow.gif, himel-sticker-cool.gif, himel-sticker-love.gif, himel-sticker-think.gif, himel-sticker-sleepy.gif, himel-sticker-party.gif, himel-sticker-win.gif, himel-sticker-funny.gif, himel-sticker-heart.gif, himel-sticker-star.gif বা himel-sticker-thumbs.gif সংরক্ষণ করুন—কোণ স্বচ্ছ এমন 256×256, চার ফ্রেমের লুপিং GIF। মোশন কমানোর সেটিং শুধু প্রিভিউর লাফানো বন্ধ করে।" },
      },
    ],
  },
  {
    id: "local-caption-generator",
    href: "/tools/caption-generator",
    title: { en: "Generate captions and hashtags in Bangla or English", bn: "বাংলা বা ইংরেজিতে ক্যাপশন ও হ্যাশট্যাগ তৈরি করুন" },
    description: { en: "A two-minute guide to three local caption templates, selectable Bangla/English output and platform-specific hashtags.", bn: "তিনটি স্থানীয় ক্যাপশন টেমপ্লেট, বাংলা/ইংরেজি আউটপুট ও প্ল্যাটফর্মভিত্তিক হ্যাশট্যাগের দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Choose the topic, tone and platform", bn: "বিষয়, ধরন ও প্ল্যাটফর্ম বাছুন" },
        body: { en: "Choose Start creating below. Enter a 2–80 character topic, then select Funny, Inspirational or Promotional, Facebook, Instagram or YouTube, and Bangla or English caption output. Editing any option clears the previous result.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। ২–৮০ অক্ষরের বিষয় লিখুন, তারপর মজার, অনুপ্রেরণামূলক বা প্রচারমূলক ধরন, Facebook, Instagram বা YouTube প্ল্যাটফর্ম এবং বাংলা বা ইংরেজি ক্যাপশনের ভাষা বাছুন। কোনো অপশন বদলালে আগের ফলাফল মুছে যায়।" },
      },
      {
        title: { en: "Generate three captions and hashtags", bn: "তিনটি ক্যাপশন ও হ্যাশট্যাগ তৈরি করুন" },
        body: { en: "Choose Generate captions. The tool returns three original templates in the selected language, plus a topic hashtag, HimelFunWorld and three platform-specific tags. It runs locally and sends no text to an AI or external service.", bn: "ক্যাপশন তৈরি করুন বেছে নিন। টুলটি নির্বাচিত ভাষায় তিনটি মৌলিক টেমপ্লেট, বিষয়ভিত্তিক একটি হ্যাশট্যাগ, HimelFunWorld ও তিনটি প্ল্যাটফর্মভিত্তিক ট্যাগ দেখাবে। এটি স্থানীয়ভাবে কাজ করে এবং কোনো লেখা AI বা বাহ্যিক সার্ভিসে পাঠায় না।" },
      },
      {
        title: { en: "Copy and review each result", bn: "প্রতিটি ফলাফল কপি ও পর্যালোচনা করুন" },
        body: { en: "Review the character counts and wording, then use Copy caption under any option or Copy hashtags for the full tag list. If clipboard access fails, select and copy the text manually. No account or upload is required.", bn: "অক্ষরের সংখ্যা ও ভাষা পর্যালোচনা করুন, তারপর যেকোনো অপশনের নিচে ক্যাপশন কপি করুন বা সম্পূর্ণ ট্যাগতালিকার জন্য হ্যাশট্যাগ কপি করুন বেছে নিন। ক্লিপবোর্ড অ্যাক্সেস ব্যর্থ হলে লেখাটি নির্বাচন করে নিজে কপি করুন। অ্যাকাউন্ট বা আপলোডের প্রয়োজন নেই।" },
      },
    ],
  },
  {
    id: "local-jokes-quotes",
    href: "/tools/jokes-quotes",
    title: { en: "Browse original bilingual jokes and quotes", bn: "মৌলিক দ্বিভাষিক জোকস ও উক্তি দেখুন" },
    description: { en: "A two-minute guide to six original jokes, six original quotes, wraparound navigation, language switching and copy controls.", bn: "ছয়টি মৌলিক জোকস, ছয়টি মৌলিক উক্তি, র‍্যাপঅ্যারাউন্ড নেভিগেশন, ভাষা বদল ও কপি কন্ট্রোলের দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Choose jokes or quotes", bn: "জোকস বা উক্তি বেছে নিন" },
        body: { en: "Choose Start creating below, then select Jokes or Quotes. Each category contains six original bilingual entries and starts at item 1 / 6; switching category resets the counter and clears copy status.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করে জোকস বা উক্তি বাছুন। প্রতিটি বিভাগে মৌলিক দ্বিভাষিক ছয়টি এন্ট্রি রয়েছে এবং কাউন্টার 1 / 6 থেকে শুরু হয়; বিভাগ বদলালে কাউন্টার রিসেট হয় এবং কপির অবস্থা মুছে যায়।" },
      },
      {
        title: { en: "Show another and switch languages", bn: "আরেকটি দেখুন এবং ভাষা বদলান" },
        body: { en: "Choose Show another to move through the six entries; after item 6 / 6, the next click returns to item 1 / 6. Switch between Bangla and English to read the current entry in the selected language without changing its index.", bn: "ছয়টি এন্ট্রি দেখতে আরেকটি দেখুন বেছে নিন; 6 / 6-এর পরে পরবর্তী ক্লিকে আবার 1 / 6-এ ফিরে আসবে। বর্তমান এন্ট্রির ইনডেক্স না বদলে সেটি বাংলা বা ইংরেজিতে পড়তে ভাষা বদলান।" },
      },
      {
        title: { en: "Copy the current text", bn: "বর্তমান লেখাটি কপি করুন" },
        body: { en: "Choose Copy text to copy only the current entry in the selected language; quotes are copied without the display’s decorative quotation marks. A success status confirms copying, while clipboard failure shows an error. No account or upload is required, and no external content feed is used.", bn: "নির্বাচিত ভাষার বর্তমান এন্ট্রি কপি করতে লেখা কপি করুন বেছে নিন; উক্তির ক্ষেত্রে প্রদর্শনের আলংকারিক উদ্ধৃতিচিহ্ন কপি হয় না। কপি সফল হলে স্ট্যাটাস দেখা যায়, আর ক্লিপবোর্ড ব্যর্থ হলে ত্রুটি দেখায়। অ্যাকাউন্ট বা আপলোডের প্রয়োজন নেই এবং কোনো বাহ্যিক কন্টেন্ট ফিড ব্যবহৃত হয় না।" },
      },
    ],
  },
  {
    id: "local-text-to-speech",
    href: "/tools/text-to-speech",
    title: { en: "Read Bangla or English text aloud", bn: "বাংলা বা ইংরেজি লেখা শুনে নিন" },
    description: { en: "A two-minute guide to browser-installed voices, 1–500 character text, 0.5–2× speech rate, and playback limits.", bn: "ব্রাউজারে ইনস্টল করা কণ্ঠ, ১–৫০০ অক্ষরের লেখা, ০.৫–২× স্পিচের গতি ও প্লেব্যাকের সীমাবদ্ধতার দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Enter text and choose a language", bn: "লেখা দিন এবং ভাষা বাছুন" },
        body: { en: "Choose Start creating below. Enter 1–500 characters, then select Bangla (Bangladesh) or English (United States). Leading/trailing whitespace and repeated spaces or tabs are normalized when you speak; changing the speech language stops active playback and resets the selected voice.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। ১–৫০০ অক্ষরের মধ্যে লেখা দিন, তারপর বাংলা (বাংলাদেশ) বা ইংরেজি (মার্কিন যুক্তরাষ্ট্র) বাছুন। শোনানোর সময় শুরু ও শেষের ফাঁকা স্থান এবং বারবার আসা স্পেস বা ট্যাব স্বাভাবিক হয়; স্পিচের ভাষা বদলালে চলমান প্লেব্যাক থামে এবং নির্বাচিত কণ্ঠ রিসেট হয়।" },
      },
      {
        title: { en: "Choose a voice and speech rate", bn: "কণ্ঠ ও স্পিচের গতি বাছুন" },
        body: { en: "Pick a matching installed voice or keep System default voice, then set the rate from 0.5× to 2× in 0.1× steps. Voice choices are filtered by language and depend on the device and browser; Bangla pronunciation can vary.", bn: "মিলে এমন ইনস্টল করা কণ্ঠ বাছুন অথবা সিস্টেমের ডিফল্ট কণ্ঠ রাখুন, তারপর ০.১× ধাপে ০.৫× থেকে ২× পর্যন্ত গতি দিন। কণ্ঠের তালিকা ভাষা অনুযায়ী ফিল্টার হয় এবং ডিভাইস ও ব্রাউজারের উপর নির্ভর করে; বাংলা উচ্চারণ ভিন্ন হতে পারে।" },
      },
      {
        title: { en: "Speak, stop, and review support limits", bn: "শোনান, থামান এবং সমর্থনের সীমাবদ্ধতা দেখুন" },
        body: { en: "Choose Speak to synthesize locally, or Stop during playback. Unsupported browsers show an error, and no audio file is exported. No text or audio is uploaded; no account is required.", bn: "স্থানীয়ভাবে অডিও তৈরি করতে শোনান বেছে নিন অথবা প্লেব্যাকের সময় থামান চাপুন। असमर्थিত ব্রাউজারে ত্রুটি দেখা যায় এবং কোনো অডিও ফাইল এক্সপোর্ট হয় না। কোনো লেখা বা অডিও আপলোড হয় না; অ্যাকাউন্টের প্রয়োজন নেই।" },
      },
    ],
  },
  {
    id: "local-event-reminders",
    href: "/tools/event-reminders",
    title: { en: "Save private event reminders", bn: "ব্যক্তিগত ইভেন্টের রিমাইন্ডার সংরক্ষণ করুন" },
    description: { en: "A two-minute guide to 50 browser-local reminders, a sorted list with upcoming/due counts, and optional notifications while the page is open.", bn: "৫০টি ব্রাউজার-স্থানীয় রিমাইন্ডার, আসন্ন/সময় হয়েছে সংখ্যাসহ সাজানো তালিকা এবং পেজ খোলা থাকাকালীন ঐচ্ছিক নোটিফিকেশনের দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Add a future event", bn: "ভবিষ্যতের ইভেন্ট যোগ করুন" },
        body: { en: "Choose Start creating below. Enter a 1–80 character title with at least one letter or number, select a valid future date and time, then choose Add reminder. Past or incomplete date/time values show an error.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। অন্তত একটি অক্ষর বা সংখ্যাসহ ১–৮০ অক্ষরের শিরোনাম দিন, সঠিক ভবিষ্যতের তারিখ ও সময় বাছুন, তারপর রিমাইন্ডার যোগ করুন বেছে নিন। অতীতের বা অসম্পূর্ণ তারিখ ও সময়ে ত্রুটি দেখা যায়।" },
      },
      {
        title: { en: "Review, reload, or delete reminders", bn: "রিমাইন্ডার পর্যালোচনা, রিলোড বা মুছুন" },
        body: { en: "Reminders are sorted by date and time, with separate Upcoming and Due counts; an event becomes due at its selected time. They persist in this browser across reloads, up to 50, and Delete removes one. Clearing browser data deletes them.", bn: "রিমাইন্ডারগুলো তারিখ ও সময় অনুযায়ী সাজানো থাকে এবং আলাদা আসন্ন ও সময় হয়েছে সংখ্যা দেখা যায়; নির্বাচিত সময়ে ইভেন্টটির সময় হয়েছে বলে ধরা হয়। সেগুলো এই ব্রাউজারে রিলোডের পরও সর্বোচ্চ ৫০টি পর্যন্ত থাকে এবং মুছুন বেছে একটি বাদ দেওয়া যায়। ব্রাউজার ডেটা মুছলে রিমাইন্ডারগুলো মুছে যায়।" },
      },
      {
        title: { en: "Opt in to page-open notifications", bn: "পেজ খোলা থাকাকালীন নোটিফিকেশনের অনুমতি দিন" },
        body: { en: "Choose Enable notifications to explicitly request browser permission. Notifications fire only while this page is open; no background push or external service is used. Denied or unsupported browsers show their status, and no account is required.", bn: "ব্রাউজারের কাছে স্পষ্টভাবে অনুমতি চাইতে নোটিফিকেশন চালু করুন বেছে নিন। নোটিফিকেশন শুধু এই পেজ খোলা থাকাকালীন কাজ করে; কোনো ব্যাকগ্রাউন্ড পুশ বা বাহ্যিক সার্ভিস ব্যবহৃত হয় না। অনুমতি প্রত্যাখ্যাত বা অসমর্থিত ব্রাউজারে তাদের অবস্থা দেখা যায় এবং অ্যাকাউন্টের প্রয়োজন নেই।" },
      },
    ],
  },
  {
    id: "currency-converter",
    href: "/tools/currency-converter",
    title: { en: "Convert 13 currencies with daily rates", bn: "দৈনিক রেট দিয়ে ১৩টি মুদ্রা রূপান্তর করুন" },
    description: { en: "A two-minute guide to validated amounts, 13 currencies, swapping, cached ExchangeRate-API rates, and financial-use limits.", bn: "বৈধ পরিমাণ, ১৩টি মুদ্রা, অদলবদল, ক্যাশ করা ExchangeRate-API রেট ও আর্থিক ব্যবহারের সীমাবদ্ধতার দুই মিনিটের গাইড।" },
    minutes: 2,
    steps: [
      {
        title: { en: "Enter an amount and choose currencies", bn: "পরিমাণ দিন এবং মুদ্রা বাছুন" },
        body: { en: "Choose Start creating below. Enter an amount above 0 and no more than 1 billion, then choose the From currency and To currency from 13 supported options; the default is USD to BDT. Editing the amount or either currency clears the previous result, and Swap currencies reverses the pair and clears it too.", bn: "নিচের ‘তৈরি শুরু করুন’ বাটনে ক্লিক করুন। ০-এর বেশি এবং সর্বোচ্চ ১০০ কোটি পরিমাণ দিন, তারপর ১৩টি সমর্থিত অপশন থেকে ‘থেকে’ ও ‘তে’ মুদ্রা বাছুন; ডিফল্ট হিসেবে USD থেকে BDT থাকে। পরিমাণ বা কোনো মুদ্রা বদলালে আগের ফলাফল মুছে যায় এবং মুদ্রা অদলবদল করুন জোড়া উল্টে ফলাফুলও মুছে দেয়।" },
      },
      {
        title: { en: "Convert and review the result", bn: "রূপান্তর করুন এবং ফলাফল পর্যালোচনা করুন" },
        body: { en: "Choose Convert currency. For different currencies, the server uses ExchangeRate-API and caches provider responses for 24 hours; identical currencies use a rate of 1 without a provider request. The result shows the converted amount, unit rate, and provider update time when available, with up to six decimal places.", bn: "টাকা রূপান্তর করুন বেছে নিন। ভিন্ন মুদ্রার ক্ষেত্রে সার্ভার ExchangeRate-API ব্যবহার করে এবং প্রোভাইডারের সাড়া ২৪ ঘণ্টা ক্যাশ করে; একই মুদ্রার ক্ষেত্রে প্রোভাইডারকে অনুরোধ না করেই রেট ১ ব্যবহৃত হয়। ফলাফলে রূপান্তরিত পরিমাণ, একক রেট এবং উপলব্ধ থাকলে প্রোভাইডারের আপডেটের সময় দেখা যায়, সর্বোচ্চ ছয় দশমিক স্থান পর্যন্ত।" },
      },
      {
        title: { en: "Review availability, attribution, and rate limits", bn: "প্রাপ্যতা, অ্যাট্রিবিউশন ও রেটের সীমাবদ্ধতা দেখুন" },
        body: { en: "Conversion between different currencies requires available network rates; if the provider fails, try again shortly. Rates By Exchange Rate API links to the provider. Rates are for information only: verify the current rate before making a real financial transaction. No account is required.", bn: "ভিন্ন মুদ্রার রূপান্তরের জন্য নেটওয়ার্কে রেট উপলব্ধ থাকতে হয়; প্রোভাইডার ব্যর্থ হলে কিছুক্ষণ পরে আবার চেষ্টা করুন। Rates By Exchange Rate API লিংকটি প্রোভাইডারের কাছে নিয়ে যায়। রেট শুধু তথ্যের জন্য: বাস্তব আর্থিক লেনদেনের আগে বর্তমান রেট নিজে যাচাই করুন। অ্যাকাউন্টের প্রয়োজন নেই।" },
      },
    ],
  },
] as const satisfies readonly Tutorial[];
