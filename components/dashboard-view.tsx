"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Poster } from "@/components/poster";
import { useLanguage } from "@/components/language-provider";
import { designFromJson } from "@/lib/design";

type Project = { id: string; name: string; templateId: string; data: unknown; updatedAt: string };

export function DashboardView() {
  const { t } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  const load = useCallback(() => {
    fetch("/api/projects").then(async (response) => {
      if (response.status === 401) {
        setUnauthorized(true);
        return;
      }
      const data = await response.json() as { projects: Project[] };
      setProjects(data.projects);
    }).catch(() => setUnauthorized(false)).finally(() => setLoading(false));
  }, []);

  useEffect(load, [load]);

  async function remove(id: string) {
    const response = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (response.ok) setProjects((current) => current.filter((project) => project.id !== id));
  }

  if (loading) return <main className="simple-page"><p>{t("loading")}</p></main>;
  if (unauthorized) return <main className="simple-page"><section className="empty-state"><h1>{t("myDesigns")}</h1><p>{t("authRequired")}</p><Link className="button" href="/login">{t("login")}</Link></section></main>;

  return (
    <main className="simple-page">
      <div className="page-heading"><div><span className="eyebrow">{t("dashboard")}</span><h1>{t("myDesigns")}</h1></div><Link className="button" href="/templates">＋ {t("templates")}</Link></div>
      {projects.length === 0 ? <div className="empty-state"><span>🎨</span><h2>{t("noDesigns")}</h2><Link href="/templates">{t("startCreating")} →</Link></div> : <div className="template-grid dashboard-grid">
        {projects.map((project) => {
          const design = designFromJson(project.data);
          return <article className="template-card" key={project.id}>
            {design && <Link href={`/editor/${project.templateId}?project=${project.id}`}><Poster design={design} /></Link>}
            <div className="template-info"><div><h3>{project.name}</h3><p>{new Date(project.updatedAt).toLocaleDateString()}</p></div></div>
            <div className="dashboard-card-actions"><Link className="button button-small button-secondary" href={`/editor/${project.templateId}?project=${project.id}`}>{t("open")}</Link><button className="danger-button" type="button" onClick={() => remove(project.id)}>{t("delete")}</button></div>
          </article>;
        })}
      </div>}
    </main>
  );
}
