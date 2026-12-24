import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { hashPassword } from "@/lib/server/password";
import { attachSession, createSession } from "@/lib/server/session";
import { errorResponse, sanitizeUser } from "@/lib/server/http";
import { isRecord, normalizeEmail, validateEmail, validateName, validatePassword } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("invalid_json");
  }
  if (!isRecord(body)) return errorResponse("invalid_json");
  const email = normalizeEmail(typeof body.email === "string" ? body.email : "");
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const emailCheck = validateEmail(email);
  const nameCheck = validateName(name);
  const passwordCheck = validatePassword(body.password);
  if (!emailCheck.success) return errorResponse(emailCheck.error);
  if (!nameCheck.success) return errorResponse(nameCheck.error);
  if (!passwordCheck.success) return errorResponse(passwordCheck.error);
  const existing = await db.user.findUnique({ where: { email } });
  if (existing) return errorResponse("email_exists", 409);
  const passwordHash = await hashPassword(body.password as string);
  const user = await db.user.create({ data: { email, name, passwordHash } });
  const session = await createSession(user.id);
  const response = NextResponse.json({ user: sanitizeUser(user) }, { status: 201 });
  attachSession(response, session.token, session.expiresAt);
  return response;
}
