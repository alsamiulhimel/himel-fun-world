import type { PosterDesign, PosterElement } from "@/lib/design";
import { MEME_COLORS } from "@/lib/meme";

export const SOCIAL_PRESETS = [
  { id: "facebook-profile", width: 1080, height: 1080, name: { en: "Facebook profile · 1080×1080", bn: "ফেসবুক প্রোফাইল · 1080×1080" } },
  { id: "facebook-cover", width: 1640, height: 624, name: { en: "Facebook cover · 1640×624", bn: "ফেসবুক কভার · 1640×624" } },
  { id: "facebook-post", width: 1200, height: 630, name: { en: "Facebook post · 1200×630", bn: "ফেসবুক পোস্ট · 1200×630" } },
  { id: "youtube-profile", width: 1080, height: 1080, name: { en: "YouTube profile · 1080×1080", bn: "ইউটিউব প্রোফাইল · 1080×1080" } },
  { id: "youtube-cover", width: 2560, height: 1440, name: { en: "YouTube cover · 2560×1440", bn: "ইউটিউব কভার · 2560×1440" } },
  { id: "youtube-thumbnail", width: 1280, height: 720, name: { en: "YouTube thumbnail · 1280×720", bn: "ইউটিউব থাম্বনেইল · 1280×720" } },
  { id: "book-cover", width: 1600, height: 2560, name: { en: "Book cover · 1600×2560", bn: "বইয়ের প্রচ্ছদ · 1600×2560" } },
  { id: "invitation-card", width: 1080, height: 1350, name: { en: "Invitation card · 1080×1350", bn: "আমন্ত্রণপত্র · 1080×1350" } },
  { id: "eid-card", width: 1080, height: 1350, name: { en: "Eid card · 1080×1350", bn: "ঈদের কার্ড · 1080×1350" } },
  { id: "ramadan-card", width: 1080, height: 1350, name: { en: "Ramadan card · 1080×1350", bn: "রমজানের কার্ড · 1080×1350" } },
  { id: "t-shirt", width: 1200, height: 1600, name: { en: "T-shirt design · 1200×1600", bn: "টি-শার্ট ডিজাইন · 1200×1600" } },
  { id: "slide", width: 1920, height: 1080, name: { en: "Slide · 1920×1080", bn: "স্লাইড · 1920×1080" } },
  { id: "infographic", width: 1080, height: 1920, name: { en: "Infographic · 1080×1920", bn: "ইনফোগ্রাফিক · 1080×1920" } },
  { id: "stream-overlay", width: 1920, height: 1080, name: { en: "Stream overlay · 1920×1080", bn: "স্ট্রিম ওভারলে · 1920×1080" } },
  { id: "certificate", width: 1754, height: 1240, name: { en: "Certificate · 1754×1240", bn: "সার্টিফিকেট · 1754×1240" } },
  { id: "cv", width: 1240, height: 1754, name: { en: "CV · A4 portrait 1240×1754", bn: "সিভি · A4 পোর্ট্রেইট 1240×1754" } },
] as const;
export const SOCIAL_EMOJIS = ["😎", "🎨", "💼", "🚀", "😂", "🌟", "😱", "💍", "🌙", "🕌", "👕", "🔴"] as const;

export type SocialPresetId = (typeof SOCIAL_PRESETS)[number]["id"];
export type SocialChartDatum = { label: string; value: number };
export type SocialChartType = "bar" | "line" | "horizontal-bar" | "lollipop" | "dot" | "step" | "combo" | "funnel";
export const DEFAULT_SOCIAL_CHART = [
  { label: "A", value: 65 },
  { label: "B", value: 45 },
  { label: "C", value: 80 },
] as const satisfies readonly SocialChartDatum[];
export type SocialCardInput = { title: string; tagline: string; presetId: string; emoji: string; colorId: string; details?: string; skills?: string; skillsLabel?: string; experience?: string; experienceLabel?: string; education?: string; educationLabel?: string; chart?: readonly SocialChartDatum[]; chartType?: SocialChartType };

