// Deterministic intent parser — labelled as such in the UI.
// No LLM is needed for the core flow; if GEMINI_API_KEY is set at runtime,
// /api/ask may optionally ask Gemini to rephrase (never to invent numbers).
export type Intent =
  | { type: "price"; coin: string }
  | { type: "trending" }
  | { type: "gainers" }
  | { type: "top"; n: number }
  | { type: "compare"; coins: string[] }
  | { type: "general"; query: string };
const KNOWN: Record<string, string> = {
  bitcoin: "bitcoin", btc: "bitcoin", ethereum: "ethereum", eth: "ethereum",
  solana: "solana", sol: "solana", dogecoin: "dogecoin", doge: "dogecoin",
  xrp: "ripple", ripple: "ripple", cardano: "cardano", ada: "cardano",
  usdc: "usd-coin", tether: "tether", usdt: "tether", bonk: "bonk",
  jupiter: "jupiter", jup: "jupiter", raydium: "raydium", ray: "raydium",
  render: "render-token", sui: "sui", avalanche: "avalanche", avax: "avalanche",
  chainlink: "chainlink", link: "chainlink", pepe: "pepe", shiba: "shiba-inu",
};
export function parseIntent(q: string): Intent {
  const s = q.toLowerCase().trim();
  if (/trend/.test(s)) return { type: "trending" };
  if (/gainer|biggest (rise|gain)|up the most|pump/.test(s)) return { type: "gainers" };
  const top = s.match(/top\s+(\d+)/);
  if (top) return { type: "top", n: Math.min(parseInt(top[1], 10) || 10, 50) };
  // Compare: split on vs/versus/and, then match coin words inside each part
  // (so "compare solana vs ethereum" finds both coins, not "compare solana").
  const vs = s.split(/\s+(?:vs|versus|and)\s+/).flatMap((t) =>
    t.split(/\s+/).map((w) => KNOWN[w]).filter(Boolean)
  );
  if (/vs|versus|compare/.test(s) && vs.length >= 2) return { type: "compare", coins: [...new Set(vs)] };
  for (const [word, id] of Object.entries(KNOWN)) {
    if (new RegExp(`\\b${word}\\b`).test(s) && /price|worth|much|how/.test(s)) return { type: "price", coin: id };
  }
  return { type: "general", query: q };
}
export const KNOWN_MAP = KNOWN;
