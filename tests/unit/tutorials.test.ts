import { describe, expect, it } from "vitest";
import { tutorials } from "@/lib/tutorials";

describe("original tutorials", () => {
  it("contains one complete five-minute bilingual editor tutorial", () => {
    expect(tutorials).toHaveLength(30);
    const tutorial = tutorials[0];
    expect(tutorial.id).toBe("first-funny-poster");
    expect(tutorial.href).toBe("/editor/funny-face");
    expect(tutorial.minutes).toBe(5);
    expect(tutorial.steps).toHaveLength(4);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
  });

  it("contains a three-step bilingual Facebook profile tutorial", () => {
    const tutorial = tutorials[1];
    expect(tutorial.id).toBe("facebook-profile-poster");
    expect(tutorial.href).toBe("/tools/profile-cover-maker");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("Facebook post · 1200×630");
    expect(tutorial.steps[2].body.en).toContain("silent animated WebM");
    expect(tutorial.steps[2].body.en).toContain("1080×1080 pixels");
    expect(tutorial.steps[2].body.en).toContain("1200×630 pixels");
    expect(tutorial.steps[2].body.bn).toContain("1200×630 পিক্সেল");
  });

  it("contains a three-step bilingual local meme-maker tutorial", () => {
    const tutorial = tutorials[2];
    expect(tutorial.id).toBe("local-meme-maker");
    expect(tutorial.href).toBe("/tools/meme-maker");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[2].body.en).toContain("Print / Save PDF");
    expect(tutorial.steps[2].body.en).toContain("1080×1080 page");
    expect(tutorial.steps[2].body.bn).toContain("প্রিন্ট / PDF সংরক্ষণ");
  });

  it("contains a three-step bilingual local QR-maker tutorial", () => {
    const tutorial = tutorials[3];
    expect(tutorial.id).toBe("local-qr-maker");
    expect(tutorial.href).toBe("/tools/qr-maker");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
  });

  it("contains a three-step bilingual infographic CSV and chart tutorial", () => {
    const tutorial = tutorials[4];
    expect(tutorial.id).toBe("infographic-csv-charts");
    expect(tutorial.href).toBe("/tools/infographic");
    expect(tutorial.minutes).toBe(4);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.description.en).toContain("eight chart types");
    expect(tutorial.steps[1].body.en).toContain("combo or funnel chart");
    expect(tutorial.steps[2].body.en).toContain("silent animated WebM");
  });

  it("contains a three-step bilingual slide snapshot and backup tutorial", () => {
    const tutorial = tutorials[5];
    expect(tutorial.id).toBe("slide-snapshot-backup");
    expect(tutorial.href).toBe("/tools/slide-maker");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[1].body.en).toContain("five newest snapshots");
    expect(tutorial.steps[2].body.en).toContain("clearing site data removes them");
  });

  it("contains a three-step bilingual local brand-kit tutorial", () => {
    const tutorial = tutorials[6];
    expect(tutorial.id).toBe("local-brand-kit");
    expect(tutorial.href).toBe("/tools/brand-kit");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[1].body.en).toContain("five palette colors");
    expect(tutorial.steps[2].body.en).toContain("does not sync across devices");
  });

  it("contains a three-step bilingual local invoice-maker tutorial", () => {
    const tutorial = tutorials[7];
    expect(tutorial.id).toBe("local-invoice-maker");
    expect(tutorial.href).toBe("/tools/invoice-maker");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[1].body.en).toContain("Blank rows are ignored");
    expect(tutorial.steps[1].body.en).toContain("BDT total");
    expect(tutorial.steps[2].body.en).toContain("not uploaded or saved to a server");
  });

  it("contains a four-step bilingual local CV-maker tutorial", () => {
    const tutorial = tutorials[8];
    expect(tutorial.id).toBe("local-cv-maker");
    expect(tutorial.href).toBe("/tools/cv-maker");
    expect(tutorial.minutes).toBe(4);
    expect(tutorial.steps).toHaveLength(4);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[1].body.en).toContain("up to five skills and three experience entries");
    expect(tutorial.steps[2].body.en).toContain("compact layout");
    expect(tutorial.steps[3].body.en).toContain("single A4-portrait document");
    expect(tutorial.steps[3].body.en).toContain("silent animated WebM");
  });

  it("contains a three-step bilingual local certificate-maker tutorial", () => {
    const tutorial = tutorials[9];
    expect(tutorial.id).toBe("local-certificate-maker");
    expect(tutorial.href).toBe("/tools/certificate-maker");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[1].body.en).toContain("1754×1240 A4-landscape preview");
    expect(tutorial.steps[1].body.en).toContain("regenerate the design before exporting");
    expect(tutorial.steps[2].body.en).toContain("single A4-landscape document");
    expect(tutorial.steps[2].body.en).toContain("silent animated WebM");
  });

  it("contains a three-step bilingual local stream-overlay tutorial", () => {
    const tutorial = tutorials[10];
    expect(tutorial.id).toBe("local-stream-overlay");
    expect(tutorial.href).toBe("/tools/stream-overlay");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[1].body.en).toContain("reduced-motion preferences disable the pulse");
    expect(tutorial.steps[1].body.en).toContain("Neither changes PNG export");
    expect(tutorial.steps[2].body.en).toContain("1920×1080");
    expect(tutorial.steps[2].body.en).toContain("animated export are not included");
  });

  it("contains a three-step bilingual local book-cover tutorial", () => {
    const tutorial = tutorials[11];
    expect(tutorial.id).toBe("local-book-cover");
    expect(tutorial.href).toBe("/tools/book-cover");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[1].body.en).toContain("exact 1600×2560 portrait preview");
    expect(tutorial.steps[1].body.en).toContain("regenerate the design before exporting");
    expect(tutorial.steps[2].body.en).toContain("Download animated WebM");
    expect(tutorial.steps[2].body.en).toContain("needs no image upload");
    expect(tutorial.steps[2].body.en).toContain("Print / Save PDF");
  });

  it("contains a three-step bilingual local YouTube-thumbnail tutorial", () => {
    const tutorial = tutorials[12];
    expect(tutorial.id).toBe("local-youtube-thumbnail");
    expect(tutorial.href).toBe("/tools/youtube-thumbnail");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[1].body.en).toContain("exact 1280×720 landscape preview");
    expect(tutorial.steps[1].body.en).toContain("regenerate the design before exporting");
    expect(tutorial.steps[2].body.en).toContain("Download animated WebM");
    expect(tutorial.steps[2].body.en).toContain("1280×720 pixels");
    expect(tutorial.steps[2].body.en).toContain("without an image upload");
    expect(tutorial.steps[2].body.en).toContain("Print / Save PDF");
  });

  it("contains a three-step bilingual local T-shirt-designer tutorial", () => {
    const tutorial = tutorials[13];
    expect(tutorial.id).toBe("local-t-shirt-designer");
    expect(tutorial.href).toBe("/tools/t-shirt-design");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("locked T-shirt design · 1200×1600 preset");
    expect(tutorial.steps[1].body.en).toContain("exact 1200×1600 portrait preview");
    expect(tutorial.steps[1].body.en).toContain("regenerate the design before exporting");
    expect(tutorial.steps[2].body.en).toContain("1200×1600 pixels");
    expect(tutorial.steps[2].body.en).toContain("without an image upload");
    expect(tutorial.steps[2].body.en).toContain("silent animated WebM");
    expect(tutorial.steps[2].body.en).toContain("Print / Save PDF");
  });

  it("contains a three-step bilingual local invitation-maker tutorial", () => {
    const tutorial = tutorials[14];
    expect(tutorial.id).toBe("local-invitation-maker");
    expect(tutorial.href).toBe("/tools/invitation-maker");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("locked Invitation card · 1080×1350 preset");
    expect(tutorial.steps[1].body.en).toContain("exact 1080×1350 portrait preview");
    expect(tutorial.steps[1].body.en).toContain("regenerate the design before exporting");
    expect(tutorial.steps[2].body.en).toContain("Download animated WebM");
    expect(tutorial.steps[2].body.en).toContain("1080×1350 pixels");
    expect(tutorial.steps[2].body.en).toContain("without an image upload");
    expect(tutorial.steps[2].body.en).toContain("Print / Save PDF");
  });

  it("contains a three-step bilingual local color-palette tutorial", () => {
    const tutorial = tutorials[15];
    expect(tutorial.id).toBe("local-color-palette");
    expect(tutorial.href).toBe("/tools/color-palette");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("three- or six-digit HEX");
    expect(tutorial.steps[0].body.en).toContain("analogous, complementary, triadic or monochromatic");
    expect(tutorial.steps[1].body.en).toContain("five colors locally");
    expect(tutorial.steps[1].body.en).toContain("Invalid HEX");
    expect(tutorial.steps[2].body.en).toContain("browser's clipboard");
  });

  it("contains a three-step bilingual local font-pairing tutorial", () => {
    const tutorial = tutorials[16];
    expect(tutorial.id).toBe("local-font-pairing");
    expect(tutorial.href).toBe("/tools/font-pairing");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("up to 120 characters");
    expect(tutorial.steps[0].body.en).toContain("four font pairings");
    expect(tutorial.steps[1].body.en).toContain("heading, body and Bangla previews");
    expect(tutorial.steps[1].body.en).toContain("no font files are downloaded");
    expect(tutorial.steps[2].body.en).toContain(".poster-heading, .poster-body and .poster-bangla");
  });

  it("contains a three-step bilingual local age/BMI-calculator tutorial", () => {
    const tutorial = tutorials[17];
    expect(tutorial.id).toBe("local-age-bmi-calculator");
    expect(tutorial.href).toBe("/tools/age-bmi-calculator");
    expect(tutorial.minutes).toBe(3);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("years, months and days plus total days");
    expect(tutorial.steps[0].body.en).toContain("future birth date");
    expect(tutorial.steps[1].body.en).toContain("one decimal place");
    expect(tutorial.steps[1].body.en).toContain("Underweight, Normal, Overweight or Obese");
    expect(tutorial.steps[2].body.en).toContain("positive numbers");
    expect(tutorial.steps[2].body.en).toContain("not medical advice");
    expect(tutorial.steps[2].body.en).toContain("run locally without an account");
  });

  it("contains a three-step bilingual local password-generator tutorial", () => {
    const tutorial = tutorials[18];
    expect(tutorial.id).toBe("local-password-generator");
    expect(tutorial.href).toBe("/tools/password-generator");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("from 8 to 64");
    expect(tutorial.steps[0].body.en).toContain("at least one");
    expect(tutorial.steps[1].body.en).toContain("crypto.getRandomValues");
    expect(tutorial.steps[1].body.en).toContain("nothing is saved or sent to a server");
    expect(tutorial.steps[2].body.en).toContain("clears the output and shows an error");
    expect(tutorial.steps[2].body.en).toContain("clipboard");
  });

  it("contains a three-step bilingual local quiz-game tutorial", () => {
    const tutorial = tutorials[19];
    expect(tutorial.id).toBe("local-quiz-game");
    expect(tutorial.href).toBe("/tools/quiz-game");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("five original Bangla or English questions");
    expect(tutorial.steps[0].body.en).toContain("Options lock after selection");
    expect(tutorial.steps[0].body.en).toContain("adds one point");
    expect(tutorial.steps[1].body.en).toContain("Next question");
    expect(tutorial.steps[1].body.en).toContain("See results");
    expect(tutorial.steps[1].body.en).toContain("rounded percentage");
    expect(tutorial.steps[2].body.en).toContain("Play again");
    expect(tutorial.steps[2].body.en).toContain("zero score");
    expect(tutorial.steps[2].body.en).toContain("no external feed");
  });

  it("contains a three-step bilingual local tic-tac-toe tutorial", () => {
    const tutorial = tutorials[20];
    expect(tutorial.id).toBe("local-tic-tac-toe");
    expect(tutorial.href).toBe("/games/tic-tac-toe");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("X starts");
    expect(tutorial.steps[0].body.en).toContain("alternate selecting empty cells");
    expect(tutorial.steps[0].body.en).toContain("Occupied cells are disabled");
    expect(tutorial.steps[1].body.en).toContain("eight rows, columns or diagonals");
    expect(tutorial.steps[1].body.en).toContain("winning line");
    expect(tutorial.steps[1].body.en).toContain("full board without a winner is a draw");
    expect(tutorial.steps[2].body.en).toContain("Next round");
    expect(tutorial.steps[2].body.en).toContain("preserving scores");
    expect(tutorial.steps[2].body.en).toContain("Reset score");
    expect(tutorial.steps[2].body.en).toContain("this visit only");
  });

  it("contains a three-step bilingual local EMI-calculator tutorial", () => {
    const tutorial = tutorials[21];
    expect(tutorial.id).toBe("local-emi-calculator");
    expect(tutorial.href).toBe("/tools/emi-calculator");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("positive loan amount");
    expect(tutorial.steps[0].body.en).toContain("non-negative annual interest rate");
    expect(tutorial.steps[0].body.en).toContain("whole-number term in months greater than zero");
    expect(tutorial.steps[1].body.en).toContain("reducing-balance estimate");
    expect(tutorial.steps[1].body.en).toContain("two decimal places");
    expect(tutorial.steps[1].body.en).toContain("At zero interest");
    expect(tutorial.steps[2].body.en).toContain("Invalid input clears the result");
    expect(tutorial.steps[2].body.en).toContain("runs locally without an account");
    expect(tutorial.steps[2].body.en).toContain("actual lender rates, fees and final rounding may differ");
  });

  it("contains a three-step bilingual local image-compressor tutorial", () => {
    const tutorial = tutorials[22];
    expect(tutorial.id).toBe("local-image-compressor");
    expect(tutorial.href).toBe("/tools/image-compressor");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("up to 10 MB");
    expect(tutorial.steps[0].body.en).toContain("Quality from 10–100%");
    expect(tutorial.steps[0].body.en).toContain("PNG ignores it");
    expect(tutorial.steps[0].body.en).toContain("does not upload it");
    expect(tutorial.steps[1].body.en).toContain("16 to 4096 pixels");
    expect(tutorial.steps[1].body.en).toContain("never enlarges the image");
    expect(tutorial.steps[1].body.en).toContain("A smaller file is not guaranteed");
    expect(tutorial.steps[1].body.en).toContain("JPEG uses a white background for transparency");
    expect(tutorial.steps[2].body.en).toContain("himel-image.webp");
    expect(tutorial.steps[2].body.en).toContain("original is not overwritten");
    expect(tutorial.steps[2].body.en).toContain("without an account");
  });

  it("contains a three-step bilingual animated meme WebM tutorial", () => {
    const tutorial = tutorials[23];
    expect(tutorial.id).toBe("animated-meme-webm");
    expect(tutorial.href).toBe("/tools/meme-maker");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("regenerate before exporting");
    expect(tutorial.steps[0].body.en).toContain("stale preview");
    expect(tutorial.steps[1].body.en).toContain("1080×1080 silent video");
    expect(tutorial.steps[1].body.en).toContain("1.6 seconds");
    expect(tutorial.steps[1].body.en).toContain("MediaRecorder support");
    expect(tutorial.steps[1].body.en).toContain("without uploading text or images");
    expect(tutorial.steps[2].body.en).toContain("himel-meme.webm");
    expect(tutorial.steps[2].body.en).toContain("no audio or timeline editor");
  });

  it("contains a three-step bilingual local sticker-pack tutorial", () => {
    const tutorial = tutorials[24];
    expect(tutorial.id).toBe("local-sticker-pack");
    expect(tutorial.href).toBe("/tools/sticker-pack");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("12 original emoji designs");
    expect(tutorial.steps[0].body.en).toContain("selected language is used for the sticker label");
    expect(tutorial.steps[0].body.en).toContain("LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR and LIKE cards also have separate animated GIF buttons");
    expect(tutorial.steps[1].body.en).toContain("512×512 PNG with transparent corners");
    expect(tutorial.steps[1].body.en).toContain("himel-sticker-lol.png");
    expect(tutorial.steps[1].body.en).toContain("no account or image upload");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-lol.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-wow.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-cool.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-love.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-think.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-sleepy.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-party.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-win.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-funny.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-heart.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-star.gif");
    expect(tutorial.steps[2].body.en).toContain("himel-sticker-thumbs.gif");
    expect(tutorial.steps[2].body.en).toContain("256×256, four-frame looping GIFs");
    expect(tutorial.steps[2].body.en).toContain("Reduced motion disables only the preview bounce");
    expect(tutorial.steps[2].body.en).not.toContain("other animated GIF exports are not included yet");
  });

  it("contains a three-step bilingual local caption-generator tutorial", () => {
    const tutorial = tutorials[25];
    expect(tutorial.id).toBe("local-caption-generator");
    expect(tutorial.href).toBe("/tools/caption-generator");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("2–80 character topic");
    expect(tutorial.steps[0].body.en).toContain("Editing any option clears the previous result");
    expect(tutorial.steps[1].body.en).toContain("three original templates");
    expect(tutorial.steps[1].body.en).toContain("three platform-specific tags");
    expect(tutorial.steps[1].body.en).toContain("sends no text to an AI or external service");
    expect(tutorial.steps[2].body.en).toContain("Copy hashtags");
    expect(tutorial.steps[2].body.en).toContain("If clipboard access fails");
    expect(tutorial.steps[2].body.en).toContain("No account or upload is required");
  });

  it("contains a three-step bilingual local jokes and quotes tutorial", () => {
    const tutorial = tutorials[26];
    expect(tutorial.id).toBe("local-jokes-quotes");
    expect(tutorial.href).toBe("/tools/jokes-quotes");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("six original bilingual entries");
    expect(tutorial.steps[0].body.en).toContain("switching category resets the counter");
    expect(tutorial.steps[1].body.en).toContain("after item 6 / 6");
    expect(tutorial.steps[1].body.en).toContain("returns to item 1 / 6");
    expect(tutorial.steps[1].body.en).toContain("without changing its index");
    expect(tutorial.steps[2].body.en).toContain("Copy text");
    expect(tutorial.steps[2].body.en).toContain("without the display’s decorative quotation marks");
    expect(tutorial.steps[2].body.en).toContain("clipboard failure shows an error");
    expect(tutorial.steps[2].body.en).toContain("no external content feed is used");
  });

  it("contains a three-step bilingual local text-to-speech tutorial", () => {
    const tutorial = tutorials[27];
    expect(tutorial.id).toBe("local-text-to-speech");
    expect(tutorial.href).toBe("/tools/text-to-speech");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("1–500 characters");
    expect(tutorial.steps[0].body.en).toContain("changing the speech language stops active playback");
    expect(tutorial.steps[0].body.en).toContain("resets the selected voice");
    expect(tutorial.steps[1].body.en).toContain("System default voice");
    expect(tutorial.steps[1].body.en).toContain("0.5× to 2× in 0.1× steps");
    expect(tutorial.steps[1].body.en).toContain("filtered by language");
    expect(tutorial.steps[1].body.en).toContain("Bangla pronunciation can vary");
    expect(tutorial.steps[2].body.en).toContain("Choose Speak");
    expect(tutorial.steps[2].body.en).toContain("Unsupported browsers show an error");
    expect(tutorial.steps[2].body.en).toContain("no audio file is exported");
    expect(tutorial.steps[2].body.en).toContain("No text or audio is uploaded");
  });

  it("contains a three-step bilingual local event-reminders tutorial", () => {
    const tutorial = tutorials[28];
    expect(tutorial.id).toBe("local-event-reminders");
    expect(tutorial.href).toBe("/tools/event-reminders");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("1–80 character title");
    expect(tutorial.steps[0].body.en).toContain("at least one letter or number");
    expect(tutorial.steps[0].body.en).toContain("valid future date and time");
    expect(tutorial.steps[0].body.en).toContain("Past or incomplete date/time values show an error");
    expect(tutorial.steps[1].body.en).toContain("sorted by date and time");
    expect(tutorial.steps[1].body.en).toContain("separate Upcoming and Due counts");
    expect(tutorial.steps[1].body.en).toContain("persist in this browser across reloads");
    expect(tutorial.steps[1].body.en).toContain("up to 50");
    expect(tutorial.steps[1].body.en).toContain("Clearing browser data deletes them");
    expect(tutorial.steps[2].body.en).toContain("Enable notifications");
    expect(tutorial.steps[2].body.en).toContain("explicitly request browser permission");
    expect(tutorial.steps[2].body.en).toContain("only while this page is open");
    expect(tutorial.steps[2].body.en).toContain("no background push or external service is used");
    expect(tutorial.steps[2].body.en).toContain("no account is required");
  });

  it("contains a three-step bilingual currency-converter tutorial", () => {
    const tutorial = tutorials[29];
    expect(tutorial.id).toBe("currency-converter");
    expect(tutorial.href).toBe("/tools/currency-converter");
    expect(tutorial.minutes).toBe(2);
    expect(tutorial.steps).toHaveLength(3);
    const localizedValues = [tutorial.title, tutorial.description, ...tutorial.steps.flatMap((step) => [step.title, step.body])];
    for (const value of localizedValues) {
      expect(value.en.trim()).toBeTruthy();
      expect(value.bn.trim()).toBeTruthy();
    }
    expect(tutorial.steps[0].body.en).toContain("above 0 and no more than 1 billion");
    expect(tutorial.steps[0].body.en).toContain("13 supported options");
    expect(tutorial.steps[0].body.en).toContain("default is USD to BDT");
    expect(tutorial.steps[0].body.en).toContain("Editing the amount or either currency clears the previous result");
    expect(tutorial.steps[0].body.en).toContain("Swap currencies reverses the pair");
    expect(tutorial.steps[1].body.en).toContain("Choose Convert currency");
    expect(tutorial.steps[1].body.en).toContain("caches provider responses for 24 hours");
    expect(tutorial.steps[1].body.en).toContain("identical currencies use a rate of 1 without a provider request");
    expect(tutorial.steps[1].body.en).toContain("unit rate");
    expect(tutorial.steps[1].body.en).toContain("provider update time when available");
    expect(tutorial.steps[1].body.en).toContain("up to six decimal places");
    expect(tutorial.steps[2].body.en).toContain("if the provider fails, try again shortly");
    expect(tutorial.steps[2].body.en).toContain("Rates By Exchange Rate API");
    expect(tutorial.steps[2].body.en).toContain("for information only");
    expect(tutorial.steps[2].body.en).toContain("verify the current rate before making a real financial transaction");
    expect(tutorial.steps[2].body.en).toContain("No account is required");
  });

  it("uses unique IDs and steps with local action URLs and no external content", () => {
    expect(new Set(tutorials.map((tutorial) => tutorial.id)).size).toBe(tutorials.length);
    for (const tutorial of tutorials) {
      expect(tutorial.href.startsWith("/")).toBe(true);
      expect(tutorial.href.startsWith("//")).toBe(false);
      expect(new Set(tutorial.steps.map((step) => step.title.en)).size).toBe(tutorial.steps.length);
    }
    expect(JSON.stringify(tutorials)).not.toMatch(/https?:\/\//);
  });
});