function normalizedText(value: string, maximum: number, required: boolean): string {
  const text = value.trim().replace(/[ \t]+/g, " ");
  if ((required && !text) || Array.from(text).length > maximum) throw new Error(required ? "invalid_social_title" : "invalid_social_tagline");
  return text;
}

function normalizedDetails(value: string | undefined): string {
  const text = (value ?? "").trim().replace(/[ \t]+/g, " ");
  if (Array.from(text).length > 160) throw new Error("invalid_social_details");
  return text;
}

export function normalizeCvSkills(value: string | undefined): string[] {
  const text = (value ?? "").trim();
  if (Array.from(text).length > 200) throw new Error("invalid_cv_skills");
  const skills = text.split(/[,\n]/).map((skill) => skill.trim().replace(/[ \t]+/g, " ")).filter(Boolean);
  if (skills.length > 5 || skills.some((skill) => Array.from(skill).length > 40)) throw new Error("invalid_cv_skills");
  return skills;
}

export function normalizeCvExperience(value: string | undefined): string[] {
  const text = (value ?? "").trim();
  if (Array.from(text).length > 180) throw new Error("invalid_cv_experience");
  const entries = text.split(/\r?\n/).map((entry) => entry.trim().replace(/[ \t]+/g, " ")).filter(Boolean);
  if (entries.length > 3 || entries.some((entry) => Array.from(entry).length > 60)) throw new Error("invalid_cv_experience");
  return entries;
}

export function normalizeCvEducation(value: string | undefined): string[] {
  const text = (value ?? "").trim();
  if (Array.from(text).length > 120) throw new Error("invalid_cv_education");
  const entries = text.split(/\r?\n/).map((entry) => entry.trim().replace(/[ \t]+/g, " ")).filter(Boolean);
  if (entries.length > 2 || entries.some((entry) => Array.from(entry).length > 60)) throw new Error("invalid_cv_education");
  return entries;
}

export function normalizeSocialChart(chart: readonly SocialChartDatum[] | undefined): SocialChartDatum[] {
  const data = chart ?? DEFAULT_SOCIAL_CHART;
  if (data.length !== 3) throw new Error("invalid_social_chart");
  const normalized = data.map((datum) => ({
    label: datum.label.trim().replace(/[ \t]+/g, " "),
    value: datum.value,
  }));
  if (normalized.some((datum) => !datum.label || Array.from(datum.label).length > 12 || !Number.isFinite(datum.value) || datum.value < 0 || datum.value > 100)) {
    throw new Error("invalid_social_chart");
  }
  return normalized;
}

export function parseSocialChartCsv(value: string): SocialChartDatum[] {
  const source = value.trim();
  const rows = source ? source.split(/\r?\n/) : [];
  if (rows.length !== 3) throw new Error("invalid_social_chart");
  const chart = rows.map((row) => {
    const cells = row.split(",");
    if (cells.length !== 2 || !cells[0].trim() || !/^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(cells[1].trim())) {
      throw new Error("invalid_social_chart");
    }
    return { label: cells[0], value: Number(cells[1]) };
  });
  return normalizeSocialChart(chart);
}

