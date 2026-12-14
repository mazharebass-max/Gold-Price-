import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
const OUNCE_GRAMS = 31.1034768;
const USD_SAR = 3.75;
export async function GET() {
  try {
    const response = await fetch("https://api.gold-api.com/price/XAU", {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
      headers: { "Accept": "application/json" }
    });
    if (!response.ok) throw new Error("Gold price provider returned HTTP " + response.status);
    const data = await response.json();
    const usdPerOunce = Number(data.price ?? data.ask ?? data.value);
    if (!Number.isFinite(usdPerOunce) || usdPerOunce <= 0) throw new Error("Provider response did not contain a valid gold price.");
    return NextResponse.json({
      ok: true,
      pricePerGram24: usdPerOunce * USD_SAR / OUNCE_GRAMS,
      usdPerOunce,
      currency: "SAR",
      source: "Gold-API.com XAU spot feed; converted at configured USD/SAR 3.75",
      updatedAt: data.updatedAt ?? data.timestamp ?? new Date().toISOString(),
      indicative: true
    }, { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch (error) {
    return NextResponse.json({
      ok: false,
      error: error instanceof Error ? error.message : "Price provider unavailable",
      source: "Gold-API.com",
      indicative: true
    }, { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } });
  }
}
