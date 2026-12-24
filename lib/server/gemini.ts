const DEFAULT_MODEL = "gemini-2.5-flash";
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_PROMPT_LENGTH = 4_000;

export type GeminiErrorCode = "INVALID_PROMPT" | "GEMINI_NOT_CONFIGURED" | "GEMINI_REQUEST_FAILED" | "GEMINI_INVALID_RESPONSE";

export class GeminiProviderError extends Error {
  constructor(
    public readonly code: GeminiErrorCode,
    message: string,
    public readonly statusCode?: number,
  ) {
    super(message);
    this.name = "GeminiProviderError";
  }
}

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string } | null>;
    } | null;
  } | null>;
};

function extractText(payload: unknown): string | null {
  if (typeof payload !== "object" || payload === null) return null;
  const candidates = (payload as GeminiResponse).candidates;
  if (!Array.isArray(candidates)) return null;
  const parts = candidates[0]?.content?.parts;
  if (!Array.isArray(parts)) return null;
  const text = parts.map((part) => typeof part?.text === "string" ? part.text : "").join("").trim();
  return text || null;
}

export async function generateGeminiText(prompt: string): Promise<string> {
  const normalizedPrompt = prompt.trim();
  if (!normalizedPrompt || normalizedPrompt.length > MAX_PROMPT_LENGTH) {
    throw new GeminiProviderError("INVALID_PROMPT", `Prompt must contain 1-${MAX_PROMPT_LENGTH} characters`);
  }
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new GeminiProviderError("GEMINI_NOT_CONFIGURED", "Gemini provider is not configured");
  }
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  let response: Response;
  try {
    response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: normalizedPrompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 512 },
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    });
  } catch {
    throw new GeminiProviderError("GEMINI_REQUEST_FAILED", "Unable to reach Gemini");
  }
  if (!response.ok) {
    throw new GeminiProviderError("GEMINI_REQUEST_FAILED", `Gemini request failed with status ${response.status}`, response.status);
  }
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new GeminiProviderError("GEMINI_INVALID_RESPONSE", "Gemini returned invalid JSON");
  }
  const text = extractText(payload);
  if (!text) {
    throw new GeminiProviderError("GEMINI_INVALID_RESPONSE", "Gemini returned no usable text");
  }
  return text;
}
