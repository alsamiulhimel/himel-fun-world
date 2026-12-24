import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/currency/convert/route";

function request(query: string) {
  return new Request(`http://127.0.0.1/api/currency/convert?${query}`);
}

function providerResponse() {
  return new Response(JSON.stringify({
    result: "success",
    base_code: "USD",
    time_last_update_utc: "Fri, 02 Apr 2027 00:06:37 +0000",
    rates: { USD: 1, BDT: 120, EUR: 0.9, SECRET: 999 },
  }), { status: 200, headers: { "Content-Type": "application/json" } });
}

afterEach(() => vi.unstubAllGlobals());

describe("currency conversion API", () => {
  it("handles same-currency conversion without contacting the provider", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const response = await GET(request("amount=25&from=USD&to=USD"));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ conversion: { amount: 25, from: "USD", to: "USD", result: 25, rate: 1, updatedAt: null } });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns only the requested conversion, never the raw rates map", async () => {
    const fetchMock = vi.fn().mockResolvedValue(providerResponse());
    vi.stubGlobal("fetch", fetchMock);
    const response = await GET(request("amount=100&from=USD&to=BDT"));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toEqual({ conversion: { amount: 100, from: "USD", to: "BDT", result: 12000, rate: 120, updatedAt: "Fri, 02 Apr 2027 00:06:37 +0000" } });
    expect(body.rates).toBeUndefined();
    expect(JSON.stringify(body)).not.toContain("SECRET");
    expect(fetchMock).toHaveBeenCalledWith("https://open.er-api.com/v6/latest/USD", expect.objectContaining({ next: { revalidate: 86400 } }));
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
  });

  it("rejects invalid input without contacting the provider", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const response = await GET(request("amount=-2&from=USD&to=BDT"));
    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 502 when the provider fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("limited", { status: 429 })));
    const response = await GET(request("amount=1&from=USD&to=BDT"));
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: "rates_unavailable" });
  });

  it("returns 502 for a malformed provider payload", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ result: "error" }), { status: 200 })));
    const response = await GET(request("amount=1&from=USD&to=BDT"));
    expect(response.status).toBe(502);
  });
});
