import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const OUNCE_GRAMS = 31.1034768;
const USD_SAR = 3.75;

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
  return { price, updatedAt: data.updatedAt ?? data.timestamp ?? null };
}

export async function GET() {
  try {
    const [gold, silver] = await Promise.all([fetchMetal("XAU"), fetchMetal("XAG")]);
    const updatedTimes = [gold.updatedAt, silver.updatedAt].filter(Boolean);
    return NextResponse.json({
      ok: true,
      pricePerGram24: gold.price * USD_SAR / OUNCE_GRAMS,
      goldUsdPerOunce: gold.price,
      silverUsdPerOunce: silver.price,
      silverSarPerOunce: silver.price * USD_SAR,
      silverSarPerGram999: silver.price * USD_SAR / OUNCE_GRAMS,
      currency: "SAR",
      usdSar: USD_SAR,
      source: "Gold-API.com XAU and XAG spot feeds; converted at configured USD/SAR 3.75",
      updatedAt: updatedTimes.length ? updatedTimes[0] : new Date().toISOString(),
      indicative: true
    }, { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch (error) {
    return NextResponse.json({
      ok: false,
      error: error instanceof Error ? error.message : "Precious-metals price provider unavailable",
      source: "Gold-API.com",
      indicative: true
    }, { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } });
  }
}
