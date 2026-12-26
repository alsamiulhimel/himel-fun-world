import { describe, expect, it } from "vitest";
import { posterAnimationFrame } from "@/lib/export-poster";
import { createSocialCardDesign, DEFAULT_SOCIAL_CHART, parseSocialChartCsv, SOCIAL_PRESETS, type SocialCardInput } from "@/lib/social-card";

const valid = { title: "HIMEL", tagline: "Creative creator", presetId: "facebook-profile", emoji: "😎", colorId: "midnight" };

describe("social card presets", () => {
  it("provides exact profile and cover dimensions", () => {
    expect(SOCIAL_PRESETS.map((preset) => [preset.id, preset.width, preset.height])).toEqual([
      ["facebook-profile", 1080, 1080],
      ["facebook-cover", 1640, 624],
      ["facebook-post", 1200, 630],
      ["youtube-profile", 1080, 1080],
      ["youtube-cover", 2560, 1440],
      ["youtube-thumbnail", 1280, 720],
      ["book-cover", 1600, 2560],
      ["invitation-card", 1080, 1350],
      ["eid-card", 1080, 1350],
      ["ramadan-card", 1080, 1350],
      ["t-shirt", 1200, 1600],
      ["slide", 1920, 1080],
      ["infographic", 1080, 1920],
      ["stream-overlay", 1920, 1080],
      ["certificate", 1754, 1240],
      ["cv", 1240, 1754],
    ]);
  });

  it("creates every preset with custom content", () => {
    for (const preset of SOCIAL_PRESETS) {
      const design = createSocialCardDesign({ ...valid, presetId: preset.id });
      expect(design.width).toBe(preset.width);
      expect(design.height).toBe(preset.height);
      expect(design.elements.find((element) => element.id === "social-title")?.text).toBe("HIMEL");
      expect(design.elements.find((element) => element.id === "social-tagline")?.text).toBe("Creative creator");
    }
  });

  it("makes only the stream overlay background transparent", () => {
    for (const preset of SOCIAL_PRESETS) {
      const design = createSocialCardDesign({ ...valid, presetId: preset.id });
      expect(design.background.transparent).toBe(preset.id === "stream-overlay");
    }
  });

  it("separates text and emoji in landscape designs", () => {
    for (const presetId of ["facebook-cover", "facebook-post"] as const) {
      const design = createSocialCardDesign({ ...valid, presetId });
      const title = design.elements.find((element) => element.id === "social-title")!;
      const emoji = design.elements.find((element) => element.id === "social-emoji")!;
      expect(title.x).toBeLessThan(emoji.x);
      expect(title.align).toBe("left");
    }
  });

  it.each(["facebook-profile", "facebook-cover", "facebook-post", "youtube-profile", "youtube-cover", "youtube-thumbnail", "invitation-card", "slide", "book-cover", "t-shirt", "eid-card", "ramadan-card", "infographic", "certificate", "cv"] as const)("animates only the %s emoji with a clean loop boundary", (presetId) => {
    const design = createSocialCardDesign({ ...valid, presetId });
    const original = design.elements.find((element) => element.id === "social-emoji")!;
    const frame = posterAnimationFrame(design, "social-emoji", 24);
    const animated = frame.elements.find((element) => element.id === "social-emoji")!;
    expect(animated.y).toBe(original.y + 24);
    expect(animated.rotation).toBe(original.rotation + 8);
    expect(frame.elements.filter((element) => element.id !== "social-emoji")).toEqual(design.elements.filter((element) => element.id !== "social-emoji"));
    expect(posterAnimationFrame(design, "social-emoji", 0)).toEqual(design);
  });

  it("normalizes text and allows an empty tagline", () => {
    const design = createSocialCardDesign({ ...valid, title: "  My   brand  ", tagline: "   " });
    expect(design.elements.find((element) => element.id === "social-title")?.text).toBe("My brand");
    expect(design.elements.find((element) => element.id === "social-tagline")?.text).toBe("");
  });

  it("reduces title size for long text", () => {
    const short = createSocialCardDesign(valid);
    const long = createSocialCardDesign({ ...valid, title: "x".repeat(50) });
    expect(long.elements.find((element) => element.id === "social-title")?.fontSize).toBeLessThan(short.elements.find((element) => element.id === "social-title")?.fontSize ?? 0);
  });

  it("rejects invalid content and options", () => {
    expect(() => createSocialCardDesign({ ...valid, title: "" })).toThrow("invalid_social_title");
    expect(() => createSocialCardDesign({ ...valid, title: "x".repeat(61) })).toThrow("invalid_social_title");
    expect(() => createSocialCardDesign({ ...valid, tagline: "x".repeat(101) })).toThrow("invalid_social_tagline");
    expect(() => createSocialCardDesign({ ...valid, presetId: "unknown" })).toThrow("invalid_social_preset");
    expect(() => createSocialCardDesign({ ...valid, emoji: "🦖" })).toThrow("invalid_social_emoji");
    expect(() => createSocialCardDesign({ ...valid, colorId: "unknown" })).toThrow("invalid_social_color");
  });
});

