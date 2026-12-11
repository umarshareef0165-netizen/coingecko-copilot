import { NextResponse } from "next/server";
import { topCoins, trending } from "@/lib/coingecko";
export async function GET() {
  try {
    const [top, trend] = await Promise.all([topCoins(10), trending()]);
    return NextResponse.json({ mode: process.env.COINGECKO_API_KEY ? "analyst-key" : "free-public-no-key", top, trending: trend.coins ?? [] });
  } catch (e) {
    return NextResponse.json({ error: "CoinGecko unreachable right now — try again in a minute.", detail: String(e) }, { status: 502 });
  }
}
