import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { getCurrentUser } from "@/lib/server/session";
import { errorResponse } from "@/lib/server/http";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const favorites = await db.favorite.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ favorites });
}
