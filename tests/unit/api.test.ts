import { beforeEach, describe, expect, it, vi } from "vitest";
import { templates } from "@/lib/templates";

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  userFindUnique: vi.fn(),
  projectFindMany: vi.fn(),
  projectCreate: vi.fn(),
  projectFindFirst: vi.fn(),
  projectDelete: vi.fn(),
  downloadCreate: vi.fn(),
  favoriteUpsert: vi.fn(),
  assetCreate: vi.fn(),
}));

vi.mock("@/lib/server/db", () => ({
  db: {
    user: { findUnique: mocks.userFindUnique },
    project: { findMany: mocks.projectFindMany, create: mocks.projectCreate, findFirst: mocks.projectFindFirst, delete: mocks.projectDelete },
    download: { create: mocks.downloadCreate },
    favorite: { upsert: mocks.favoriteUpsert },
    asset: { create: mocks.assetCreate },
  },
}));

vi.mock("@/lib/server/session", () => ({
  getCurrentUser: mocks.getCurrentUser,
  createSession: vi.fn(),
  attachSession: vi.fn(),
  destroySession: vi.fn(),
}));

import { GET as listProjects, POST as createProject } from "@/app/api/projects/route";
import { PATCH as updateProject, DELETE as deleteProject } from "@/app/api/projects/[id]/route";
import { POST as createDownload } from "@/app/api/downloads/route";
import { PUT as createFavorite } from "@/app/api/favorites/[templateId]/route";
import { POST as createAsset } from "@/app/api/assets/route";
import { POST as login } from "@/app/api/auth/login/route";

const user = { id: "user-1", email: "user@example.com", name: "Test User", role: "USER", passwordHash: "hash", createdAt: new Date(), updatedAt: new Date() };
const template = templates[0];

function request(url: string, body: unknown): Request {
  return new Request(`http://127.0.0.1${url}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.getCurrentUser.mockResolvedValue(user);
});

describe("API authorization and validation", () => {
  it("rejects anonymous project lists", async () => {
    mocks.getCurrentUser.mockResolvedValueOnce(null);
    expect((await listProjects()).status).toBe(401);
  });
  it("lists only the current user's projects", async () => {
    mocks.projectFindMany.mockResolvedValue([]);
    const response = await listProjects();
    expect(response.status).toBe(200);
    expect(mocks.projectFindMany).toHaveBeenCalledWith(expect.objectContaining({ where: { userId: user.id } }));
  });
  it("rejects anonymous project creation", async () => {
    mocks.getCurrentUser.mockResolvedValueOnce(null);
    const response = await createProject(request("/api/projects", {}));
    expect(response.status).toBe(401);
  });
  it("validates project names", async () => {
    const response = await createProject(request("/api/projects", { name: " ", templateId: template.id, data: template.design }));
    expect(response.status).toBe(400);
  });
  it("rejects unknown templates", async () => {
    const response = await createProject(request("/api/projects", { name: "Poster", templateId: "unknown-template", data: template.design }));
    expect(response.status).toBe(404);
  });
  it("rejects invalid project designs", async () => {
    const response = await createProject(request("/api/projects", { name: "Poster", templateId: template.id, data: {} }));
    expect(response.status).toBe(400);
  });
  it("creates a valid project", async () => {
    mocks.projectCreate.mockResolvedValue({ id: "project-1" });
    const response = await createProject(request("/api/projects", { name: "Poster", templateId: template.id, data: template.design }));
    expect(response.status).toBe(201);
    expect(mocks.projectCreate).toHaveBeenCalledWith(expect.objectContaining({ data: expect.objectContaining({ userId: user.id }) }));
  });
  it("does not update another user's project", async () => {
    mocks.projectFindFirst.mockResolvedValue(null);
    const response = await updateProject(request("/api/projects/project-1", { name: "Changed" }), { params: Promise.resolve({ id: "project-1" }) });
    expect(response.status).toBe(404);
  });
  it("deletes an owned project", async () => {
    mocks.projectFindFirst.mockResolvedValue({ id: "project-1" });
    mocks.projectDelete.mockResolvedValue({ id: "project-1" });
    const response = await deleteProject(new Request("http://127.0.0.1"), { params: Promise.resolve({ id: "project-1" }) });
    expect(response.status).toBe(200);
    expect(mocks.projectDelete).toHaveBeenCalledWith({ where: { id: "project-1" } });
  });
  it("rejects invalid download formats", async () => {
    const response = await createDownload(request("/api/downloads", { templateId: template.id, format: "gif" }));
    expect(response.status).toBe(400);
  });
  it("records valid downloads", async () => {
    mocks.downloadCreate.mockResolvedValue({ id: "download-1" });
    const response = await createDownload(request("/api/downloads", { templateId: template.id, format: "png" }));
    expect(response.status).toBe(201);
  });
  it("rejects favorites for unknown templates", async () => {
    const response = await createFavorite(new Request("http://127.0.0.1"), { params: Promise.resolve({ templateId: "missing" }) });
    expect(response.status).toBe(404);
  });
  it("upserts valid favorites", async () => {
    mocks.favoriteUpsert.mockResolvedValue({ userId: user.id, templateId: template.id });
    const response = await createFavorite(new Request("http://127.0.0.1"), { params: Promise.resolve({ templateId: template.id }) });
    expect(response.status).toBe(200);
    expect(mocks.favoriteUpsert).toHaveBeenCalledOnce();
  });
  it("rejects invalid assets", async () => {
    const response = await createAsset(request("/api/assets", { name: "x", type: "text/plain", data: "bad" }));
    expect(response.status).toBe(400);
  });
  it("creates valid assets", async () => {
    mocks.assetCreate.mockResolvedValue({ id: "asset-1" });
    const response = await createAsset(request("/api/assets", { name: "pixel.png", type: "image/png", data: "data:image/png;base64,aGVsbG8=" }));
    expect(response.status).toBe(201);
  });
  it("rejects invalid login credentials", async () => {
    mocks.userFindUnique.mockResolvedValue(null);
    const response = await login(request("/api/auth/login", { email: "user@example.com", password: "funworld1" }));
    expect(response.status).toBe(401);
  });
});
