import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const OUNCE_GRAMS = 31.1034768;
const USD_SAR = 3.75;
const FRESH_FOR_MS = 20_000;
const STALE_AFTER_MS = 5 * 60_000;
type Metal = { price: number; updatedAt: string | null; fetchedAt: number };
type Cache = { gold?: Metal; silver?: Metal };
declare global { var __goldMarketCache: Cache | undefined; }
const cache: Cache = globalThis.__goldMarketCache ?? (globalThis.__goldMarketCache = {});

async function fetchMetal(symbol: "XAU" | "XAG"): Promise<Metal> {
  const response = await fetch(`https://api.gold-api.com/price/${symbol}`, {
    cache: "no-store", signal: AbortSignal.timeout(7000), headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`${symbol} provider HTTP ${response.status}`);
  const data = await response.json();
  const price = Number(data.price ?? data.ask ?? data.value);
  if (!Number.isFinite(price) || price <= 0) throw new Error(`${symbol} provider returned an invalid price`);
  const raw = data.updatedAt ?? data.timestamp ?? null;
  const parsed = raw ? new Date(raw) : null;
  const updatedAt = parsed && Number.isFinite(parsed.getTime()) ? parsed.toISOString() : null;
  return { price, updatedAt, fetchedAt: Date.now() };
}

async function resolveMetal(symbol: "XAU" | "XAG") {
  const key = symbol === "XAU" ? "gold" : "silver";
  const previous = cache[key];
  if (previous && Date.now() - previous.fetchedAt < FRESH_FOR_MS) {
    return { value: previous, stale: false, source: "Gold-API.com (server cache)", error: null as string | null };
  }
  try {
    const value = await fetchMetal(symbol);
    cache[key] = value;
    return { value, stale: false, source: "Gold-API.com", error: null as string | null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Provider unavailable";
    if (previous && Date.now() - previous.fetchedAt <= STALE_AFTER_MS) {
      return { value: previous, stale: true, source: "Gold-API.com (last successful cached quote)", error: message };
    }
    return { value: null, stale: true, source: "Unavailable", error: message };
  }
}

export async function GET() {
  const [gold, silver] = await Promise.all([resolveMetal("XAU"), resolveMetal("XAG")]);
  const xau = gold.value;
  const xag = silver.value;
  const goldAge = xau ? Date.now() - xau.fetchedAt : Infinity;
  const silverAge = xag ? Date.now() - xag.fetchedAt : Infinity;
  const payload = {
    ok: Boolean(xau), goldOk: Boolean(xau), silverOk: Boolean(xag),
    pricePerGram24: xau ? xau.price * USD_SAR / OUNCE_GRAMS : null,
    goldUsdPerOunce: xau?.price ?? null, goldUpdatedAt: xau?.updatedAt ?? null,
    goldStale: !xau || gold.stale || goldAge > STALE_AFTER_MS,
    silverUsdPerOunce: xag?.price ?? null,
    silverSarPerOunce: xag ? xag.price * USD_SAR : null,
    silverSarPerGram999: xag ? xag.price * USD_SAR / OUNCE_GRAMS : null,
    silverUpdatedAt: xag?.updatedAt ?? null,
    silverStale: !xag || silver.stale || silverAge > STALE_AFTER_MS,
    currency: "SAR", usdSar: USD_SAR,
    source: "Gold-API.com spot feed; USD/SAR reference 3.7500",
    goldSource: gold.source, silverSource: silver.source,
    goldError: gold.error, silverError: silver.error,
    checkedAt: new Date().toISOString(), indicative: true,
  };
  return NextResponse.json(payload, {
    status: xau || xag ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
