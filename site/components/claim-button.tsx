"use client";

import { useState } from "react";

export function ClaimButton({ promiseId, price, remaining }: { promiseId: string; price: number; remaining: number }) {
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function claim() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ promiseId, qty }),
      });
      if (res.status === 401) {
        window.location.href = "/login?next=" + encodeURIComponent(window.location.pathname);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error === "sold_out" ? "已经卖完了。" : "下单失败，请重试。");
      window.location.href = data.checkoutUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : "下单失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, marginBottom: 10 }}>
        <span>份数</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button className="btn btn-sm" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>−</button>
          <span className="serif" style={{ fontSize: 18, minWidth: 20, textAlign: "center" }}>{qty}</span>
          <button className="btn btn-sm" onClick={() => setQty((q) => Math.min(remaining, q + 1))} disabled={qty >= remaining}>＋</button>
        </div>
      </div>
      <button className="btn btn-primary" style={{ width: "100%", marginTop: 6 }} onClick={claim} disabled={loading || remaining < 1}>
        {loading ? "正在建单…" : remaining < 1 ? "已售罄" : `用 ${price * qty} 稻米认领`}
      </button>
      {error && <p style={{ fontSize: 12, color: "var(--seal)", margin: "10px 0 0" }}>{error}</p>}
    </div>
  );
}
