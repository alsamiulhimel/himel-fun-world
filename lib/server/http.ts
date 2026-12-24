import { NextResponse } from "next/server";

export function errorResponse(error: string, status = 400): NextResponse {
  return NextResponse.json({ error }, { status });
}

export function sanitizeUser<T extends { id: string; email: string; name: string; role: string }>(user: T) {
  return { id: user.id, email: user.email, name: user.name, role: user.role };
}
