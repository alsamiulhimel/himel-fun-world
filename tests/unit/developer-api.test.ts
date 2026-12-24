import { describe, expect, it } from "vitest";
import { GET as listEndpoint } from "@/app/api/v1/templates/route";
import { GET as detailEndpoint } from "@/app/api/v1/templates/[templateId]/route";
import { listPublicTemplates, publicTemplateDetail, publicTemplateSummary } from "@/lib/developer-api";
import { templates } from "@/lib/templates";

const detailContext = (templateId: string) => ({ params: Promise.resolve({ templateId }) });

describe("public template representations", () => {
  it("keeps design JSON out of list summaries but includes dimensions", () => {
    const summary = publicTemplateSummary(templates[0]);
    expect(summary).toMatchObject({ id: templates[0].id, width: 1080, height: 1080 });
    expect(summary).not.toHaveProperty("design");
  });

  it("returns the full original catalog and filters valid categories", () => {
    expect(listPublicTemplates(null)).toMatchObject({ category: "all" });
    expect(listPublicTemplates(null).items).toHaveLength(templates.length);
    expect(listPublicTemplates("eid").items.map((item) => item.id)).toEqual(["eid-mubarak"]);
    expect(listPublicTemplates("all").items).toHaveLength(templates.length);
  });

  it.each(["", "unknown", "EID", " all "])("rejects invalid category %j", (category) => {
    expect(() => listPublicTemplates(category)).toThrow("invalid_category");
  });

  it("includes design only in a valid detail representation", () => {
    expect(publicTemplateDetail(templates[0].id).design).toEqual(templates[0].design);
    expect(() => publicTemplateDetail("missing")).toThrow("template_not_found");
  });
});

describe("versioned public API routes", () => {
  it("serves the catalog without authentication or private fields", async () => {
    const response = listEndpoint(new Request("http://127.0.0.1/api/v1/templates"));
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("public");
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    const body = await response.json();
    expect(body.meta).toEqual({ count: templates.length, category: "all" });
    expect(body.data).toHaveLength(templates.length);
    expect(body.data[0]).not.toHaveProperty("design");
    expect(JSON.stringify(body)).not.toContain("passwordHash");
  });

  it("serves filtered lists and stable validation errors", async () => {
    const filtered = await listEndpoint(new Request("http://127.0.0.1/api/v1/templates?category=eid")).json();
    expect(filtered.meta).toEqual({ count: 1, category: "eid" });
    expect(filtered.data[0].id).toBe("eid-mubarak");
    const invalid = listEndpoint(new Request("http://127.0.0.1/api/v1/templates?category=nope"));
    expect(invalid.status).toBe(400);
    expect(await invalid.json()).toEqual({ error: { code: "invalid_category", message: "Choose a valid template category" } });
  });

  it("serves template details and a stable not-found error", async () => {
    const response = await detailEndpoint(new Request("http://127.0.0.1"), detailContext(templates[0].id));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data.id).toBe(templates[0].id);
    expect(body.data.design.elements.length).toBeGreaterThan(0);
    const missing = await detailEndpoint(new Request("http://127.0.0.1"), detailContext("missing"));
    expect(missing.status).toBe(404);
    expect(await missing.json()).toEqual({ error: { code: "template_not_found", message: "Template not found" } });
  });
});
