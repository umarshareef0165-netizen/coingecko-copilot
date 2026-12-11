# CoinGecko Copilot — demo script (≤ 3 minutes)

0:00–0:15 — Hook. "Crypto answers are either a chatbot that hallucinates numbers
or a dashboard you have to read yourself. Copilot is neither: ask in plain
English, get a live number with its source."
0:15–0:50 — Ask "What is the Solana price?" — answer appears with the 24h change,
market cap, a CoinGecko citation link, and a live Solana slot check proving the
on-chain leg works. Point at the "deterministic intent parser" label: numbers
come from the API, never from an LLM.
0:50–1:20 — Ask "What is trending?" then "Biggest gainers today". Show the
citations under each answer.
1:20–2:00 — Top-10 table: click "+ Watch" on Solana, set an alert at $200.
Show the watchlist section; explain alerts + watchlist live in the browser
(localStorage), no account needed.
2:00–2:30 — Ask "Compare solana vs ethereum" — side-by-side live prices.
2:30–2:55 — Close: "Built on the CoinGecko API with a Solana RPC check, in the
AI Agents track. Free public API today; the Analyst key (once claimed) raises
the rate limit with zero code changes." Show the live Vercel URL.
