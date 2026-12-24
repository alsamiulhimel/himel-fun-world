import { NextResponse } from "next/server";
import { convertCurrencyAmount, parseProviderRate, validateConversionInput, type ConversionResult } from "@/lib/currency";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  let input: ReturnType<typeof validateConversionInput>;
  try {
    input = validateConversionInput(searchParams.get("amount") ?? "", searchParams.get("from") ?? "", searchParams.get("to") ?? "");
  } catch {
    return NextResponse.json({ error: "invalid_conversion" }, { status: 400 });
  }

  if (input.from === input.to) {
    const conversion: ConversionResult = { ...input, result: input.amount, rate: 1, updatedAt: null };
    return NextResponse.json({ conversion }, { headers: { "Cache-Control": "private, no-store" } });
  }

  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${input.from}`, {
      signal: AbortSignal.timeout(10_000),
      next: { revalidate: 86_400 },
    });
    if (!response.ok) throw new Error("provider_unavailable");
    const { rate, updatedAt } = parseProviderRate(await response.json(), input.from, input.to);
    const conversion: ConversionResult = {
      ...input,
      result: convertCurrencyAmount(input.amount, rate),
      rate,
      updatedAt,
    };
    return NextResponse.json({ conversion }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return NextResponse.json({ error: "rates_unavailable" }, { status: 502 });
  }
}
