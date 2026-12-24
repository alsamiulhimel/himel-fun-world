import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { getCurrentUser } from "@/lib/server/session";
import { errorResponse } from "@/lib/server/http";
import { getTemplate } from "@/lib/templates";
import { isRecord, validateDownloadFormat, validateTemplateId } from "@/lib/validation";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const downloads = await db.download.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ downloads });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("invalid_json");
  }
  if (!isRecord(body)) return errorResponse("invalid_json");
  const templateCheck = validateTemplateId(body.templateId);
  const formatCheck = validateDownloadFormat(body.format);
  if (!templateCheck.success) return errorResponse(templateCheck.error);
  if (!formatCheck.success) return errorResponse(formatCheck.error);
  if (!getTemplate(body.templateId as string)) return errorResponse("template_not_found", 404);
  const download = await db.download.create({
    data: { userId: user.id, templateId: body.templateId as string, format: body.format as string },
  });
  return NextResponse.json({ download }, { status: 201 });
}
