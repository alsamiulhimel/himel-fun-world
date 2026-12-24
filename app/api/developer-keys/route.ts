import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/http";
import { generateDeveloperKey, MAX_ACTIVE_DEVELOPER_KEYS, serializeDeveloperKey } from "@/lib/server/developer-keys";
import { getCurrentUser } from "@/lib/server/session";
import { isRecord, validateDeveloperKeyName } from "@/lib/validation";

export const dynamic = "force-dynamic";
const NO_STORE = { "Cache-Control": "private, no-store" };

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const keys = await db.developerKey.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ developerKeys: keys.map(serializeDeveloperKey) }, { headers: NO_STORE });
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
  const nameCheck = validateDeveloperKeyName(body.name);
  if (!nameCheck.success) return errorResponse(nameCheck.error);
  const activeKeys = await db.developerKey.count({ where: { userId: user.id, revokedAt: null } });
  if (activeKeys >= MAX_ACTIVE_DEVELOPER_KEYS) return errorResponse("developer_key_limit");
  const generated = generateDeveloperKey();
  const developerKey = await db.developerKey.create({
    data: { name: (body.name as string).trim(), prefix: generated.prefix, keyHash: generated.keyHash, userId: user.id },
  });
  return NextResponse.json({ developerKey: serializeDeveloperKey(developerKey), key: generated.key }, { status: 201, headers: NO_STORE });
}
