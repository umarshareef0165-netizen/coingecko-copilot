export const metadata = { title: "CoinGecko Copilot — AI Agents track, Long Tail Hackathon", description: "Plain-English questions, live cited CoinGecko + Solana answers, one-click watchlist and alerts." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body style={{ fontFamily: "system-ui, sans-serif", margin: 0, background: "#0b1220", color: "#e8eef7" }}>{children}</body></html>);
}
