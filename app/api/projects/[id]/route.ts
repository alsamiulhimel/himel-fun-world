import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/server/db";
import { getCurrentUser } from "@/lib/server/session";
import { errorResponse } from "@/lib/server/http";
import { designFromJson } from "@/lib/design";
import { isRecord, validateProjectName } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const { id } = await context.params;
  const project = await db.project.findFirst({ where: { id, userId: user.id } });
  if (!project) return errorResponse("project_not_found", 404);
  return NextResponse.json({ project });
}

export async function PATCH(request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("invalid_json");
  }
  if (!isRecord(body)) return errorResponse("invalid_json");
  const data: { name?: string; data?: Prisma.InputJsonValue } = {};
  if (body.name !== undefined) {
    const nameCheck = validateProjectName(body.name);
    if (!nameCheck.success) return errorResponse(nameCheck.error);
    data.name = (body.name as string).trim();
  }
  if (body.data !== undefined) {
    const design = designFromJson(body.data);
    if (!design) return errorResponse("invalid_design");
    data.data = design as unknown as Prisma.InputJsonValue;
  }
  if (Object.keys(data).length === 0) return errorResponse("empty_update");
  const existing = await db.project.findFirst({ where: { id, userId: user.id }, select: { id: true } });
  if (!existing) return errorResponse("project_not_found", 404);
  const project = await db.project.update({ where: { id }, data });
  return NextResponse.json({ project });
}

export async function DELETE(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const { id } = await context.params;
  const existing = await db.project.findFirst({ where: { id, userId: user.id }, select: { id: true } });
  if (!existing) return errorResponse("project_not_found", 404);
  await db.project.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
