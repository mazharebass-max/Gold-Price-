import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const OUNCE_GRAMS = 31.1034768;
const USD_SAR = 3.75;
const STALE_AFTER_MS = 90_000;

async function fetchMetal(symbol: "XAU" | "XAG") {
  const response = await fetch(`https://api.gold-api.com/price/${symbol}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
    headers: { Accept: "application/json" }
  });
  if (!response.ok) throw new Error(`${symbol} price provider returned HTTP ${response.status}`);
  const data = await response.json();
  const price = Number(data.price ?? data.ask ?? data.value);
  if (!Number.isFinite(price) || price <= 0) throw new Error(`${symbol} provider response did not contain a valid price.`);
  const rawUpdatedAt = data.updatedAt ?? data.timestamp ?? null;
  const parsedUpdatedAt = rawUpdatedAt ? new Date(rawUpdatedAt) : null;
  const updatedAt = parsedUpdatedAt && Number.isFinite(parsedUpdatedAt.getTime()) ? parsedUpdatedAt.toISOString() : null;
  const ageMs = updatedAt ? Date.now() - new Date(updatedAt).getTime() : Number.POSITIVE_INFINITY;
  return { price, updatedAt, stale: ageMs < -30_000 || ageMs > STALE_AFTER_MS };
}

export async function GET() {
  const [goldResult, silverResult] = await Promise.allSettled([
    fetchMetal("XAU"),
    fetchMetal("XAG")
  ]);

  if (goldResult.status === "rejected") {
    return NextResponse.json({
      ok: false,
      goldOk: false,
      silverOk: silverResult.status === "fulfilled",
      error: goldResult.reason instanceof Error ? goldResult.reason.message : "Gold price provider unavailable",
      source: "Gold-API.com",
      checkedAt: new Date().toISOString(),
      indicative: true
    }, { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } });
  }

  const gold = goldResult.value;
  const silver = silverResult.status === "fulfilled" ? silverResult.value : null;
  return NextResponse.json({
    ok: true,
    goldOk: true,
    silverOk: Boolean(silver),
    pricePerGram24: gold.price * USD_SAR / OUNCE_GRAMS,
    goldUsdPerOunce: gold.price,
    goldUpdatedAt: gold.updatedAt,
    goldStale: gold.stale,
    silverUsdPerOunce: silver?.price ?? null,
    silverSarPerOunce: silver ? silver.price * USD_SAR : null,
    silverSarPerGram999: silver ? silver.price * USD_SAR / OUNCE_GRAMS : null,
    silverUpdatedAt: silver?.updatedAt ?? null,
    silverStale: silver?.stale ?? true,
    currency: "SAR",
    usdSar: USD_SAR,
    source: "Gold-API.com spot feed; converted at configured USD/SAR 3.75",
    updatedAt: gold.updatedAt,
    checkedAt: new Date().toISOString(),
    indicative: true
  }, { headers: { "Cache-Control": "no-store, max-age=0" } });
}
