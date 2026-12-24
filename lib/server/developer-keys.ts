import { createHash, randomBytes } from "node:crypto";
import type { DeveloperKey, User } from "@prisma/client";
import { db } from "@/lib/server/db";

export const DEVELOPER_KEY_PREFIX = "hfw_sk_";
export const MAX_ACTIVE_DEVELOPER_KEYS = 10;

export function hashDeveloperKey(key: string): string {
  return createHash("sha256").update(key).digest("hex");
}

export function generateDeveloperKey(): { key: string; keyHash: string; prefix: string } {
  const key = `${DEVELOPER_KEY_PREFIX}${randomBytes(32).toString("base64url")}`;
  return { key, keyHash: hashDeveloperKey(key), prefix: key.slice(0, 15) };
}

export function readDeveloperKey(request: Request): string | null {
  const match = /^Bearer (hfw_sk_[A-Za-z0-9_-]{43})$/.exec(request.headers.get("authorization") ?? "");
  return match?.[1] ?? null;
}

export async function authenticateDeveloperKey(request: Request): Promise<User | null> {
  const key = readDeveloperKey(request);
  if (!key) return null;
  const developerKey = await db.developerKey.findUnique({ where: { keyHash: hashDeveloperKey(key) }, include: { user: true } });
  if (!developerKey || developerKey.revokedAt) return null;
  await db.developerKey.update({ where: { id: developerKey.id }, data: { lastUsedAt: new Date() } });
  return developerKey.user;
}

export function serializeDeveloperKey(key: DeveloperKey) {
  return {
    id: key.id,
    name: key.name,
    prefix: key.prefix,
    createdAt: key.createdAt,
    lastUsedAt: key.lastUsedAt,
    revokedAt: key.revokedAt,
  };
}
