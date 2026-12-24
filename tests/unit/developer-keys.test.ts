import { beforeEach, describe, expect, it, vi } from "vitest";
import { templates } from "@/lib/templates";

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  keyFindUnique: vi.fn(),
  keyFindMany: vi.fn(),
  keyFindFirst: vi.fn(),
  keyCount: vi.fn(),
  keyCreate: vi.fn(),
  keyUpdate: vi.fn(),
  projectFindMany: vi.fn(),
  projectCreate: vi.fn(),
}));

vi.mock("@/lib/server/db", () => ({
  db: {
    developerKey: {
      findUnique: mocks.keyFindUnique,
      findMany: mocks.keyFindMany,
      findFirst: mocks.keyFindFirst,
      count: mocks.keyCount,
      create: mocks.keyCreate,
      update: mocks.keyUpdate,
    },
    project: { findMany: mocks.projectFindMany, create: mocks.projectCreate },
  },
}));

vi.mock("@/lib/server/session", () => ({ getCurrentUser: mocks.getCurrentUser }));

import { authenticateDeveloperKey, generateDeveloperKey, hashDeveloperKey, readDeveloperKey } from "@/lib/server/developer-keys";
import { GET as listKeys, POST as createKey } from "@/app/api/developer-keys/route";
import { DELETE as revokeKey } from "@/app/api/developer-keys/[id]/route";
import { GET as listProjects, POST as createProject } from "@/app/api/v1/projects/route";

const user = { id: "user-1", email: "user@example.com", name: "Test User", role: "USER", passwordHash: "hash", createdAt: new Date(), updatedAt: new Date() };
const now = new Date("2026-01-01T00:00:00.000Z");
const keyRecord = { id: "key-1", name: "CI", prefix: "hfw_sk_abcdefgh", keyHash: "stored-hash", userId: user.id, createdAt: now, lastUsedAt: null, revokedAt: null, user };
const validKey = `hfw_sk_${"a".repeat(43)}`;

