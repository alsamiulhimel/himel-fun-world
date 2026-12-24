import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/http";
import { authenticateDeveloperKey } from "@/lib/server/developer-keys";
import { designFromJson } from "@/lib/design";
import { getTemplate } from "@/lib/templates";
import { isRecord, validateProjectName, validateTemplateId } from "@/lib/validation";

export const dynamic = "force-dynamic";
const NO_STORE = { "Cache-Control": "private, no-store" };

export async function GET(request: Request) {
  const user = await authenticateDeveloperKey(request);
  if (!user) return errorResponse("invalid_developer_key", 401);
  const projects = await db.project.findMany({ where: { userId: user.id }, orderBy: { updatedAt: "desc" } });
  return NextResponse.json({ projects }, { headers: NO_STORE });
}

export async function POST(request: Request) {
  const user = await authenticateDeveloperKey(request);
  if (!user) return errorResponse("invalid_developer_key", 401);
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("invalid_json");
  }
  if (!isRecord(body)) return errorResponse("invalid_json");
  const nameCheck = validateProjectName(body.name);
  const templateCheck = validateTemplateId(body.templateId);
  if (!nameCheck.success) return errorResponse(nameCheck.error);
  if (!templateCheck.success) return errorResponse(templateCheck.error);
  if (!getTemplate(body.templateId as string)) return errorResponse("template_not_found", 404);
  const design = designFromJson(body.data);
  if (!design) return errorResponse("invalid_design");
  const project = await db.project.create({
    data: {
      userId: user.id,
      name: (body.name as string).trim(),
      templateId: body.templateId as string,
      data: design as unknown as Prisma.InputJsonValue,
    },
  });
  return NextResponse.json({ project }, { status: 201, headers: NO_STORE });
}
