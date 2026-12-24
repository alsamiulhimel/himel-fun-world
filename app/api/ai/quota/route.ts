import { NextResponse } from "next/server";
import { aiMonthKey, aiQuotaStatus } from "@/lib/ai-quota";
import { db } from "@/lib/server/db";
import { errorResponse } from "@/lib/server/http";
import { getCurrentUser } from "@/lib/server/session";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return errorResponse("unauthorized", 401);
  const now = new Date();
  const quota = await db.aiQuota.findUnique({
    where: { userId_month: { userId: user.id, month: aiMonthKey(now) } },
  });
  return NextResponse.json({ quota: aiQuotaStatus(quota?.used ?? 0, now) });
}
