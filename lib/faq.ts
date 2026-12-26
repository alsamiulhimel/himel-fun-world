import type { Language } from "@/lib/i18n/dictionaries";

type LocalizedText = Record<Language, string>;
export type FaqEntry = { id: string; question: LocalizedText; answer: LocalizedText };

export const faqEntries = [
  {
    id: "account-required",
    question: { en: "Do I need an account to use the tools?", bn: "টুলগুলো ব্যবহার করতে কি অ্যাকাউন্ট লাগবে?" },
    answer: { en: "No. Public tools and PNG/JPG downloads work without an account. Saving projects, favorites and developer-key management require login.", bn: "না। পাবলিক টুল ও PNG/JPG ডাউনলোড অ্যাকাউন্ট ছাড়াই কাজ করে। প্রজেক্ট সেভ, ফেভারিট ও ডেভেলপার-কি ব্যবস্থাপনার জন্য লগইন লাগবে।" },
  },
  {
    id: "local-processing",
    question: { en: "When is design or image data sent to the server?", bn: "কখন ডিজাইন বা ছবির ডেটা সার্ভারে যায়?" },
    answer: { en: "Many tools render or convert files locally in your browser. Data is sent when you explicitly save a project or, while signed in, upload an image in the editor. Choosing a file for local conversion does not itself upload it.", bn: "অনেক টুল আপনার ব্রাউজারেই ফাইল রেন্ডার বা রূপান্তর করে। আপনি স্পষ্টভাবে প্রজেক্ট সেভ করলে অথবা সাইন-ইন অবস্থায় এডিটরে ছবি আপলোড করলে ডেটা সার্ভারে যায়। স্থানীয় রূপান্তরের জন্য ফাইল বাছাই করলেই তা আপলোড হয় না।" },
  },
  {
    id: "export-formats",
    question: { en: "Which export formats are available?", bn: "কোন কোন এক্সপোর্ট ফরম্যাট রয়েছে?" },
    answer: { en: "Poster tools offer PNG and JPG. All 22 template editors support native 1080×1080 Print / Save PDF. Meme-maker, certificate, CV, invoice, infographic, book-cover, YouTube-thumbnail, invitation-card, T-shirt design, Eid-card and Ramadan-card tools also support Print / Save PDF. The QR maker supports one A4 portrait Print / Save PDF page with only the QR image; large images scale to fit. The slide maker supports Print / Save PDF for the selected slide or the whole deck, with one custom-size 1920×1080 page per slide in deck order. Slide decks export as JSON, and brand kits export as CSS or JSON.", bn: "পোস্টার টুলে PNG ও JPG রয়েছে। ২২টি টেমপ্লেট এডিটরেই নেটিভ 1080×1080 Print / Save PDF রয়েছে। মিম মেকার, সার্টিফিকেট, সিভি, ইনভয়েস, ইনফোগ্রাফিক, বইয়ের প্রচ্ছদ, ইউটিউব থাম্বনেইল, আমন্ত্রণপত্র, টি-শার্ট ডিজাইন, ঈদের কার্ড ও রমজানের কার্ড টুলে Print / Save PDF-ও রয়েছে। QR মেকারে শুধু QR ছবিসহ এক পৃষ্ঠার A4 পোর্ট্রেট Print / Save PDF রয়েছে; বড় ছবি পৃষ্ঠার সঙ্গে মানানসই হয়। স্লাইড মেকারে নির্বাচিত স্লাইড বা পুরো ডেকের জন্য Print / Save PDF রয়েছে; পুরো ডেকে ডেকের ক্রমে প্রতি স্লাইডের জন্য একটি কাস্টম 1920×1080 পৃষ্ঠার PDF তৈরি হয়। স্লাইড ডেক JSON এবং ব্র্যান্ড কিট CSS বা JSON হিসেবে এক্সপোর্ট হয়।" },
  },
  {
    id: "offline-use",
    question: { en: "Does the site work offline?", bn: "সাইটটি কি অফলাইনে কাজ করে?" },
    answer: { en: "The service worker uses network-first caching for visited public pages and cache-first caching for versioned Next.js static assets. Other static assets remain network-first with a cached fallback, and an offline page is available. After an online revisit, the percentage calculator can reopen and calculate offline. Offline editing and background sync are not complete yet.", bn: "সার্ভিস ওয়ার্কার সম্প্রতি দেখা পাবলিক পৃষ্ঠার জন্য নেটওয়ার্ক-ফার্স্ট এবং ভার্সনযুক্ত Next.js স্ট্যাটিক অ্যাসেটের জন্য ক্যাশ-ফার্স্ট ক্যাশিং ব্যবহার করে। অন্যান্য স্ট্যাটিক অ্যাসেট নেটওয়ার্ক-ফার্স্ট ও ক্যাশ্ড ফলব্যাক ব্যবহার করে এবং অফলাইন পৃষ্ঠা উপলব্ধ। অনলাইনে একবার আবার দেখার পর শতাংশ ক্যালকুলেটর অফলাইনে খুলে হিসাব করা যায়। অফলাইন এডিটিং ও ব্যাকগ্রাউন্ড সিঙ্ক এখনো সম্পূর্ণ নয়।" },
  },
  {
    id: "browser-storage",
    question: { en: "Where are my brand kit, slide and meme snapshots, reminders and preferences stored?", bn: "আমার ব্র্যান্ড কিট, স্লাইড ও মিম স্ন্যাপশট, রিমাইন্ডার এবং পছন্দগুলো কোথায় সংরক্ষিত থাকে?" },
    answer: { en: "Brand kits, up to five manual slide-deck snapshots and five manual meme snapshots, reminders, the Zikr counter, achievements, language and theme use this browser's localStorage. Clearing site data removes them, and they do not sync across devices. Download deck JSON for a separate slide backup.", bn: "ব্র্যান্ড কিট, সর্বোচ্চ পাঁচটি ম্যানুয়াল স্লাইড-ডেক স্ন্যাপশট ও পাঁচটি ম্যানুয়াল মিম স্ন্যাপশট, রিমাইন্ডার, জিকির কাউন্টার, অ্যাচিভমেন্ট, ভাষা ও থিম এই ব্রাউজারের localStorage-এ থাকে। সাইট ডেটা মুছলে এগুলোও মুছে যায় এবং ডিভাইসগুলোর মধ্যে সিঙ্ক হয় না। আলাদা স্লাইড ব্যাকআপের জন্য ডেক JSON ডাউনলোড করুন।" },
  },
  {
    id: "infographic-csv",
    question: { en: "How does infographic CSV import work?", bn: "ইনফোগ্রাফিকের CSV ইমপোর্ট কীভাবে কাজ করে?" },
    answer: { en: "Paste exactly three label,value rows with labels up to 12 characters and values from 0 to 100, then choose Load CSV into form. Eight chart types are available: vertical bar, horizontal bar, line, lollipop, dot plot, step, combo and funnel. No file is uploaded; choose Create design after loading or editing data to update the preview.", bn: "ঠিক তিনটি label,value সারি পেস্ট করুন—লেবেল সর্বোচ্চ ১২ অক্ষরের এবং মান ০–১০০-এর মধ্যে হতে হবে—তারপর CSV ফর্মে বসান বেছে নিন। উল্লম্ব বার, অনুভূমিক বার, লাইন, ললিপপ, ডট প্লট, স্টেপ, কম্বো ও ফানেল—আট ধরনের চার্ট রয়েছে। কোনো ফাইল আপলোড হয় না; ডেটা বসানো বা বদলানোর পর প্রিভিউ আপডেট করতে ডিজাইন তৈরি করুন চাপুন।" },
  },
  {
    id: "local-game-scores",
    question: { en: "Are quiz and tic-tac-toe scores saved to my account?", bn: "কুইজ ও টিক-ট্যাক-টো স্কোর কি আমার অ্যাকাউন্টে সংরক্ষিত হয়?" },
    answer: { en: "No. Quiz progress and tic-tac-toe round scores last only for the current page visit and reset on reload. Achievement counters are stored separately in this browser's localStorage; they do not sync to an account or a shared leaderboard.", bn: "না। কুইজের অগ্রগতি ও টিক-ট্যাক-টো রাউন্ডের স্কোর শুধু বর্তমান পেজ ভিজিটে থাকে এবং রিলোড করলে রিসেট হয়। অ্যাচিভমেন্ট কাউন্টার আলাদাভাবে এই ব্রাউজারের localStorage-এ সংরক্ষিত হয়; এগুলো অ্যাকাউন্ট বা শেয়ার্ড লিডারবোর্ডে সিঙ্ক হয় না।" },
  },
  {
    id: "image-compression",
    question: { en: "How does the image compressor handle my file?", bn: "ইমেজ কমপ্রেসর আমার ফাইলটি কীভাবে প্রক্রিয়া করে?" },
    answer: { en: "PNG, JPEG and WebP files up to 10 MB are converted locally in your browser; choosing a file does not upload it. Output can be PNG, JPEG or WebP, with a 16–4096 pixel maximum dimension that never enlarges the image. Quality from 10–100% applies to JPEG/WebP, PNG ignores quality, and JPEG uses a white background for transparency. A smaller output size is not guaranteed.", bn: "PNG, JPEG ও WebP ফাইল—সর্বোচ্চ ১০ MB—আপনার ব্রাউজারেই স্থানীয়ভাবে রূপান্তরিত হয়; ফাইল বাছাই করলেই তা আপলোড হয় না। আউটপুট PNG, JPEG বা WebP হতে পারে এবং সর্বোচ্চ ডাইমেনশন ১৬–৪০৯৬ পিক্সেল; ছবিটি বড় করা হয় না। ১০–১০০% কোয়ালিটি JPEG/WebP-তে প্রযোজ্য, PNG-তে নয়, এবং স্বচ্ছতার জন্য JPEG-এ সাদা ব্যাকগ্রাউন্ড ব্যবহৃত হয়। আউটপুটের আকার ছোট হবে তার নিশ্চয়তা নেই।" },
  },
  {
    id: "currency-rates",
    question: { en: "How does the currency converter use external rates?", bn: "মুদ্রা কনভার্টার কীভাবে বাহ্যিক রেট ব্যবহার করে?" },
    answer: { en: "For different currencies, your amount and currency codes go to this site's conversion API; the server then requests ExchangeRate-API using the source currency and caches provider responses for 24 hours. Identical currencies use a rate of 1 without a provider request. Only the requested conversion is returned, not the provider's raw rates map. Rates are for information only; verify the current rate before a real financial transaction.", bn: "ভিন্ন মুদ্রার ক্ষেত্রে আপনার পরিমাণ ও মুদ্রার কোড এই সাইটের কনভার্সন API-তে যায়; সার্ভার তখন উৎস মুদ্রা ব্যবহার করে ExchangeRate-API-কে অনুরোধ করে এবং প্রোভাইডারের সাড়া ২৪ ঘণ্টা ক্যাশ করে। একই মুদ্রার ক্ষেত্রে প্রোভাইডারকে অনুরোধ না করেই রেট ১ ব্যবহৃত হয়। প্রোভাইডারের কাঁচা রেটের তালিকা নয়, শুধু অনুরোধ করা রূপান্তরটি ফেরত দেওয়া হয়। রেট শুধু তথ্যের জন্য; বাস্তব আর্থিক লেনদেনের আগে বর্তমান রেট যাচাই করুন।" },
  },
  {
    id: "text-to-speech",
    question: { en: "Does text to speech upload text or export an audio file?", bn: "টেক্সট টু স্পিচ কি লেখা আপলোড করে বা অডিও ফাইল এক্সপোর্ট করে?" },
    answer: { en: "No. Audio is synthesized locally by your device and browser using installed voices; no text or audio is uploaded, and no audio file is exported. Voice availability and Bangla pronunciation vary by device, and unsupported browsers show an error.", bn: "না। আপনার ডিভাইস ও ব্রাউজার ইনস্টল করা কণ্ঠ ব্যবহার করে স্থানীয়ভাবে অডিও তৈরি করে; কোনো লেখা বা অডিও আপলোড হয় না এবং অডিও ফাইল এক্সপোর্ট হয় না। কণ্ঠের প্রাপ্যতা ও বাংলা উচ্চারণ ডিভাইসভেদে ভিন্ন হতে পারে এবং অসমর্থিত ব্রাউজারে ত্রুটি দেখা যায়।" },
  },
  {
    id: "reminder-notifications",
    question: { en: "Do event reminders work as background push notifications?", bn: "ইভেন্ট রিমাইন্ডার কি ব্যাকগ্রাউন্ড পুশ নোটিফিকেশন হিসেবে কাজ করে?" },
    answer: { en: "No. Notifications require your explicit browser permission and work only while the event-reminders page is open; no background push or external service is used. Reminders stay in this browser, up to 50, and clearing site data deletes them.", bn: "না। নোটিফিকেশনের জন্য আপনার স্পষ্ট ব্রাউজার অনুমতি লাগে এবং শুধু ইভেন্ট-রিমাইন্ডার পেজ খোলা থাকাকালীন কাজ করে; কোনো ব্যাকগ্রাউন্ড পুশ বা বাহ্যিক সার্ভিস ব্যবহৃত হয় না। রিমাইন্ডার সর্বোচ্চ ৫০টি পর্যন্ত এই ব্রাউজারে থাকে এবং সাইট ডেটা মুছলে সেগুলো মুছে যায়।" },
  },
  {
    id: "animated-exports",
    question: { en: "Which animated exports are available?", bn: "কোন কোন অ্যানিমেটেড এক্সপোর্ট রয়েছে?" },
    answer: { en: "The meme maker exports a local 1.6-second silent 1080×1080 WebM, the YouTube thumbnail maker exports a local 1.6-second silent 1280×720 WebM, the invitation card maker exports a local 1.6-second silent 1080×1350 WebM, the book cover maker exports a local 1.6-second silent 1600×2560 WebM, the T-shirt designer exports a local 1.6-second silent 1200×1600 WebM, the Eid card maker exports a local 1.6-second silent 1080×1350 WebM, the Ramadan card maker exports a local 1.6-second silent 1080×1350 WebM, the infographic maker exports a local 1.6-second silent 1080×1920 WebM, the certificate maker exports a local 1.6-second silent 1754×1240 WebM, the profile and cover maker exports local 1.6-second silent 1080×1080, 1200×630, 1640×624 and 2560×1440 WebMs, and the CV maker exports a local 1.6-second silent 1240×1754 WebM, all with a looping emoji bounce; WebM export requires MediaRecorder support. The slide maker exports the selected slide only as a local 1.6-second silent 1920×1080 WebM with the same bounce; whole-deck video export is not included. All 12 stickers export local looping four-frame 256×256 transparent GIFs, alongside 512×512 transparent PNGs. There is no timeline editor; all eleven tools also offer PNG/JPG for still images.", bn: "মিম মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1080×1080 WebM, ইউটিউব থাম্বনেইল মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1280×720 WebM, আমন্ত্রণপত্র মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1080×1350 WebM, বইয়ের প্রচ্ছদ মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1600×2560 WebM, টি-শার্ট ডিজাইনার স্থানীয় ১.৬ সেকেন্ডের নীরব 1200×1600 WebM, ঈদের কার্ড মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1080×1350 WebM, রমজানের কার্ড মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1080×1350 WebM, ইনফোগ্রাফিক মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1080×1920 WebM, সার্টিফিকেট মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1754×1240 WebM, প্রোফাইল ও কভার মেকার 1080×1080, 1200×630, 1640×624 ও 2560×1440 মাপে স্থানীয় ১.৬ সেকেন্ডের নীরব WebM এবং সিভি মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1240×1754 WebM এক্সপোর্ট করে, এগারোটিতেই লুপিং ইমোজি বাউন্স রয়েছে; WebM এক্সপোর্টের জন্য MediaRecorder সমর্থন লাগবে। স্লাইড মেকার শুধু নির্বাচিত স্লাইডটি স্থানীয় ১.৬ সেকেন্ডের নীরব 1920×1080 WebM হিসেবে একই বাউন্সসহ এক্সপোর্ট করে; পুরো ডেকের ভিডিও এক্সপোর্ট নেই। ১২টি স্টিকারই স্থানীয় লুপিং চার ফ্রেমের 256×256 স্বচ্ছ GIF এবং সাথে 512×512 স্বচ্ছ PNG এক্সপোর্ট করে। কোনো টাইমলাইন এডিটর নেই; স্থির ছবির জন্য এগারোটি টুলেই PNG/JPG রয়েছে।" },
  },
  {
    id: "password-privacy",
    question: { en: "Are generated passwords saved or sent to a server?", bn: "তৈরি করা পাসওয়ার্ড কি সেভ বা সার্ভারে পাঠানো হয়?" },
    answer: { en: "No. Passwords are generated locally with crypto.getRandomValues using 8–64 characters and your selected character sets. Nothing is persisted or sent to a server; clipboard access is used only when you choose Copy, and no account is required.", bn: "না। crypto.getRandomValues দিয়ে ৮–৬৪ অক্ষরের এবং আপনার নির্বাচিত অক্ষর সেট ব্যবহার করে পাসওয়ার্ড স্থানীয়ভাবে তৈরি হয়। কিছু স্থায়ীভাবে সেভ বা সার্ভারে পাঠানো হয় না; কপি করুন বাছলেই কেবল ক্লিপবোর্ড অ্যাক্সেস ব্যবহৃত হয় এবং অ্যাকাউন্টের প্রয়োজন নেই।" },
  },
  {
    id: "qr-privacy",
    question: { en: "Does the QR maker upload my text?", bn: "QR মেকার কি আমার লেখা আপলোড করে?" },
    answer: { en: "No. QR codes are generated locally in your browser with the qrcode library; your text is not uploaded. Size, margin, error-correction and PNG download options also run locally, and no account is required.", bn: "না। আপনার ব্রাউজারে qrcode লাইব্রেরি দিয়ে QR কোড স্থানীয়ভাবে তৈরি হয়; আপনার লেখা আপলোড হয় না। আকার, মার্জিন, এরর কারেকশন ও PNG ডাউনলোডের অপশনও স্থানীয়ভাবে কাজ করে এবং অ্যাকাউন্টের প্রয়োজন নেই।" },
  },
  {
    id: "caption-privacy",
    question: { en: "Does the caption generator use AI or upload my topic?", bn: "ক্যাপশন জেনারেটর কি AI ব্যবহার করে বা আমার বিষয় আপলোড করে?" },
    answer: { en: "No. It fills three original local templates for the selected tone and Bangla/English output, then builds hashtags on your device. No topic is sent to an AI or external service, and no account is required.", bn: "না। নির্বাচিত ধরন ও বাংলা/ইংরেজি আউটপুটের জন্য এটি আপনার ডিভাইসে তিনটি মৌলিক স্থানীয় টেমপ্লেট পূরণ করে এবং হ্যাশট্যাগ তৈরি করে। কোনো বিষয় AI বা বাহ্যিক সার্ভিসে পাঠানো হয় না এবং অ্যাকাউন্টের প্রয়োজন নেই।" },
  },
  {
    id: "font-privacy",
    question: { en: "Does font pairing download font files or upload sample text?", bn: "ফন্ট পেয়ারিং কি ফন্ট ফাইল ডাউনলোড করে বা নমুনা লেখা আপলোড করে?" },
    answer: { en: "No. The tool’s four pairings use system font stacks for headings, body text and Bangla; it does not bundle or download font files, and sample text stays in your browser. Availability varies by device, and CSS copying uses your clipboard.", bn: "না। টুলটির চারটি পেয়ারিং শিরোনাম, বডি ও বাংলার জন্য সিস্টেম ফন্ট স্ট্যাক ব্যবহার করে; এটি কোনো ফন্ট ফাইল বান্ডল বা ডাউনলোড করে না এবং নমুনা লেখা আপনার ব্রাউজারেই থাকে। প্রাপ্যতা ডিভাইসভেদে ভিন্ন হয় এবং CSS কপি করতে ক্লিপবোর্ড ব্যবহৃত হয়।" },
  },
  {
    id: "jokes-quotes-source",
    question: { en: "Are jokes and quotes fetched from an external service?", bn: "জোকস ও উক্তিগুলো কি কোনো বাহ্যিক সার্ভিস থেকে আনা হয়?" },
    answer: { en: "No. The tool includes six original jokes and six original quotes with Bangla and English text. Navigation, language switching and copying work locally; no external content feed is used, and no account is required.", bn: "না। টুলটিতে বাংলা ও ইংরেজি লেখাসহ ছয়টি মৌলিক জোকস ও ছয়টি মৌলিক উক্তি রয়েছে। নেভিগেশন, ভাষা বদল ও কপি স্থানীয়ভাবে কাজ করে; কোনো বাহ্যিক কন্টেন্ট ফিড ব্যবহৃত হয় না এবং অ্যাকাউন্টের প্রয়োজন নেই।" },
  },
  {
    id: "quiz-source",
    question: { en: "Are quiz questions fetched from an external service?", bn: "কুইজের প্রশ্নগুলো কি কোনো বাহ্যিক সার্ভিস থেকে আনা হয়?" },
    answer: { en: "No. Five original bilingual general-knowledge questions are included in the app. Answering, feedback, scoring and restart work locally; no external question feed is used, and no account is required.", bn: "না। অ্যাপে পাঁচটি মৌলিক দ্বিভাষিক সাধারণ জ্ঞানের প্রশ্ন অন্তর্ভুক্ত রয়েছে। উত্তর দেওয়া, ফিডব্যাক, স্কোরিং ও আবার খেলা স্থানীয়ভাবে কাজ করে; কোনো বাহ্যিক প্রশ্ন ফিড ব্যবহৃত হয় না এবং অ্যাকাউন্টের প্রয়োজন নেই।" },
  },
] as const satisfies readonly FaqEntry[];
