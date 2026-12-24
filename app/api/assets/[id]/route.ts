import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { getCurrentUser } from "@/lib/server/session";
import { errorResponse } from "@/lib/server/http";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const { id } = await context.params;
  const asset = await db.asset.findFirst({ where: { id, userId: user.id } });
  if (!asset) return errorResponse("asset_not_found", 404);
  return NextResponse.json({ asset });
}

export async function DELETE(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const { id } = await context.params;
  const existing = await db.asset.findFirst({ where: { id, userId: user.id }, select: { id: true } });
  if (!existing) return errorResponse("asset_not_found", 404);
  await db.asset.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
