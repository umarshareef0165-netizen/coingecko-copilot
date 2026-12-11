// CoinGecko public API client — NO key required (free public endpoints).
// If COINGECKO_API_KEY is set (Analyst plan), it is sent as x-cg-pro-api-key.
const BASE = "https://api.coingecko.com/api/v3";
const KEY = process.env.COINGECKO_API_KEY || "";
function headers(): Record<string, string> {
  return KEY ? { "x-cg-pro-api-key": KEY } : {};
}
async function cg(path: string) {
  const r = await fetch(`${BASE}${path}`, { headers: headers(), next: { revalidate: 60 } });
  if (!r.ok) throw new Error(`CoinGecko ${r.status} on ${path}`);
  return r.json();
}
export async function topCoins(n = 10) {
  return cg(`/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${n}&page=1&sparkline=false&price_change_percentage=24h`);
}
export async function coinPrice(id: string) {
  return cg(`/simple/price?ids=${encodeURIComponent(id)}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`);
}
export async function trending() { return cg(`/search/trending`); }
export async function searchCoin(q: string) { return cg(`/search?query=${encodeURIComponent(q)}`); }
export async function coinMarkets(ids: string[]) {
  return cg(`/coins/markets?vs_currency=usd&ids=${ids.map(encodeURIComponent).join(",")}&price_change_percentage=24h`);
}
