import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PosterEditor } from "@/components/poster-editor";
import { getTemplate, templates } from "@/lib/templates";
import { editorAlternates, serializeJsonLd, siteOrigin, templateJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return templates.map((template) => ({ templateId: template.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ templateId: string }> }): Promise<Metadata> {
  const { templateId } = await params;
  const template = getTemplate(templateId);
  if (!template) return { title: "Template · Himel Fun World" };
  return {
    title: `${template.title.en} · Himel Fun World`,
    description: `${template.description.en} Customize this 1080×1080 poster with PNG/JPG and native Print / Save PDF export.`,
    alternates: editorAlternates(template.id),
  };
}

export default async function EditorPage({ params, searchParams }: { params: Promise<{ templateId: string }>; searchParams: Promise<{ project?: string }> }) {
  const [{ templateId }, query] = await Promise.all([params, searchParams]);
  const template = getTemplate(templateId);
  if (!template) notFound();
  const structuredData = serializeJsonLd(templateJsonLd(template, siteOrigin(process.env.APP_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL)));
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} /><PosterEditor template={template} initialProjectId={query.project} /></>;
}
