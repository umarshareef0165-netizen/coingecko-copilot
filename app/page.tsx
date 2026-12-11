"use client";
import { useEffect, useState } from "react";
type Coin = { id: string; name: string; symbol: string; current_price: number; price_change_percentage_24h: number; market_cap: number };
const SAMPLES = ["What is the Solana price?", "What is trending?", "Top 10 coins", "Biggest gainers today", "Compare solana vs ethereum"];
export default function Home() {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState("");
  const [cites, setCites] = useState<string[]>([]);
  const [mode, setMode] = useState("");
  const [loading, setLoading] = useState(false);
  const [top, setTop] = useState<Coin[]>([]);
  const [watch, setWatch] = useState<string[]>([]);
  const [alerts, setAlerts] = useState<Record<string, number>>({});
  const [err, setErr] = useState("");
  useEffect(() => {
    try { setWatch(JSON.parse(localStorage.getItem("cg-watch") || "[]")); setAlerts(JSON.parse(localStorage.getItem("cg-alerts") || "{}")); } catch {}
    fetch("/api/coins").then((r) => r.json()).then((j) => setTop(j.top ?? [])).catch(() => {});
  }, []);
  function saveWatch(w: string[]) { setWatch(w); localStorage.setItem("cg-watch", JSON.stringify(w)); }
  function saveAlerts(a: Record<string, number>) { setAlerts(a); localStorage.setItem("cg-alerts", JSON.stringify(a)); }
  async function ask(question: string) {
    setLoading(true); setErr(""); setAnswer("");
    try {
      const r = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "request failed");
      setAnswer(j.answer); setCites(j.citations || []); setMode(j.mode || "");
    } catch (e) { setErr(String(e)); } finally { setLoading(false); }
  }
  const watched = top.filter((c) => watch.includes(c.id));
  const fired = watched.filter((c) => alerts[c.id] && c.current_price >= alerts[c.id]);
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ fontSize: 32, marginBottom: 4 }}>🪙 CoinGecko Copilot</h1>
      <p style={{ color: "#9fb3cc" }}>Ask in plain English. Every number is a live CoinGecko value with a citation — never invented. Built for the Long Tail: CoinGecko API Hackathon (Superteam), AI Agents track.</p>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask(q)} placeholder="e.g. What is the Solana price?" style={{ flex: 1, padding: 12, borderRadius: 8, border: "1px solid #334155", background: "#111c33", color: "#fff" }} />
        <button onClick={() => ask(q)} disabled={loading} style={{ padding: "12px 20px", borderRadius: 8, background: "#16a34a", color: "#fff", border: 0, cursor: "pointer" }}>{loading ? "Asking…" : "Ask"}</button>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
        {SAMPLES.map((s) => (<button key={s} onClick={() => { setQ(s); ask(s); }} style={{ padding: "6px 10px", borderRadius: 16, background: "#1e293b", color: "#cbd5e1", border: "1px solid #334155", cursor: "pointer" }}>{s}</button>))}
      </div>
      {err && <p style={{ color: "#f87171" }}>{err}</p>}
      {answer && (<section style={{ marginTop: 20, background: "#111c33", border: "1px solid #334155", borderRadius: 12, padding: 16 }}>
        <p style={{ margin: 0, lineHeight: 1.6 }}>{answer}</p>
        <p style={{ fontSize: 12, color: "#94a3b8" }}>{mode}</p>
        {cites.map((c) => (<a key={c} href={c} target="_blank" rel="noreferrer" style={{ display: "block", color: "#60a5fa", fontSize: 13 }}>{c}</a>))}
      </section>)}
      <h2 style={{ marginTop: 32 }}>Top 10 by market cap</h2>
      {top.length === 0 ? <p style={{ color: "#94a3b8" }}>Loading live prices… (CoinGecko free endpoint; if it rate-limits, retry in a minute.)</p> : (
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr style={{ textAlign: "left", color: "#94a3b8" }}><th>#</th><th>Coin</th><th>Price</th><th>24h</th><th>Watchlist</th><th>Alert ≥ $</th></tr></thead>
        <tbody>{top.map((c, i) => (
          <tr key={c.id} style={{ borderTop: "1px solid #1e293b" }}>
            <td>{i + 1}</td><td>{c.name} ({c.symbol.toUpperCase()})</td>
            <td>${c.current_price.toLocaleString()}</td>
            <td style={{ color: c.price_change_percentage_24h >= 0 ? "#4ade80" : "#f87171" }}>{c.price_change_percentage_24h?.toFixed(2)}%</td>
            <td><button onClick={() => saveWatch(watch.includes(c.id) ? watch.filter((w) => w !== c.id) : [...watch, c.id])} style={{ background: watch.includes(c.id) ? "#16a34a" : "#1e293b", color: "#fff", border: 0, borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}>{watch.includes(c.id) ? "★ Watching" : "+ Watch"}</button></td>
            <td><input type="number" placeholder="e.g. 200" defaultValue={alerts[c.id] || ""} onBlur={(e) => { const v = parseFloat(e.target.value); if (v > 0) saveAlerts({ ...alerts, [c.id]: v }); }} style={{ width: 90, padding: 4, borderRadius: 6, border: "1px solid #334155", background: "#0b1220", color: "#fff" }} /></td>
          </tr>))}</tbody>
      </table>)}
      {fired.length > 0 && (<p style={{ background: "#14532d", padding: 12, borderRadius: 8 }}>🔔 Alert: {fired.map((c) => `${c.name} hit $${alerts[c.id]}`).join(", ")}</p>)}
      {watched.length > 0 && (<section style={{ marginTop: 20 }}><h3>Your watchlist (saved in this browser)</h3><ul>{watched.map((c) => (<li key={c.id}>{c.name}: ${c.current_price.toLocaleString()} ({c.price_change_percentage_24h?.toFixed(2)}% / 24h){alerts[c.id] ? ` — alert at $${alerts[c.id]}` : ""}</li>))}</ul></section>)}
      <footer style={{ marginTop: 40, fontSize: 12, color: "#64748b" }}>Data: CoinGecko public API (free, no key) + Solana mainnet RPC (read-only). Watchlist &amp; alerts live in localStorage only. Not financial advice.</footer>
    </main>
  );
}
