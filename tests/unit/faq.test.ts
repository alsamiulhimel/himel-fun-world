import { describe, expect, it } from "vitest";
import { faqEntries } from "@/lib/faq";

describe("frequently asked questions", () => {
  it("contains eighteen complete bilingual entries for the current product scope", () => {
    expect(faqEntries.map((entry) => entry.id)).toEqual(["account-required", "local-processing", "export-formats", "offline-use", "browser-storage", "infographic-csv", "local-game-scores", "image-compression", "currency-rates", "text-to-speech", "reminder-notifications", "animated-exports", "password-privacy", "qr-privacy", "caption-privacy", "font-privacy", "jokes-quotes-source", "quiz-source"]);
    for (const entry of faqEntries) {
      expect(entry.question.en.trim()).toBeTruthy();
      expect(entry.question.bn.trim()).toBeTruthy();
      expect(entry.answer.en.trim()).toBeTruthy();
      expect(entry.answer.bn.trim()).toBeTruthy();
    }
  });

  it("uses unique IDs and no external content URLs", () => {
    expect(new Set(faqEntries.map((entry) => entry.id)).size).toBe(faqEntries.length);
    expect(JSON.stringify(faqEntries)).not.toMatch(/https?:\/\//);
  });

  it("describes current print and export formats", () => {
    const entry = faqEntries.find((item) => item.id === "export-formats");
    expect(entry?.answer.en).toContain("Meme-maker, certificate, CV, invoice, infographic, book-cover, YouTube-thumbnail, invitation-card, T-shirt design, Eid-card and Ramadan-card tools");
    expect(entry?.answer.en).toContain("Print / Save PDF");
    expect(entry?.answer.en).toContain("selected slide or the whole deck");
    expect(entry?.answer.en).toContain("one custom-size 1920×1080 page per slide in deck order");
    expect(entry?.answer.bn).toContain("মিম মেকার, সার্টিফিকেট");
    expect(entry?.answer.bn).toContain("ঈদের কার্ড ও রমজানের কার্ড");
    expect(entry?.answer.bn).toContain("নির্বাচিত স্লাইড বা পুরো ডেক");
    expect(entry?.answer.bn).toContain("ডেকের ক্রমে প্রতি স্লাইডের জন্য");
  });

  it("keeps server-processing and offline limitations explicit", () => {
    expect(faqEntries.find((entry) => entry.id === "local-processing")?.answer.en).toContain("explicitly save a project");
    expect(faqEntries.find((entry) => entry.id === "offline-use")?.answer.en).toContain("not complete yet");
    expect(faqEntries.find((entry) => entry.id === "offline-use")?.answer.en).toContain("cache-first caching for versioned Next.js static assets");
    expect(faqEntries.find((entry) => entry.id === "offline-use")?.answer.en).toContain("percentage calculator can reopen and calculate offline");
    expect(faqEntries.find((entry) => entry.id === "offline-use")?.answer.bn).toContain("ক্যাশ-ফার্স্ট");
    expect(faqEntries.find((entry) => entry.id === "offline-use")?.answer.bn).toContain("শতাংশ ক্যালকুলেটর অফলাইনে খুলে হিসাব");
  });

  it("describes strict paste-only infographic input and the current chart choices", () => {
    const entry = faqEntries.find((item) => item.id === "infographic-csv");
    expect(entry?.answer.en).toContain("exactly three label,value rows");
    expect(entry?.answer.en).toContain("labels up to 12 characters");
    expect(entry?.answer.en).toContain("values from 0 to 100");
    expect(entry?.answer.en).toContain("Eight chart types");
    expect(entry?.answer.en).toContain("combo and funnel");
    expect(entry?.answer.en).toContain("No file is uploaded");
    expect(entry?.answer.en).toContain("Create design");
    expect(entry?.answer.bn).toContain("আট ধরনের চার্ট");
    expect(entry?.answer.bn).toContain("কম্বো ও ফানেল");
    expect(entry?.answer.bn).toContain("কোনো ফাইল আপলোড হয় না");
  });

  it("describes local image conversion limits and format behavior", () => {
    const entry = faqEntries.find((item) => item.id === "image-compression");
    expect(entry?.answer.en).toContain("up to 10 MB");
    expect(entry?.answer.en).toContain("choosing a file does not upload it");
    expect(entry?.answer.en).toContain("16–4096 pixel maximum dimension");
    expect(entry?.answer.en).toContain("never enlarges the image");
    expect(entry?.answer.en).toContain("PNG ignores quality");
    expect(entry?.answer.en).toContain("JPEG uses a white background for transparency");
    expect(entry?.answer.en).toContain("A smaller output size is not guaranteed");
    expect(entry?.answer.bn).toContain("আপলোড হয় না");
    expect(entry?.answer.bn).toContain("ছবিটি বড় করা হয় না");
    expect(entry?.answer.bn).toContain("নিশ্চয়তা নেই");
  });

  it("distinguishes visit-local game scores from browser-local achievement counters", () => {
    const entry = faqEntries.find((item) => item.id === "local-game-scores");
    expect(entry?.answer.en).toContain("reset on reload");
    expect(entry?.answer.en).toContain("localStorage");
    expect(entry?.answer.en).toContain("do not sync to an account or a shared leaderboard");
    expect(entry?.answer.bn).toContain("রিলোড করলে রিসেট হয়");
    expect(entry?.answer.bn).toContain("localStorage");
    expect(entry?.answer.bn).toContain("শেয়ার্ড লিডারবোর্ডে সিঙ্ক হয় না");
  });

  it("explains currency API and provider data flow", () => {
    const entry = faqEntries.find((item) => item.id === "currency-rates");
    expect(entry?.answer.en).toContain("amount and currency codes go to this site's conversion API");
    expect(entry?.answer.en).toContain("using the source currency");
    expect(entry?.answer.en).toContain("caches provider responses for 24 hours");
    expect(entry?.answer.en).toContain("Identical currencies use a rate of 1 without a provider request");
    expect(entry?.answer.en).toContain("not the provider's raw rates map");
    expect(entry?.answer.en).toContain("for information only");
    expect(entry?.answer.en).toContain("verify the current rate before a real financial transaction");
    expect(entry?.answer.bn).toContain("২৪ ঘণ্টা");
    expect(entry?.answer.bn).toContain("কাঁচা রেটের তালিকা");
    expect(entry?.answer.bn).toContain("বর্তমান রেট যাচাই করুন");
  });

  it("explains local speech synthesis and export limits", () => {
    const entry = faqEntries.find((item) => item.id === "text-to-speech");
    expect(entry?.answer.en).toContain("synthesized locally by your device and browser");
    expect(entry?.answer.en).toContain("no text or audio is uploaded");
    expect(entry?.answer.en).toContain("no audio file is exported");
    expect(entry?.answer.en).toContain("Voice availability and Bangla pronunciation vary by device");
    expect(entry?.answer.en).toContain("unsupported browsers show an error");
    expect(entry?.answer.bn).toContain("স্থানীয়ভাবে অডিও তৈরি করে");
    expect(entry?.answer.bn).toContain("আপলোড হয় না");
    expect(entry?.answer.bn).toContain("অডিও ফাইল এক্সপোর্ট হয় না");
    expect(entry?.answer.bn).toContain("অসমর্থিত ব্রাউজারে ত্রুটি দেখা যায়");
  });

  it("distinguishes page-open reminders from background push", () => {
    const entry = faqEntries.find((item) => item.id === "reminder-notifications");
    expect(entry?.answer.en).toContain("require your explicit browser permission");
    expect(entry?.answer.en).toContain("only while the event-reminders page is open");
    expect(entry?.answer.en).toContain("no background push or external service is used");
    expect(entry?.answer.en).toContain("up to 50");
    expect(entry?.answer.en).toContain("clearing site data deletes them");
    expect(entry?.answer.bn).toContain("স্পষ্ট ব্রাউজার অনুমতি");
    expect(entry?.answer.bn).toContain("পেজ খোলা থাকাকালীন");
    expect(entry?.answer.bn).toContain("ব্যাকগ্রাউন্ড পুশ বা বাহ্যিক সার্ভিস ব্যবহৃত হয় না");
    expect(entry?.answer.bn).toContain("সর্বোচ্চ ৫০টি");
    expect(entry?.answer.bn).toContain("সাইট ডেটা মুছলে");
  });

  it("describes animated export formats and limits", () => {
    const entry = faqEntries.find((item) => item.id === "animated-exports");
    expect(entry?.answer.en).toContain("1.6-second silent 1080×1080 WebM");
    expect(entry?.answer.en).toContain("1.6-second silent 1280×720 WebM");
    expect(entry?.answer.en).toContain("1.6-second silent 1080×1350 WebM");
    expect(entry?.answer.en).toContain("1.6-second silent 1600×2560 WebM");
    expect(entry?.answer.en).toContain("1.6-second silent 1200×1600 WebM");
    expect(entry?.answer.en).toContain("the Eid card maker exports a local 1.6-second silent 1080×1350 WebM");
    expect(entry?.answer.en).toContain("the Ramadan card maker exports a local 1.6-second silent 1080×1350 WebM");
    expect(entry?.answer.en).toContain("the infographic maker exports a local 1.6-second silent 1080×1920 WebM");
    expect(entry?.answer.en).toContain("the certificate maker exports a local 1.6-second silent 1754×1240 WebM");
    expect(entry?.answer.en).toContain("the profile and cover maker exports local 1.6-second silent 1080×1080, 1200×630, 1640×624 and 2560×1440 WebMs");
    expect(entry?.answer.en).toContain("the CV maker exports a local 1.6-second silent 1240×1754 WebM");
    expect(entry?.answer.en).toContain("1.6-second silent 1920×1080 WebM");
    expect(entry?.answer.en).toContain("whole-deck video export is not included");
    expect(entry?.answer.en).toContain("WebM export requires MediaRecorder support");
    expect(entry?.answer.en).toContain("All 12 stickers");
    expect(entry?.answer.en).toContain("looping four-frame 256×256 transparent GIFs");
    expect(entry?.answer.en).toContain("512×512 transparent PNGs");
    expect(entry?.answer.en).toContain("There is no timeline editor");
    expect(entry?.answer.bn).toContain("১.৬ সেকেন্ডের নীরব 1080×1080 WebM");
    expect(entry?.answer.bn).toContain("১.৬ সেকেন্ডের নীরব 1280×720 WebM");
    expect(entry?.answer.bn).toContain("১.৬ সেকেন্ডের নীরব 1080×1350 WebM");
    expect(entry?.answer.bn).toContain("১.৬ সেকেন্ডের নীরব 1600×2560 WebM");
    expect(entry?.answer.bn).toContain("১.৬ সেকেন্ডের নীরব 1200×1600 WebM");
    expect(entry?.answer.bn).toContain("ঈদের কার্ড মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1080×1350 WebM");
    expect(entry?.answer.bn).toContain("রমজানের কার্ড মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1080×1350 WebM");
    expect(entry?.answer.bn).toContain("ইনফোগ্রাফিক মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1080×1920 WebM");
    expect(entry?.answer.bn).toContain("সার্টিফিকেট মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1754×1240 WebM");
    expect(entry?.answer.bn).toContain("প্রোফাইল ও কভার মেকার 1080×1080, 1200×630, 1640×624 ও 2560×1440 মাপে স্থানীয় ১.৬ সেকেন্ডের নীরব WebM");
    expect(entry?.answer.bn).toContain("সিভি মেকার স্থানীয় ১.৬ সেকেন্ডের নীরব 1240×1754 WebM");
    expect(entry?.answer.bn).toContain("১.৬ সেকেন্ডের নীরব 1920×1080 WebM");
    expect(entry?.answer.bn).toContain("পুরো ডেকের ভিডিও এক্সপোর্ট নেই");
    expect(entry?.answer.bn).toContain("MediaRecorder সমর্থন");
    expect(entry?.answer.bn).toContain("১২টি স্টিকারই");
    expect(entry?.answer.bn).toContain("চার ফ্রেমের 256×256 স্বচ্ছ GIF");
    expect(entry?.answer.bn).toContain("512×512 স্বচ্ছ PNG");
    expect(entry?.answer.bn).toContain("কোনো টাইমলাইন এডিটর নেই");
  });

  it("explains local password generation and clipboard privacy", () => {
    const entry = faqEntries.find((item) => item.id === "password-privacy");
    expect(entry?.answer.en).toContain("crypto.getRandomValues");
    expect(entry?.answer.en).toContain("8–64 characters");
    expect(entry?.answer.en).toContain("your selected character sets");
    expect(entry?.answer.en).toContain("Nothing is persisted or sent to a server");
    expect(entry?.answer.en).toContain("clipboard access is used only when you choose Copy");
    expect(entry?.answer.en).toContain("no account is required");
    expect(entry?.answer.bn).toContain("crypto.getRandomValues");
    expect(entry?.answer.bn).toContain("৮–৬৪ অক্ষর");
    expect(entry?.answer.bn).toContain("স্থায়ীভাবে সেভ বা সার্ভারে পাঠানো হয় না");
    expect(entry?.answer.bn).toContain("ক্লিপবোর্ড অ্যাক্সেস");
    expect(entry?.answer.bn).toContain("অ্যাকাউন্টের প্রয়োজন নেই");
  });

  it("explains local QR generation and text privacy", () => {
    const entry = faqEntries.find((item) => item.id === "qr-privacy");
    expect(entry?.answer.en).toContain("generated locally in your browser with the qrcode library");
    expect(entry?.answer.en).toContain("your text is not uploaded");
    expect(entry?.answer.en).toContain("Size, margin, error-correction and PNG download options also run locally");
    expect(entry?.answer.en).toContain("no account is required");
    expect(entry?.answer.bn).toContain("qrcode লাইব্রেরি দিয়ে QR কোড স্থানীয়ভাবে তৈরি হয়");
    expect(entry?.answer.bn).toContain("আপনার লেখা আপলোড হয় না");
    expect(entry?.answer.bn).toContain("আকার, মার্জিন, এরর কারেকশন ও PNG ডাউনলোড");
    expect(entry?.answer.bn).toContain("অ্যাকাউন্টের প্রয়োজন নেই");
  });

  it("explains local caption generation without AI or uploads", () => {
    const entry = faqEntries.find((item) => item.id === "caption-privacy");
    expect(entry?.answer.en).toContain("three original local templates");
    expect(entry?.answer.en).toContain("selected tone and Bangla/English output");
    expect(entry?.answer.en).toContain("builds hashtags on your device");
    expect(entry?.answer.en).toContain("No topic is sent to an AI or external service");
    expect(entry?.answer.en).toContain("no account is required");
    expect(entry?.answer.bn).toContain("তিনটি মৌলিক স্থানীয় টেমপ্লেট");
    expect(entry?.answer.bn).toContain("বাংলা/ইংরেজি আউটপুট");
    expect(entry?.answer.bn).toContain("হ্যাশট্যাগ তৈরি করে");
    expect(entry?.answer.bn).toContain("কোনো বিষয় AI বা বাহ্যিক সার্ভিসে পাঠানো হয় না");
    expect(entry?.answer.bn).toContain("অ্যাকাউন্টের প্রয়োজন নেই");
  });

  it("explains system-font previews without downloads or uploads", () => {
    const entry = faqEntries.find((item) => item.id === "font-privacy");
    expect(entry?.answer.en).toContain("four pairings use system font stacks");
    expect(entry?.answer.en).toContain("headings, body text and Bangla");
    expect(entry?.answer.en).toContain("does not bundle or download font files");
    expect(entry?.answer.en).toContain("sample text stays in your browser");
    expect(entry?.answer.en).toContain("Availability varies by device");
    expect(entry?.answer.en).toContain("CSS copying uses your clipboard");
    expect(entry?.answer.bn).toContain("চারটি পেয়ারিং");
    expect(entry?.answer.bn).toContain("সিস্টেম ফন্ট স্ট্যাক");
    expect(entry?.answer.bn).toContain("কোনো ফন্ট ফাইল বান্ডল বা ডাউনলোড করে না");
    expect(entry?.answer.bn).toContain("নমুনা লেখা আপনার ব্রাউজারেই থাকে");
    expect(entry?.answer.bn).toContain("প্রাপ্যতা ডিভাইসভেদে ভিন্ন হয়");
    expect(entry?.answer.bn).toContain("ক্লিপবোর্ড ব্যবহৃত হয়");
  });

  it("describes original bilingual jokes and quotes without an external feed", () => {
    const entry = faqEntries.find((item) => item.id === "jokes-quotes-source");
    expect(entry?.answer.en).toContain("six original jokes and six original quotes");
    expect(entry?.answer.en).toContain("Bangla and English text");
    expect(entry?.answer.en).toContain("Navigation, language switching and copying work locally");
    expect(entry?.answer.en).toContain("no external content feed is used");
    expect(entry?.answer.en).toContain("no account is required");
    expect(entry?.answer.bn).toContain("ছয়টি মৌলিক জোকস ও ছয়টি মৌলিক উক্তি");
    expect(entry?.answer.bn).toContain("বাংলা ও ইংরেজি লেখা");
    expect(entry?.answer.bn).toContain("নেভিগেশন, ভাষা বদল ও কপি স্থানীয়ভাবে কাজ করে");
    expect(entry?.answer.bn).toContain("কোনো বাহ্যিক কন্টেন্ট ফিড ব্যবহৃত হয় না");
    expect(entry?.answer.bn).toContain("অ্যাকাউন্টের প্রয়োজন নেই");
  });

  it("describes original bilingual quiz questions without an external feed", () => {
    const entry = faqEntries.find((item) => item.id === "quiz-source");
    expect(entry?.answer.en).toContain("Five original bilingual general-knowledge questions");
    expect(entry?.answer.en).toContain("Answering, feedback, scoring and restart work locally");
    expect(entry?.answer.en).toContain("no external question feed is used");
    expect(entry?.answer.en).toContain("no account is required");
    expect(entry?.answer.bn).toContain("পাঁচটি মৌলিক দ্বিভাষিক সাধারণ জ্ঞানের প্রশ্ন");
    expect(entry?.answer.bn).toContain("উত্তর দেওয়া, ফিডব্যাক, স্কোরিং ও আবার খেলা স্থানীয়ভাবে কাজ করে");
    expect(entry?.answer.bn).toContain("কোনো বাহ্যিক প্রশ্ন ফিড ব্যবহৃত হয় না");
    expect(entry?.answer.bn).toContain("অ্যাকাউন্টের প্রয়োজন নেই");
  });
});
