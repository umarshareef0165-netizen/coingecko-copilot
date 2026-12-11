import { NextResponse } from "next/server";
import { parseIntent } from "@/lib/intent";
import { topCoins, coinPrice, trending, searchCoin, coinMarkets } from "@/lib/coingecko";
import { solanaSlot } from "@/lib/solana";
const CG = "https://www.coingecko.com/en/coins/";
export async function POST(req: Request) {
  const { question } = (await req.json().catch(() => ({}))) as { question?: string };
  if (!question || !question.trim()) return NextResponse.json({ error: "Ask a question first." }, { status: 400 });
  const intent = parseIntent(question);
  const citations: string[] = [];
  let answer = "";
  let data: unknown = null;
  try {
    if (intent.type === "price") {
      const p = await coinPrice(intent.coin);
      const c = p[intent.coin];
      if (!c) throw new Error("coin not found");
      answer = `${intent.coin} is $${c.usd.toLocaleString()} (24h: ${c.usd_24h_change?.toFixed(2) ?? "?"}%, market cap $${(c.usd_market_cap ?? 0).toLocaleString()}).`;
      citations.push(`${CG}${intent.coin}`); data = c;
    } else if (intent.type === "trending") {
      const t = await trending();
      const names = (t.coins ?? []).slice(0, 7).map((x: { item: { name: string; symbol: string } }) => `${x.item.name} (${x.item.symbol})`);
      answer = `Trending on CoinGecko right now: ${names.join(", ")}.`;
      citations.push("https://www.coingecko.com/en/trending-cryptocurrencies"); data = t.coins;
    } else if (intent.type === "gainers") {
      const top = await topCoins(50);
      const gainers = [...top].sort((a: { price_change_percentage_24h: number }, b: { price_change_percentage_24h: number }) => b.price_change_percentage_24h - a.price_change_percentage_24h).slice(0, 5);
      answer = `Biggest 24h gainers in the top 50: ${gainers.map((g: { name: string; price_change_percentage_24h: number }) => `${g.name} +${g.price_change_percentage_24h.toFixed(1)}%`).join(", ")}.`;
      citations.push("https://www.coingecko.com/"); data = gainers;
    } else if (intent.type === "top") {
      const top = await topCoins(intent.n);
      answer = `Top ${intent.n} by market cap: ${top.map((c: { name: string; current_price: number }, i: number) => `${i + 1}. ${c.name} $${c.current_price.toLocaleString()}`).join("; ")}.`;
      citations.push("https://www.coingecko.com/"); data = top;
    } else if (intent.type === "compare") {
      const m = await coinMarkets(intent.coins);
      answer = m.map((c: { name: string; current_price: number; market_cap: number; price_change_percentage_24h: number }) => `${c.name}: $${c.current_price.toLocaleString()}, 24h ${c.price_change_percentage_24h.toFixed(2)}%, mcap $${c.market_cap.toLocaleString()}`).join(" | ");
      citations.push("https://www.coingecko.com/"); data = m;
    } else {
      const s = await searchCoin(intent.query);
      const hit = s.coins?.[0];
      if (hit) {
        const p = await coinPrice(hit.id); const c = p[hit.id];
        answer = c ? `${hit.name} (${hit.symbol}): $${c.usd.toLocaleString()} (24h ${c.usd_24h_change?.toFixed(2) ?? "?"}%).` : `Found ${hit.name} (${hit.symbol}) on CoinGecko, but no live price came back — try again.`;
        citations.push(`${CG}${hit.id}`); data = c ?? hit;
      } else {
        const top = await topCoins(5);
        answer = `I couldn't match "${intent.query}" to a coin. Try a coin name (e.g. "solana price"), "trending", "top 10", or "biggest gainers". Top coin right now: ${top[0]?.name} $${top[0]?.current_price?.toLocaleString()}.`;
        citations.push("https://www.coingecko.com/"); data = top;
      }
    }
    const slot = await solanaSlot().catch(() => null);
    if (slot) answer += ` Solana mainnet is live at slot ${slot.toLocaleString()} (read-only RPC check).`;
    return NextResponse.json({ answer, citations, data, intent: intent.type, mode: "deterministic-intent-parser (no LLM — every number is a live CoinGecko value)", gemini: process.env.GEMINI_API_KEY ? "available" : "not-configured" });
  } catch (e) {
    return NextResponse.json({ error: "Live data failed — CoinGecko may be rate-limiting the free endpoint. Wait a minute and retry.", detail: String(e) }, { status: 502 });
  }
}
