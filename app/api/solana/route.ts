import { NextResponse } from "next/server";
import { solanaSlot, solanaBalance } from "@/lib/solana";
export async function GET(req: Request) {
  const addr = new URL(req.url).searchParams.get("address") || "";
  const slot = await solanaSlot().catch(() => null);
  const balance = addr ? await solanaBalance(addr).catch(() => null) : null;
  return NextResponse.json({ slot, balance, address: addr || undefined, source: "Solana mainnet JSON-RPC (read-only, no key)" });
}
