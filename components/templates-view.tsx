"use client";

import { TemplateGallery } from "@/components/template-gallery";
import { useLanguage } from "@/components/language-provider";

export function TemplatesView() {
  const { t } = useLanguage();
  return <main className="simple-page"><div className="page-heading"><div><span className="eyebrow">18 designs · 19 filters</span><h1>{t("templates")}</h1><p>{t("heroText")}</p></div></div><TemplateGallery /></main>;
}