function createInfographicChart(chart: readonly SocialChartDatum[] | undefined, width: number, accent: string, chartType: SocialChartType): PosterElement[] {
  const normalized = normalizeSocialChart(chart);
  const baselineY = 1750;
  const maximumBarHeight = 260;
  const baseline: PosterElement = { id: "social-chart-baseline", type: "shape", x: width / 2, y: baselineY, width: width * 0.84, height: 4, rotation: 0, backgroundColor: "#ffffff", borderRadius: 2, opacity: 0.45 };
  if (chartType === "funnel") {
    const trackWidth = width * 0.76;
    return normalized.flatMap((datum, index): PosterElement[] => {
      const y = 1560 + index * 120;
      const barWidth = trackWidth * datum.value / 100;
      return [
        { id: `social-chart-funnel-track-${index}`, type: "shape", x: width / 2, y, width: trackWidth, height: 64, rotation: 0, backgroundColor: "#ffffff", borderRadius: 12, opacity: 0.2 },
        { id: `social-chart-funnel-bar-${index}`, type: "shape", x: width / 2, y, width: barWidth, height: 64, rotation: 0, backgroundColor: accent, borderRadius: Math.min(12, barWidth / 2), opacity: 0.9 },
        { id: `social-chart-value-${index}`, type: "text", x: width * 0.88, y, width: 120, height: 48, rotation: 0, text: `${datum.value}%`, fontSize: 28, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: "#ffffff", align: "right" },
        { id: `social-chart-label-${index}`, type: "text", x: width / 2, y: y + 58, width: width * 0.56, height: 40, rotation: 0, text: datum.label, fontSize: 26, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 700, color: "#ffffff", align: "center" },
      ];
    });
  }
  if (chartType === "horizontal-bar") {
    const trackWidth = width * 0.44;
    const startX = width * 0.38;
    return normalized.flatMap((datum, index): PosterElement[] => {
      const y = 1560 + index * 90;
      const barWidth = trackWidth * datum.value / 100;
      return [
        { id: `social-chart-horizontal-track-${index}`, type: "shape", x: startX + trackWidth / 2, y, width: trackWidth, height: 30, rotation: 0, backgroundColor: "#ffffff", borderRadius: 15, opacity: 0.25 },
        { id: `social-chart-horizontal-bar-${index}`, type: "shape", x: startX + barWidth / 2, y, width: barWidth, height: 30, rotation: 0, backgroundColor: accent, borderRadius: Math.min(15, barWidth / 2), opacity: 0.9 },
        { id: `social-chart-value-${index}`, type: "text", x: width * 0.9, y, width: width * 0.09, height: 48, rotation: 0, text: `${datum.value}%`, fontSize: 28, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: "#ffffff", align: "left" },
        { id: `social-chart-label-${index}`, type: "text", x: width * 0.22, y, width: width * 0.22, height: 48, rotation: 0, text: datum.label, fontSize: 28, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 700, color: "#ffffff", align: "left" },
      ];
    });
  }
  if (chartType === "dot") {
    return [
      baseline,
      ...normalized.flatMap((datum, index): PosterElement[] => {
        const x = width * (0.25 + index * 0.25);
        const pointY = baselineY - datum.value / 100 * maximumBarHeight;
        return [
          { id: `social-chart-dot-${index}`, type: "shape", x, y: pointY, width: 40, height: 40, rotation: 0, backgroundColor: accent, borderRadius: 20, opacity: 1 },
          { id: `social-chart-value-${index}`, type: "text", x, y: pointY - 52, width: width * 0.18, height: 48, rotation: 0, text: `${datum.value}%`, fontSize: 34, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: "#ffffff", align: "center" },
          { id: `social-chart-label-${index}`, type: "text", x, y: 1810, width: width * 0.2, height: 56, rotation: 0, text: datum.label, fontSize: 30, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 700, color: "#ffffff", align: "center" },
        ];
      }),
    ];
  }
  if (chartType === "lollipop") {
    return [
      baseline,
      ...normalized.flatMap((datum, index): PosterElement[] => {
        const x = width * (0.25 + index * 0.25);
        const pointY = baselineY - datum.value / 100 * maximumBarHeight;
        const stemHeight = baselineY - pointY;
        return [
          { id: `social-chart-lollipop-stem-${index}`, type: "shape", x, y: pointY + stemHeight / 2, width: 6, height: stemHeight, rotation: 0, backgroundColor: accent, borderRadius: 3, opacity: 0.45 },
          { id: `social-chart-lollipop-dot-${index}`, type: "shape", x, y: pointY, width: 36, height: 36, rotation: 0, backgroundColor: accent, borderRadius: 18, opacity: 1 },
          { id: `social-chart-value-${index}`, type: "text", x, y: pointY - 48, width: width * 0.18, height: 48, rotation: 0, text: `${datum.value}%`, fontSize: 34, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: "#ffffff", align: "center" },
          { id: `social-chart-label-${index}`, type: "text", x, y: 1810, width: width * 0.2, height: 56, rotation: 0, text: datum.label, fontSize: 30, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 700, color: "#ffffff", align: "center" },
        ];
      }),
    ];
  }
  if (chartType === "step") {
    const points = normalized.map((datum, index) => ({ x: width * (0.25 + index * 0.25), y: baselineY - datum.value / 100 * maximumBarHeight, datum }));
    return [
      baseline,
      ...points.slice(1).flatMap((point, index): PosterElement[] => {
        const previous = points[index];
        return [
          { id: `social-chart-step-horizontal-${index}`, type: "shape", x: (previous.x + point.x) / 2, y: previous.y, width: point.x - previous.x, height: 8, rotation: 0, backgroundColor: accent, borderRadius: 4, opacity: 0.9 },
          { id: `social-chart-step-vertical-${index}`, type: "shape", x: point.x, y: (previous.y + point.y) / 2, width: 8, height: Math.abs(point.y - previous.y), rotation: 0, backgroundColor: accent, borderRadius: 4, opacity: 0.9 },
        ];
      }),
      ...points.flatMap((point, index): PosterElement[] => [
        { id: `social-chart-step-point-${index}`, type: "shape", x: point.x, y: point.y, width: 24, height: 24, rotation: 0, backgroundColor: accent, borderRadius: 12, opacity: 1 },
        { id: `social-chart-value-${index}`, type: "text", x: point.x, y: point.y - 42, width: width * 0.18, height: 48, rotation: 0, text: `${point.datum.value}%`, fontSize: 34, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: "#ffffff", align: "center" },
        { id: `social-chart-label-${index}`, type: "text", x: point.x, y: 1810, width: width * 0.2, height: 56, rotation: 0, text: point.datum.label, fontSize: 30, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 700, color: "#ffffff", align: "center" },
      ]),
    ];
  }
  if (chartType === "combo") {
    const bars = createInfographicChart(normalized, width, accent, "bar");
    const line = createInfographicChart(normalized, width, accent, "line");
    return [
      ...bars,
      ...line.filter((element) => element.id.startsWith("social-chart-line-") || element.id.startsWith("social-chart-point-")),
    ];
  }
  if (chartType === "line") {
    const points = normalized.map((datum, index) => ({ x: width * (0.25 + index * 0.25), y: baselineY - datum.value / 100 * maximumBarHeight, datum }));
    return [
      baseline,
      ...points.slice(1).map((point, index): PosterElement => {
        const previous = points[index];
        const deltaX = point.x - previous.x;
        const deltaY = point.y - previous.y;
        return { id: `social-chart-line-${index}`, type: "shape", x: (previous.x + point.x) / 2, y: (previous.y + point.y) / 2, width: Math.hypot(deltaX, deltaY), height: 8, rotation: Math.atan2(deltaY, deltaX) * 180 / Math.PI, backgroundColor: accent, borderRadius: 4, opacity: 0.9 };
      }),
      ...points.flatMap((point, index): PosterElement[] => [
        { id: `social-chart-point-${index}`, type: "shape", x: point.x, y: point.y, width: 24, height: 24, rotation: 0, backgroundColor: accent, borderRadius: 12, opacity: 1 },
        { id: `social-chart-value-${index}`, type: "text", x: point.x, y: point.y - 42, width: width * 0.18, height: 48, rotation: 0, text: `${point.datum.value}%`, fontSize: 34, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: "#ffffff", align: "center" },
        { id: `social-chart-label-${index}`, type: "text", x: point.x, y: 1810, width: width * 0.2, height: 56, rotation: 0, text: point.datum.label, fontSize: 30, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 700, color: "#ffffff", align: "center" },
      ]),
    ];
  }
  return [
    baseline,
    ...normalized.flatMap((datum, index): PosterElement[] => {
      const barHeight = datum.value / 100 * maximumBarHeight;
      const x = width * (0.25 + index * 0.25);
      return [
        { id: `social-chart-bar-${index}`, type: "shape", x, y: baselineY - barHeight / 2, width: width * 0.14, height: barHeight, rotation: 0, backgroundColor: accent, borderRadius: Math.min(12, barHeight / 2), opacity: 0.9 },
        { id: `social-chart-value-${index}`, type: "text", x, y: baselineY - barHeight - 32, width: width * 0.18, height: 48, rotation: 0, text: `${datum.value}%`, fontSize: 34, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: "#ffffff", align: "center" },
        { id: `social-chart-label-${index}`, type: "text", x, y: 1810, width: width * 0.2, height: 56, rotation: 0, text: datum.label, fontSize: 30, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 700, color: "#ffffff", align: "center" },
      ];
    }),
  ];
}

