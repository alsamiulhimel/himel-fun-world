import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { verifyPassword } from "@/lib/server/password";
import { attachSession, createSession } from "@/lib/server/session";
import { errorResponse, sanitizeUser } from "@/lib/server/http";
import { isRecord, normalizeEmail, validateEmail } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("invalid_json");
  }
  if (!isRecord(body)) return errorResponse("invalid_json");
  const email = normalizeEmail(typeof body.email === "string" ? body.email : "");
  const emailCheck = validateEmail(email);
  if (!emailCheck.success || typeof body.password !== "string") return errorResponse("invalid_credentials", 401);
  const user = await db.user.findUnique({ where: { email } });
  if (!user || !await verifyPassword(body.password, user.passwordHash)) return errorResponse("invalid_credentials", 401);
  const session = await createSession(user.id);
  const response = NextResponse.json({ user: sanitizeUser(user) });
  attachSession(response, session.token, session.expiresAt);
  return response;
}