describe("CV maker", () => {
  it("creates an A4-portrait layout with normalized name, role, summary, skills and experience", () => {
    const design = createSocialCardDesign({ ...valid, presetId: "cv", title: "  Ayesha   Rahman ", tagline: "  Product   designer ", details: "  Builds   useful tools. ", skills: " React,  Node.js\nUI design ", skillsLabel: "Skills", experience: "  Senior   designer · Acme\n2022–2024 · Studio ", experienceLabel: "Experience" });
    expect(design.width).toBe(1240);
    expect(design.height).toBe(1754);
    expect(design.elements.find((element) => element.id === "social-title")?.text).toBe("Ayesha Rahman");
    expect(design.elements.find((element) => element.id === "social-tagline")?.text).toBe("Product designer");
    expect(design.elements.find((element) => element.id === "social-details")?.text).toBe("Builds useful tools.");
    expect(design.elements.find((element) => element.id === "social-cv-skills-heading")?.text).toBe("Skills");
    expect(design.elements.find((element) => element.id === "social-cv-skills")?.text).toBe("• React\n• Node.js\n• UI design");
    expect(design.elements.find((element) => element.id === "social-cv-experience-heading")?.text).toBe("Experience");
    expect(design.elements.find((element) => element.id === "social-cv-experience")?.text).toBe("• Senior designer · Acme\n• 2022–2024 · Studio");
    const skillsElement = design.elements.find((element) => element.id === "social-cv-skills")!;
    const experienceHeading = design.elements.find((element) => element.id === "social-cv-experience-heading")!;
    const experienceElement = design.elements.find((element) => element.id === "social-cv-experience")!;
    expect(skillsElement.y + skillsElement.height / 2).toBeLessThan(experienceHeading.y - experienceHeading.height / 2);
    expect(experienceElement.y + experienceElement.height / 2).toBeLessThanOrEqual(design.height);
    expect(design.elements.find((element) => element.id === "social-title")!.y).toBeLessThan(design.elements.find((element) => element.id === "social-details")!.y);
    expect(design.elements.some((element) => element.id === "social-cv-divider")).toBe(true);
    const longName = createSocialCardDesign({ ...valid, presetId: "cv", title: "x".repeat(60) });
    expect(longName.elements.find((element) => element.id === "social-title")?.fontSize).toBeLessThan(design.elements.find((element) => element.id === "social-title")?.fontSize ?? 0);
  });

  it("enforces the 160-character summary limit", () => {
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", details: "x".repeat(161) })).toThrow("invalid_social_details");
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", details: "x".repeat(160) })).not.toThrow();
  });

  it("validates up to five skills with 40 characters each and omits an empty section", () => {
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", skills: "One, Two, Three, Four, Five, Six" })).toThrow("invalid_cv_skills");
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", skills: "x".repeat(41) })).toThrow("invalid_cv_skills");
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", skills: "x".repeat(201) })).toThrow("invalid_cv_skills");
    const design = createSocialCardDesign({ ...valid, presetId: "cv", skills: " , \n " });
    expect(design.elements.some((element) => element.id === "social-cv-skills")).toBe(false);
    expect(design.elements.some((element) => element.id === "social-cv-skills-heading")).toBe(false);
  });

  it("validates up to three experience entries with 60 characters each and omits an empty section", () => {
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", experience: "One\nTwo\nThree\nFour" })).toThrow("invalid_cv_experience");
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", experience: "x".repeat(61) })).toThrow("invalid_cv_experience");
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", experience: ["x".repeat(60), "y".repeat(60), "z".repeat(60)].join("\n") })).toThrow("invalid_cv_experience");
    const design = createSocialCardDesign({ ...valid, presetId: "cv", experience: " \n " });
    expect(design.elements.some((element) => element.id === "social-cv-experience")).toBe(false);
    expect(design.elements.some((element) => element.id === "social-cv-experience-heading")).toBe(false);
  });

  it("adds optional education with compact non-overlapping A4 sections", () => {
    const design = createSocialCardDesign({ ...valid, presetId: "cv", details: "Summary", skills: "React, Node.js", skillsLabel: "Skills", experience: "Designer · Acme", experienceLabel: "Experience", education: "BSc · University\n2020–2024 · Dhaka", educationLabel: "Education" });
    expect(design.elements.find((element) => element.id === "social-cv-education-heading")?.text).toBe("Education");
    expect(design.elements.find((element) => element.id === "social-cv-education")?.text).toBe("• BSc · University\n• 2020–2024 · Dhaka");
    const details = design.elements.find((element) => element.id === "social-details")!;
    const skillsHeading = design.elements.find((element) => element.id === "social-cv-skills-heading")!;
    const skills = design.elements.find((element) => element.id === "social-cv-skills")!;
    const experienceHeading = design.elements.find((element) => element.id === "social-cv-experience-heading")!;
    const experience = design.elements.find((element) => element.id === "social-cv-experience")!;
    const educationHeading = design.elements.find((element) => element.id === "social-cv-education-heading")!;
    const education = design.elements.find((element) => element.id === "social-cv-education")!;
    expect(details.y + details.height / 2).toBeLessThan(skillsHeading.y - skillsHeading.height / 2);
    expect(skills.y + skills.height / 2).toBeLessThan(experienceHeading.y - experienceHeading.height / 2);
    expect(experience.y + experience.height / 2).toBeLessThan(educationHeading.y - educationHeading.height / 2);
    expect(educationHeading.y + educationHeading.height / 2).toBeLessThan(education.y - education.height / 2);
    expect(education.y + education.height / 2).toBeLessThanOrEqual(design.height);
    expect([details.height, skills.height, experience.height, education.height]).toEqual([200, 180, 140, 110]);
    expect([details.fontSize, skills.fontSize, experience.fontSize, education.fontSize]).toEqual([28, 26, 22, 22]);
  });

  it("validates education and preserves the original layout when empty", () => {
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", education: "One\nTwo\nThree" })).toThrow("invalid_cv_education");
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", education: "x".repeat(61) })).toThrow("invalid_cv_education");
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", education: `${"x".repeat(60)}\n${"y".repeat(60)}` })).toThrow("invalid_cv_education");
    expect(() => createSocialCardDesign({ ...valid, presetId: "cv", education: `${"x".repeat(60)}\n${"y".repeat(59)}` })).not.toThrow();
    const design = createSocialCardDesign({ ...valid, presetId: "cv", experience: "Designer", education: " \n " });
    expect(design.elements.some((element) => element.id === "social-cv-education")).toBe(false);
    expect(design.elements.some((element) => element.id === "social-cv-education-heading")).toBe(false);
    expect(design.elements.find((element) => element.id === "social-details")?.height).toBe(240);
    expect(design.elements.find((element) => element.id === "social-cv-experience")?.height).toBe(150);
  });
});

