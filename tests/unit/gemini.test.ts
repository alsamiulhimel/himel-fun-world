import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { generateGeminiText } from "@/lib/server/gemini";

const fetchMock = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("GEMINI_API_KEY", "test-key");
  vi.stubEnv("GEMINI_MODEL", "gemini-test");
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function geminiResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), { status, headers: { "Content-Type": "application/json" } });
}

describe("Gemini provider", () => {
  it("rejects a blank prompt before making a request", async () => {
    await expect(generateGeminiText("   ")).rejects.toMatchObject({ code: "INVALID_PROMPT" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects an overly long prompt", async () => {
    await expect(generateGeminiText("a".repeat(4_001))).rejects.toMatchObject({ code: "INVALID_PROMPT" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a missing API key before making a request", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    await expect(generateGeminiText("Hello")).rejects.toMatchObject({ code: "GEMINI_NOT_CONFIGURED" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends the prompt and server-side key to the configured model", async () => {
    fetchMock.mockResolvedValue(geminiResponse({ candidates: [{ content: { parts: [{ text: "Hello " }, { text: "world" }] } }] }));
    await expect(generateGeminiText("  Say hello  ")).resolves.toBe("Hello world");
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://generativelanguage.googleapis.com/v1beta/models/gemini-test:generateContent");
    expect(url).not.toContain("test-key");
    expect(init.headers).toMatchObject({ "x-goog-api-key": "test-key" });
    expect(JSON.parse(String(init.body)).contents[0].parts[0].text).toBe("Say hello");
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });

  it("returns a sanitized error for an unsuccessful response", async () => {
    fetchMock.mockResolvedValue(new Response("sensitive upstream body", { status: 429 }));
    const request = generateGeminiText("Hello");
    await expect(request).rejects.toMatchObject({ code: "GEMINI_REQUEST_FAILED", statusCode: 429 });
    await expect(request).rejects.not.toThrow("sensitive upstream body");
  });

  it("rejects a response without usable text", async () => {
    fetchMock.mockResolvedValue(geminiResponse({ candidates: [] }));
    await expect(generateGeminiText("Hello")).rejects.toMatchObject({ code: "GEMINI_INVALID_RESPONSE" });
  });

  it("sanitizes network failures", async () => {
    fetchMock.mockRejectedValue(new Error("socket details"));
    const request = generateGeminiText("Hello");
    await expect(request).rejects.toMatchObject({ code: "GEMINI_REQUEST_FAILED", message: "Unable to reach Gemini" });
    await expect(request).rejects.not.toThrow("socket details");
  });
});
