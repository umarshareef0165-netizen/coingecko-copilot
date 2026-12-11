// Solana JSON-RPC, read-only, no key. Used to ground "on-chain" claims.
const RPC = "https://api.mainnet-beta.solana.com";
export async function solanaSlot(): Promise<number> {
  const r = await fetch(RPC, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "getSlot" }), next: { revalidate: 30 } });
  const j = await r.json();
  return j.result as number;
}
export async function solanaBalance(address: string): Promise<number | null> {
  const r = await fetch(RPC, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "getBalance", params: [address] }), next: { revalidate: 30 } });
  const j = await r.json();
  return typeof j.result?.value === "number" ? j.result.value / 1e9 : null;
}
