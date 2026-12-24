"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

export function DevelopersView() {
  const { t } = useLanguage();
  return (
    <main className="simple-page developers-page">
      <div className="page-heading"><div><span className="eyebrow">API v1</span><h1>{t("developersTitle")}</h1><p>{t("developersDescription")}</p></div></div>
      <p className="tool-note developer-readonly-note">{t("developerReadonlyNote")}</p>
      <Link className="button developer-key-manager-link" href="/developers/keys">{t("developerKeyManageLink")} →</Link>
      <div className="developer-endpoints">
        <section className="developer-endpoint">
          <span>GET</span><h2><code>/api/v1/templates</code></h2>
          <p>{t("developerListEndpointDesc")}</p>
          <a href="/api/v1/templates">{t("developerOpenEndpoint")} →</a>
        </section>
        <section className="developer-endpoint">
          <span>GET</span><h2><code>/api/v1/templates?category=eid</code></h2>
          <p>{t("developerCategoryFilterDesc")}</p>
          <a href="/api/v1/templates?category=eid">{t("developerOpenEndpoint")} →</a>
        </section>
        <section className="developer-endpoint">
          <span>GET</span><h2><code>/api/v1/templates/funny-face</code></h2>
          <p>{t("developerDetailEndpointDesc")}</p>
          <a href="/api/v1/templates/funny-face">{t("developerOpenEndpoint")} →</a>
        </section>
        <section className="developer-endpoint">
          <span>GET / POST</span><h2><code>/api/v1/projects</code></h2>
          <p>{t("developerProjectsEndpointDesc")}</p>
        </section>
      </div>
      <section className="developer-endpoint developer-example">
        <h2>{t("developerExampleTitle")}</h2>
        <pre><code>{`fetch("/api/v1/projects", {\n  headers: { Authorization: "Bearer " + DEVELOPER_KEY }\n})\n  .then((response) => response.json())\n  .then(({ projects }) => console.log(projects));`}</code></pre>
      </section>
      <section className="developer-endpoint">
        <h2>{t("developerErrorsTitle")}</h2>
        <p>{t("developerErrorsDescription")}</p>
        <pre><code>{`400 { "error": { "code": "invalid_category" } }\n404 { "error": { "code": "template_not_found" } }\n401 { "error": "invalid_developer_key" }`}</code></pre>
      </section>
    </main>
  );
}
