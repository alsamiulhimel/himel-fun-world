import { templates } from "@/lib/templates";

export function filterInspirationTemplates(category: string) {
  if (category === "all") return templates;
  return templates.filter((template) => template.category === category);
}
