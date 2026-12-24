import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { getCurrentUser } from "@/lib/server/session";
import { errorResponse } from "@/lib/server/http";
import { validateAsset } from "@/lib/validation";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const assets = await db.asset.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ assets });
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
  const assetCheck = validateAsset(body);
  if (!assetCheck.success) return errorResponse(assetCheck.error);
  const input = body as { name: string; type: string; data: string };
  const asset = await db.asset.create({
    data: { userId: user.id, name: input.name.trim(), type: input.type, data: input.data },
  });
  return NextResponse.json({ asset }, { status: 201 });
}
