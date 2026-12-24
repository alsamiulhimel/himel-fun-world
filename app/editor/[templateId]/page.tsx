import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PosterEditor } from "@/components/poster-editor";
import { getTemplate, templates } from "@/lib/templates";

export function generateStaticParams() {
  return templates.map((template) => ({ templateId: template.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ templateId: string }> }): Promise<Metadata> {
  const { templateId } = await params;
  const template = getTemplate(templateId);
  return { title: template ? `${template.title.en} · Himel Fun World` : "Template · Himel Fun World" };
}

export default async function EditorPage({ params, searchParams }: { params: Promise<{ templateId: string }>; searchParams: Promise<{ project?: string }> }) {
  const [{ templateId }, query] = await Promise.all([params, searchParams]);
  const template = getTemplate(templateId);
  if (!template) notFound();
  return <PosterEditor template={template} initialProjectId={query.project} />;
}
