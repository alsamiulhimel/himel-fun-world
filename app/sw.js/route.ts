import { publicSitePaths } from "@/lib/seo";
import { createServiceWorkerSource } from "@/lib/service-worker";
import { templates } from "@/lib/templates";

export function GET() {
  const source = createServiceWorkerSource(publicSitePaths(templates.map((template) => template.id)));
  return new Response(source, {
    headers: {
      "Content-Type": "text/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Service-Worker-Allowed": "/",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
