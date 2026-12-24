import { DEVELOPER_API_HEADERS, developerApiError, listPublicTemplates } from "@/lib/developer-api";

export const dynamic = "force-dynamic";

export function GET(request: Request): Response {
  const category = new URL(request.url).searchParams.get("category");
  try {
    const result = listPublicTemplates(category);
    return Response.json({ data: result.items, meta: { count: result.items.length, category: result.category } }, { headers: DEVELOPER_API_HEADERS });
  } catch {
    return developerApiError("invalid_category", 400);
  }
}
