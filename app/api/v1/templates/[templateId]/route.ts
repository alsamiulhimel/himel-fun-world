import { DEVELOPER_API_HEADERS, developerApiError, publicTemplateDetail } from "@/lib/developer-api";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ templateId: string }> }): Promise<Response> {
  const { templateId } = await params;
  try {
    return Response.json({ data: publicTemplateDetail(templateId) }, { headers: DEVELOPER_API_HEADERS });
  } catch {
    return developerApiError("template_not_found", 404);
  }
}