describe("infographic charts", () => {
  const input = (chart: { label: string; value: number }[]) => ({ ...valid, presetId: "infographic", chart });

  it("adds three default bars with labels and proportional heights", () => {
    const design = createSocialCardDesign({ ...valid, presetId: "infographic" });
    const bars = DEFAULT_SOCIAL_CHART.map((_, index) => design.elements.find((element) => element.id === `social-chart-bar-${index}`));
    const labels = DEFAULT_SOCIAL_CHART.map((_, index) => design.elements.find((element) => element.id === `social-chart-label-${index}`)?.text);
    expect(labels).toEqual(["A", "B", "C"]);
    bars.forEach((bar, index) => expect(bar?.height).toBeCloseTo(DEFAULT_SOCIAL_CHART[index].value * 2.6));
  });

  it("normalizes labels and supports zero, full and partial values", () => {
    const design = createSocialCardDesign(input([
      { label: "  First   bar ", value: 0 },
      { label: "Second", value: 100 },
      { label: "Third", value: 50 },
    ]));
    expect(design.elements.find((element) => element.id === "social-chart-label-0")?.text).toBe("First bar");
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-bar-${index}`)?.height)).toEqual([0, 260, 130]);
  });

  it("creates two line segments and three points from the same validated data", () => {
    const design = createSocialCardDesign({ ...input([
      { label: "First", value: 0 },
      { label: "Second", value: 100 },
      { label: "Third", value: 50 },
    ]), chartType: "line" });
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-bar-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-line-"))).toHaveLength(2);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-point-"))).toHaveLength(3);
    const firstSegment = design.elements.find((element) => element.id === "social-chart-line-0");
    expect(firstSegment?.width).toBeCloseTo(Math.hypot(270, -260));
    expect(firstSegment?.rotation).toBeCloseTo(Math.atan2(-260, 270) * 180 / Math.PI);
    expect(design.elements.find((element) => element.id === "social-chart-point-1")?.y).toBe(1490);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-value-${index}`)?.text)).toEqual(["0%", "100%", "50%"]);
  });

  it("combines the existing bars, line segments and points without duplicate IDs", () => {
    const chart = [
      { label: "First", value: 0 },
      { label: "Second", value: 100 },
      { label: "Third", value: 50 },
    ];
    const design = createSocialCardDesign({ ...input(chart), chartType: "combo" });
    const barDesign = createSocialCardDesign({ ...input(chart), chartType: "bar" });
    const lineDesign = createSocialCardDesign({ ...input(chart), chartType: "line" });
    const chartElements = design.elements.filter((element) => element.id.startsWith("social-chart-"));
    const expectedElements = [
      ...barDesign.elements.filter((element) => element.id.startsWith("social-chart-")),
      ...lineDesign.elements.filter((element) => element.id.startsWith("social-chart-line-") || element.id.startsWith("social-chart-point-")),
    ];
    expect(chartElements).toEqual(expectedElements);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-bar-"))).toHaveLength(3);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-line-"))).toHaveLength(2);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-point-"))).toHaveLength(3);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-bar-${index}`)?.height)).toEqual([0, 260, 130]);
    expect(design.elements.find((element) => element.id === "social-chart-line-0")?.width).toBeCloseTo(Math.hypot(270, -260));
    expect(design.elements.find((element) => element.id === "social-chart-point-1")?.y).toBe(1490);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-label-${index}`)?.text)).toEqual(["First", "Second", "Third"]);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-value-${index}`)?.text)).toEqual(["0%", "100%", "50%"]);
    expect(new Set(design.elements.map((element) => element.id)).size).toBe(design.elements.length);
    expect(design.elements.some((element) => /social-chart-(horizontal-|lollipop-|dot-|step-)/.test(element.id))).toBe(false);
  });

  it("creates orthogonal step segments and points from the same validated data", () => {
    const design = createSocialCardDesign({ ...input([
      { label: "First", value: 0 },
      { label: "Second", value: 100 },
      { label: "Third", value: 50 },
    ]), chartType: "step" });
    const horizontal = [0, 1].map((index) => design.elements.find((element) => element.id === `social-chart-step-horizontal-${index}`)!);
    const vertical = [0, 1].map((index) => design.elements.find((element) => element.id === `social-chart-step-vertical-${index}`)!);
    expect(horizontal.map((segment) => [segment.x, segment.y, segment.width, segment.height])).toEqual([
      [405, 1750, 270, 8],
      [675, 1490, 270, 8],
    ]);
    expect(vertical.map((segment) => [segment.x, segment.y, segment.width, segment.height])).toEqual([
      [540, 1620, 8, 260],
      [810, 1555, 8, 130],
    ]);
    const points = [0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-step-point-${index}`)!);
    expect(points.map((point) => point.y)).toEqual([1750, 1490, 1620]);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-line-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-bar-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-dot-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-lollipop-"))).toHaveLength(0);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-label-${index}`)?.text)).toEqual(["First", "Second", "Third"]);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-value-${index}`)?.text)).toEqual(["0%", "100%", "50%"]);

    const flat = createSocialCardDesign({ ...input([
      { label: "A", value: 50 },
      { label: "B", value: 50 },
      { label: "C", value: 50 },
    ]), chartType: "step" });
    expect([0, 1].map((index) => flat.elements.find((element) => element.id === `social-chart-step-vertical-${index}`)?.height)).toEqual([0, 0]);
  });

  it("creates proportional lollipop stems and dots from the same validated data", () => {
    const design = createSocialCardDesign({ ...input([
      { label: "First", value: 0 },
      { label: "Second", value: 100 },
      { label: "Third", value: 50 },
    ]), chartType: "lollipop" });
    const stems = [0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-lollipop-stem-${index}`)!);
    const dots = [0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-lollipop-dot-${index}`)!);
    expect(stems.map((stem) => stem.height)).toEqual([0, 260, 130]);
    expect(stems.map((stem) => stem.y)).toEqual([1750, 1620, 1685]);
    expect(dots.map((dot) => dot.y)).toEqual([1750, 1490, 1620]);
    for (const dot of dots) {
      expect(dot.width).toBe(36);
      expect(dot.height).toBe(36);
      expect(dot.borderRadius).toBe(18);
    }
    expect(design.elements.filter((element) => element.id === "social-chart-baseline")).toHaveLength(1);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-bar-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-line-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-horizontal-bar-"))).toHaveLength(0);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-label-${index}`)?.text)).toEqual(["First", "Second", "Third"]);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-value-${index}`)?.text)).toEqual(["0%", "100%", "50%"]);
  });

  it("creates three proportional dot-plot points without bars, stems or connecting lines", () => {
    const design = createSocialCardDesign({ ...input([
      { label: "First", value: 0 },
      { label: "Second", value: 100 },
      { label: "Third", value: 50 },
    ]), chartType: "dot" });
    const dots = [0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-dot-${index}`)!);
    expect(dots.map((dot) => dot.y)).toEqual([1750, 1490, 1620]);
    for (const dot of dots) {
      expect(dot.width).toBe(40);
      expect(dot.height).toBe(40);
      expect(dot.borderRadius).toBe(20);
    }
    expect(design.elements.filter((element) => element.id === "social-chart-baseline")).toHaveLength(1);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-bar-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-line-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-horizontal-bar-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-lollipop-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-point-"))).toHaveLength(0);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-label-${index}`)?.text)).toEqual(["First", "Second", "Third"]);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-value-${index}`)?.text)).toEqual(["0%", "100%", "50%"]);
  });

  it("creates proportional horizontal bars from the same validated data", () => {
    const design = createSocialCardDesign({ ...input([
      { label: "First", value: 0 },
      { label: "Second", value: 100 },
      { label: "Third", value: 50 },
    ]), chartType: "horizontal-bar" });
    const trackWidth = 1080 * 0.44;
    const startX = 1080 * 0.38;
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-horizontal-track-"))).toHaveLength(3);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-bar-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-line-"))).toHaveLength(0);
    const bars = [0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-horizontal-bar-${index}`)!);
    expect(bars[0].width).toBe(0);
    expect(bars[1].width).toBeCloseTo(trackWidth);
    expect(bars[2].width).toBeCloseTo(trackWidth / 2);
    expect(bars[0].x).toBeCloseTo(startX);
    expect(bars[1].x).toBeCloseTo(startX + trackWidth / 2);
    expect(bars[2].x).toBeCloseTo(startX + trackWidth / 4);
    expect(bars.map((bar) => bar.y)).toEqual([1560, 1650, 1740]);
    const tagline = design.elements.find((element) => element.id === "social-tagline")!;
    const firstTrack = design.elements.find((element) => element.id === "social-chart-horizontal-track-0")!;
    expect(firstTrack.y - firstTrack.height / 2).toBeGreaterThan(tagline.y + tagline.height / 2);
    for (const bar of bars) {
      expect(bar.x - bar.width / 2).toBeGreaterThanOrEqual(0);
      expect(bar.x + bar.width / 2).toBeLessThanOrEqual(design.width);
      expect(bar.y + bar.height / 2).toBeLessThanOrEqual(design.height);
    }
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-label-${index}`)?.text)).toEqual(["First", "Second", "Third"]);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-value-${index}`)?.text)).toEqual(["0%", "100%", "50%"]);
  });

  it("creates centered proportional funnel bars with labels inside the canvas", () => {
    const design = createSocialCardDesign({ ...input([
      { label: "First", value: 0 },
      { label: "Second", value: 100 },
      { label: "Third", value: 50 },
    ]), chartType: "funnel" });
    const trackWidth = 1080 * 0.76;
    const tracks = [0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-funnel-track-${index}`)!);
    const bars = [0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-funnel-bar-${index}`)!);
    expect(tracks).toHaveLength(3);
    expect(tracks.every((track) => track.width === trackWidth && track.x === 540)).toBe(true);
    expect(bars[0].width).toBe(0);
    expect(bars[1].width).toBeCloseTo(trackWidth);
    expect(bars[2].width).toBeCloseTo(trackWidth / 2);
    expect(bars.map((bar) => bar.x)).toEqual([540, 540, 540]);
    expect(bars.map((bar) => bar.y)).toEqual([1560, 1680, 1800]);
    const labels = [0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-label-${index}`)!);
    expect(labels.map((label) => label.text)).toEqual(["First", "Second", "Third"]);
    expect(labels.map((label) => label.y)).toEqual([1618, 1738, 1858]);
    expect(labels[2].y + labels[2].height / 2).toBeLessThanOrEqual(design.height);
    const tagline = design.elements.find((element) => element.id === "social-tagline")!;
    expect(tracks[0].y - tracks[0].height / 2).toBeGreaterThan(tagline.y + tagline.height / 2);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-bar-"))).toHaveLength(0);
    expect(design.elements.filter((element) => element.id.startsWith("social-chart-line-"))).toHaveLength(0);
    expect([0, 1, 2].map((index) => design.elements.find((element) => element.id === `social-chart-value-${index}`)?.text)).toEqual(["0%", "100%", "50%"]);
  });

  it("rejects invalid chart rows, labels, values and types", () => {
    const validChart = [{ label: "A", value: 10 }, { label: "B", value: 20 }, { label: "C", value: 30 }];
    expect(() => createSocialCardDesign(input(validChart.slice(0, 2)))).toThrow("invalid_social_chart");
    expect(() => createSocialCardDesign(input([{ label: "", value: 10 }, validChart[1], validChart[2]]))).toThrow("invalid_social_chart");
    expect(() => createSocialCardDesign(input([{ label: "x".repeat(13), value: 10 }, validChart[1], validChart[2]]))).toThrow("invalid_social_chart");
    for (const value of [-1, 101, Number.NaN]) {
      expect(() => createSocialCardDesign(input([{ label: "A", value }, validChart[1], validChart[2]]))).toThrow("invalid_social_chart");
    }
    expect(() => createSocialCardDesign({ ...input(validChart), chartType: "pie" as SocialCardInput["chartType"] })).toThrow("invalid_social_chart");
  });
});

describe("infographic CSV import", () => {
  it("parses three CRLF rows and normalizes labels and decimal values", () => {
    expect(parseSocialChartCsv("  Alpha  ,0\r\nBeta,100\r\nGamma,50.5\r\n")).toEqual([
      { label: "Alpha", value: 0 },
      { label: "Beta", value: 100 },
      { label: "Gamma", value: 50.5 },
    ]);
  });

  it("rejects malformed rows, headers, extra columns and invalid values", () => {
    const invalid = [
      "",
      "A,1\nB,2",
      "A,1\nB,2\nC,3\nD,4",
      "label,value\nB,2\nC,3",
      "A,1\nB,\nC,3",
      "A,1\nB,two\nC,3",
      "A,1\nB,2,extra\nC,3",
      "\"A,one\",1\nB,2\nC,3",
      "A,1\nB,-1\nC,3",
      "A,1\nB,101\nC,3",
    ];
    for (const value of invalid) expect(() => parseSocialChartCsv(value)).toThrow("invalid_social_chart");
  });
});