export function createSocialCardDesign(input: SocialCardInput): PosterDesign {
  const title = normalizedText(input.title, 60, true);
  const tagline = normalizedText(input.tagline, 100, false);
  const details = normalizedDetails(input.details);
  const preset = SOCIAL_PRESETS.find((item) => item.id === input.presetId);
  if (!preset) throw new Error("invalid_social_preset");
  const chartType = input.chartType ?? "bar";
  if (preset.id === "infographic" && chartType !== "bar" && chartType !== "line" && chartType !== "horizontal-bar" && chartType !== "lollipop" && chartType !== "dot" && chartType !== "step" && chartType !== "combo" && chartType !== "funnel") throw new Error("invalid_social_chart");
  if (!SOCIAL_EMOJIS.includes(input.emoji as (typeof SOCIAL_EMOJIS)[number])) throw new Error("invalid_social_emoji");
  const color = MEME_COLORS.find((item) => item.id === input.colorId);
  if (!color) throw new Error("invalid_social_color");
  const { width, height } = preset;
  const minimum = Math.min(width, height);
  const landscape = width > height;
  const cv = preset.id === "cv";
  const skills = cv ? normalizeCvSkills(input.skills) : [];
  const experience = cv ? normalizeCvExperience(input.experience) : [];
  const education = cv ? normalizeCvEducation(input.education) : [];
  const compactCv = cv && education.length > 0;
  const cvLayout = {
    detailsY: compactCv ? 0.5 : 0.52,
    detailsHeight: compactCv ? 200 : 240,
    detailsFontSize: compactCv ? 28 : 30,
    skillsHeadingY: compactCv ? 0.63 : 0.68,
    skillsY: compactCv ? 0.715 : 0.78,
    skillsHeight: compactCv ? 180 : 220,
    skillsFontSize: compactCv ? 26 : 30,
    experienceHeadingY: compactCv ? 0.795 : 0.875,
    experienceY: compactCv ? 0.855 : 0.935,
    experienceHeight: compactCv ? 140 : 150,
    experienceFontSize: compactCv ? 22 : 26,
  };
  const haloSize = minimum * (cv ? 0.28 : landscape ? 0.72 : 0.46);
  const haloX = width * (cv ? 0.82 : landscape ? 0.8 : 0.74);
  const haloY = height * (cv ? 0.16 : landscape ? 0.5 : 0.32);
  const textWidth = width * (cv ? 0.65 : landscape ? 0.58 : 0.84);
  const titleSize = cv ? 64 * (Array.from(title).length > 40 ? 0.75 : 1) : Math.max(36, Math.min(100, minimum * (landscape ? 0.11 : 0.09))) * (Array.from(title).length > 40 ? 0.75 : 1);
  const taglineSize = cv ? 30 : Math.max(22, Math.min(46, minimum * 0.045)) * (Array.from(tagline).length > 70 ? 0.8 : 1);
  const titleY = height * (cv ? 0.3 : landscape ? 0.38 : 0.67);
  const taglineY = titleY + (cv ? 90 : Math.max(50, minimum * 0.16));
  return {
    width,
    height,
    background: { from: color.from, to: color.to, angle: 135, transparent: input.presetId === "stream-overlay" },
    elements: [
      { id: "social-halo", type: "shape", x: haloX, y: haloY, width: haloSize, height: haloSize, rotation: 0, backgroundColor: color.accent, borderRadius: haloSize / 2, opacity: 0.96 },
      { id: "social-emoji", type: "emoji", x: haloX, y: haloY, width: haloSize * 0.7, height: haloSize * 0.7, rotation: -5, text: input.emoji, fontSize: haloSize * 0.55 },
      { id: "social-title", type: "text", x: width * 0.07 + textWidth / 2, y: titleY, width: textWidth, height: titleSize * 2.2, rotation: 0, text: title, fontSize: titleSize, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 900, color: color.accent, align: "left" },
      { id: "social-tagline", type: "text", x: width * 0.07 + textWidth / 2, y: taglineY, width: textWidth, height: taglineSize * 2.2, rotation: 0, text: tagline, fontSize: taglineSize, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 600, color: "#ffffff", align: "left" },
      ...(cv ? [
        { id: "social-cv-divider", type: "shape" as const, x: width / 2, y: height * 0.4, width: width * 0.84, height: 4, rotation: 0, backgroundColor: color.accent, borderRadius: 2, opacity: 0.65 },
        { id: "social-details", type: "text" as const, x: width / 2, y: height * cvLayout.detailsY, width: width * 0.84, height: cvLayout.detailsHeight, rotation: 0, text: details, fontSize: cvLayout.detailsFontSize, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 500, color: "#ffffff", align: "left" as const },
        ...(skills.length > 0 ? [
          { id: "social-cv-skills-heading", type: "text" as const, x: width / 2, y: height * cvLayout.skillsHeadingY, width: width * 0.84, height: 56, rotation: 0, text: input.skillsLabel?.trim() || "Skills", fontSize: 34, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: color.accent, align: "left" as const },
          { id: "social-cv-skills", type: "text" as const, x: width / 2, y: height * cvLayout.skillsY, width: width * 0.84, height: cvLayout.skillsHeight, rotation: 0, text: skills.map((skill) => `• ${skill}`).join("\n"), fontSize: cvLayout.skillsFontSize, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 500, color: "#ffffff", align: "left" as const },
        ] : []),
        ...(experience.length > 0 ? [
          { id: "social-cv-experience-heading", type: "text" as const, x: width / 2, y: height * cvLayout.experienceHeadingY, width: width * 0.84, height: 50, rotation: 0, text: input.experienceLabel?.trim() || "Experience", fontSize: 30, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: color.accent, align: "left" as const },
          { id: "social-cv-experience", type: "text" as const, x: width / 2, y: height * cvLayout.experienceY, width: width * 0.84, height: cvLayout.experienceHeight, rotation: 0, text: experience.map((entry) => `• ${entry}`).join("\n"), fontSize: cvLayout.experienceFontSize, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 500, color: "#ffffff", align: "left" as const },
        ] : []),
        ...(education.length > 0 ? [
          { id: "social-cv-education-heading", type: "text" as const, x: width / 2, y: height * 0.915, width: width * 0.84, height: 44, rotation: 0, text: input.educationLabel?.trim() || "Education", fontSize: 28, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 800, color: color.accent, align: "left" as const },
          { id: "social-cv-education", type: "text" as const, x: width / 2, y: height * 0.96, width: width * 0.84, height: 110, rotation: 0, text: education.map((entry) => `• ${entry}`).join("\n"), fontSize: 22, fontFamily: "Arial, 'Hind Siliguri', sans-serif", fontWeight: 500, color: "#ffffff", align: "left" as const },
        ] : []),
      ] : []),
      ...(preset.id === "infographic" ? createInfographicChart(input.chart, width, color.accent, chartType) : []),
    ],
  };
}