function request(url: string, options: { key?: string; body?: unknown; method?: string } = {}): Request {
  const headers = new Headers();
  if (options.key) headers.set("authorization", `Bearer ${options.key}`);
  if (options.body !== undefined) headers.set("content-type", "application/json");
  return new Request(`http://127.0.0.1${url}`, {
    method: options.method ?? (options.body === undefined ? "GET" : "POST"),
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.getCurrentUser.mockResolvedValue(user);
  mocks.keyFindUnique.mockResolvedValue(keyRecord);
  mocks.keyFindMany.mockResolvedValue([keyRecord]);
  mocks.keyFindFirst.mockResolvedValue(keyRecord);
  mocks.keyCount.mockResolvedValue(0);
  mocks.keyCreate.mockImplementation(({ data }) => Promise.resolve({ ...keyRecord, ...data }));
  mocks.keyUpdate.mockImplementation(({ data }) => Promise.resolve({ ...keyRecord, ...data }));
  mocks.projectFindMany.mockResolvedValue([]);
  mocks.projectCreate.mockResolvedValue({ id: "project-1" });
});

describe("developer key generation and parsing", () => {
  it("generates high-entropy keys and stores only a SHA-256 hash and prefix", () => {
    const first = generateDeveloperKey();
    const second = generateDeveloperKey();
    expect(first.key).toMatch(/^hfw_sk_[A-Za-z0-9_-]{43}$/);
    expect(first.prefix).toBe(first.key.slice(0, 15));
    expect(first.keyHash).toBe(hashDeveloperKey(first.key));
    expect(first.keyHash).toMatch(/^[a-f0-9]{64}$/);
    expect(first.keyHash).not.toBe(first.key);
    expect(second.key).not.toBe(first.key);
  });

  it("hashes deterministically", () => {
    expect(hashDeveloperKey("test")).toBe("9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08");
  });

  it("accepts only the documented bearer format", () => {
    expect(readDeveloperKey(request("/api/v1/projects", { key: validKey }))).toBe(validKey);
    for (const authorization of ["", "Basic abc", "Bearer short", `bearer ${validKey}`, `Bearer ${validKey}extra`, `Bearer ${validKey} extra`]) {
      expect(readDeveloperKey(new Request("http://127.0.0.1", { headers: { authorization } }))).toBeNull();
    }
  });

  it("authenticates an active key and updates lastUsedAt", async () => {
    await expect(authenticateDeveloperKey(request("/api/v1/projects", { key: validKey }))).resolves.toEqual(user);
    expect(mocks.keyFindUnique).toHaveBeenCalledWith({ where: { keyHash: hashDeveloperKey(validKey) }, include: { user: true } });
    expect(mocks.keyUpdate).toHaveBeenCalledWith({ where: { id: keyRecord.id }, data: { lastUsedAt: expect.any(Date) } });
  });

  it("rejects missing, unknown and revoked keys without updating usage", async () => {
    await expect(authenticateDeveloperKey(request("/api/v1/projects"))).resolves.toBeNull();
    expect(mocks.keyFindUnique).not.toHaveBeenCalled();
    mocks.keyFindUnique.mockResolvedValueOnce(null);
    await expect(authenticateDeveloperKey(request("/api/v1/projects", { key: validKey }))).resolves.toBeNull();
    mocks.keyFindUnique.mockResolvedValueOnce({ ...keyRecord, revokedAt: now });
    await expect(authenticateDeveloperKey(request("/api/v1/projects", { key: validKey }))).resolves.toBeNull();
    expect(mocks.keyUpdate).not.toHaveBeenCalled();
  });
});

describe("session-protected key management", () => {
  it("requires a session for list and creation", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);
    expect((await listKeys()).status).toBe(401);
    expect((await createKey(request("/api/developer-keys", { body: { name: "CI" } }))).status).toBe(401);
  });

  it("lists metadata without plaintext or hashes", async () => {
    const response = await listKeys();
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    const body = await response.json();
    expect(body.developerKeys).toHaveLength(1);
    expect(body.developerKeys[0]).not.toHaveProperty("key");
    expect(body.developerKeys[0]).not.toHaveProperty("keyHash");
  });

  it("validates names and caps active keys", async () => {
    expect((await createKey(request("/api/developer-keys", { body: { name: " " } }))).status).toBe(400);
    expect(mocks.keyCount).not.toHaveBeenCalled();
    mocks.keyCount.mockResolvedValue(10);
    const limited = await createKey(request("/api/developer-keys", { body: { name: "CI" } }));
    expect(limited.status).toBe(400);
    expect((await limited.json()).error).toBe("developer_key_limit");
    expect(mocks.keyCreate).not.toHaveBeenCalled();
  });

  it("returns plaintext once while persisting only its hash", async () => {
    const response = await createKey(request("/api/developer-keys", { body: { name: "  CI key  " } }));
    expect(response.status).toBe(201);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    const body = await response.json();
    expect(body.key).toMatch(/^hfw_sk_[A-Za-z0-9_-]{43}$/);
    expect(body.developerKey.name).toBe("CI key");
    expect(body.developerKey).not.toHaveProperty("keyHash");
    const persisted = mocks.keyCreate.mock.calls[0][0].data;
    expect(persisted.keyHash).toBe(hashDeveloperKey(body.key));
    expect(persisted).not.toHaveProperty("key");
    expect(persisted.userId).toBe(user.id);
  });

  it("revokes only an owned key and never deletes its audit record", async () => {
    const response = await revokeKey(request("/api/developer-keys/key-1", { method: "DELETE" }), { params: Promise.resolve({ id: "key-1" }) });
    expect(response.status).toBe(200);
    expect(mocks.keyFindFirst).toHaveBeenCalledWith({ where: { id: "key-1", userId: user.id } });
    expect(mocks.keyUpdate).toHaveBeenCalledWith({ where: { id: "key-1" }, data: { revokedAt: expect.any(Date) } });
    expect((await response.json()).success).toBe(true);
  });

  it("handles unknown and already revoked keys", async () => {
    mocks.keyFindFirst.mockResolvedValueOnce(null);
    expect((await revokeKey(request("/api/developer-keys/missing", { method: "DELETE" }), { params: Promise.resolve({ id: "missing" }) })).status).toBe(404);
    mocks.keyFindFirst.mockResolvedValueOnce({ ...keyRecord, revokedAt: now });
    const response = await revokeKey(request("/api/developer-keys/key-1", { method: "DELETE" }), { params: Promise.resolve({ id: "key-1" }) });
    expect((await response.json()).revokedAt).toBe(now.toISOString());
    expect(mocks.keyUpdate).not.toHaveBeenCalled();
  });
});

describe("developer-key-only project API", () => {
  it("rejects a missing key before querying projects", async () => {
    const response = await listProjects(request("/api/v1/projects"));
    expect(response.status).toBe(401);
    expect((await response.json()).error).toBe("invalid_developer_key");
    expect(mocks.projectFindMany).not.toHaveBeenCalled();
  });

  it("lists only the key owner's projects without using an account session", async () => {
    const response = await listProjects(request("/api/v1/projects", { key: validKey }));
    expect(response.status).toBe(200);
    expect(mocks.projectFindMany).toHaveBeenCalledWith({ where: { userId: user.id }, orderBy: { updatedAt: "desc" } });
    expect(mocks.getCurrentUser).not.toHaveBeenCalled();
  });

  it("creates a project for the key owner without using an account session", async () => {
    const response = await createProject(request("/api/v1/projects", { key: validKey, body: { name: "API design", templateId: templates[0].id, data: templates[0].design } }));
    expect(response.status).toBe(201);
    expect(mocks.projectCreate).toHaveBeenCalledWith(expect.objectContaining({ data: expect.objectContaining({ userId: user.id, name: "API design" }) }));
    expect(mocks.getCurrentUser).not.toHaveBeenCalled();
  });

  it("rejects revoked keys and invalid designs", async () => {
    mocks.keyFindUnique.mockResolvedValueOnce({ ...keyRecord, revokedAt: now });
    const revoked = await createProject(request("/api/v1/projects", { key: validKey, body: { name: "API design", templateId: templates[0].id, data: templates[0].design } }));
    expect(revoked.status).toBe(401);
    expect(mocks.projectCreate).not.toHaveBeenCalled();
    const invalid = await createProject(request("/api/v1/projects", { key: validKey, body: { name: "API design", templateId: templates[0].id, data: {} } }));
    expect(invalid.status).toBe(400);
    expect((await invalid.json()).error).toBe("invalid_design");
  });
});
