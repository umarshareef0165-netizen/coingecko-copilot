# CoinGecko Copilot — Long Tail: CoinGecko API Hackathon (Superteam, AI Agents track)

Plain-English questions → live, cited answers from CoinGecko + Solana on-chain data.
One-click watchlist + price alerts (localStorage).

## Run
```
npm install
npm run build   # typecheck + production build
npm run dev     # http://localhost:3000
```

## How it works
- `lib/intent.ts` — deterministic intent parser (price / trending / gainers / top N /
  compare / search). Labelled in the UI as deterministic, no LLM.
- `lib/coingecko.ts` — CoinGecko public API, no key needed. If `COINGECKO_API_KEY`
  (Analyst plan) is set, it is sent as `x-cg-pro-api-key` for higher limits.
- `lib/solana.ts` — Solana mainnet JSON-RPC read-only (slot + balance), no key.
- `/api/ask` — intent → live CoinGecko fetch → answer with source citations.
  Every number is a fetched value; nothing is invented. Optional `GEMINI_API_KEY`
  is recognised but NOT required and NOT used to generate numbers.
- Watchlist + alerts: localStorage only, no account, no backend.

## Hackathon facts (verified 2026-12-11 on superteam.fun/earn/hackathon/long-tail)
- Build window Dec 1–15, 2026. Submissions close Tue Dec 15, 3:59 PM PT /
  Wed Dec 16, 4:59 AM PKT. Results Dec 22.
- Prize pool $125,000+ total: $31,250 USDC + CoinGecko API plans worth $90,432 +
  8 Seeker phones, 5 tracks × 5 winners. AI Agents is one of the five tracks.
- Every registered builder gets free Analyst plan access (claim via the Tally
  form linked on the page) — the form is due Sat Dec 12, 3:59 PM PT /
  Sun Dec 13, 4:59 AM PKT and is BLOCKED on Umar's Superteam sign-in (his step).
- The official page's track list did not render in text fetch (JS-gated); the
  AI Agents track is per the sweep's earlier verified read. Re-confirm track
  names in the live browser before submitting.

## Status
Built + smoke-tested locally; deployed to Vercel (see SUBMISSION-CHECKLIST.md).
NOT submitted — submission needs his Superteam registration + final GO.
