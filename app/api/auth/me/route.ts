import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/server/session";
import { sanitizeUser } from "@/lib/server/http";

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({ user: user ? sanitizeUser(user) : null });
}
