import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/http";
import { getCurrentUser } from "@/lib/server/session";

export const dynamic = "force-dynamic";
const NO_STORE = { "Cache-Control": "private, no-store" };

type Context = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const { id } = await context.params;
  const existing = await db.developerKey.findFirst({ where: { id, userId: user.id } });
  if (!existing) return errorResponse("developer_key_not_found", 404);
  if (existing.revokedAt) return NextResponse.json({ success: true, revokedAt: existing.revokedAt }, { headers: NO_STORE });
  const revoked = await db.developerKey.update({ where: { id: existing.id }, data: { revokedAt: new Date() } });
  return NextResponse.json({ success: true, revokedAt: revoked.revokedAt }, { headers: NO_STORE });
}
