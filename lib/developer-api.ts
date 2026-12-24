import type { LocalizedText, PosterDesign, PosterTemplate } from "@/lib/design";
import { categories, getTemplate, templates } from "@/lib/templates";

export const DEVELOPER_API_HEADERS = {
  "Cache-Control": "public, max-age=300, stale-while-revalidate=86400",
  "X-Content-Type-Options": "nosniff",
} as const;

export type PublicTemplateSummary = {
  id: string;
  category: string;
  title: LocalizedText;
  description: LocalizedText;
  premium: boolean;
  popular: boolean;
  width: number;
  height: number;
};

export function publicTemplateSummary(template: PosterTemplate): PublicTemplateSummary {
  return {
    id: template.id,
    category: template.category,
    title: template.title,
    description: template.description,
    premium: template.premium,
    popular: template.popular,
    width: template.design.width,
    height: template.design.height,
  };
}

export function listPublicTemplates(category: string | null) {
  const normalized = category === null ? "all" : category;
  if (!categories.some((item) => item.id === normalized)) throw new Error("invalid_category");
  const filtered = normalized === "all" ? templates : templates.filter((template) => template.category === normalized);
  return { category: normalized, items: filtered.map(publicTemplateSummary) };
}

export function publicTemplateDetail(id: string): PublicTemplateSummary & { design: PosterDesign } {
  const template = getTemplate(id);
  if (!template) throw new Error("template_not_found");
  return { ...publicTemplateSummary(template), design: template.design };
}

export function developerApiError(code: "invalid_category" | "template_not_found", status: 400 | 404): Response {
  const message = code === "invalid_category" ? "Choose a valid template category" : "Template not found";
  return Response.json({ error: { code, message } }, { status, headers: DEVELOPER_API_HEADERS });
}
