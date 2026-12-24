import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { getCurrentUser } from "@/lib/server/session";
import { errorResponse } from "@/lib/server/http";
import { getTemplate } from "@/lib/templates";

type Context = { params: Promise<{ templateId: string }> };

export async function PUT(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const { templateId } = await context.params;
  if (!getTemplate(templateId)) return errorResponse("template_not_found", 404);
  const favorite = await db.favorite.upsert({
    where: { userId_templateId: { userId: user.id, templateId } },
    create: { userId: user.id, templateId },
    update: {},
  });
  return NextResponse.json({ favorite });
}

export async function DELETE(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const { templateId } = await context.params;
  await db.favorite.deleteMany({ where: { userId: user.id, templateId } });
  return NextResponse.json({ success: true });
}
