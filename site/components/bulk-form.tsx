"use client";

import { useState } from "react";

export function BulkForm({ promiseId, price, remaining }: { promiseId: string; price: number; remaining: number }) {
  const [qty, setQty] = useState(Math.min(10, remaining));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function buy() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ promiseId, qty }),
      });
      if (res.status === 401) {
        window.location.href = "/login?next=" + encodeURIComponent("/console/bulk");
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error === "sold_out" ? "剩余份数不够。" : "下单失败，请重试。");
      window.location.href = data.checkoutUrl;
    } catch (e) {
      setError(e instanceof Error ? e.message : "下单失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card" style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontSize: 12, color: "var(--muted)" }}>采购份数</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>剩 {remaining} 份</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 12 }}>
        <button className="btn" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>−</button>
        <span className="serif" style={{ fontSize: 34, minWidth: 60, textAlign: "center" }}>{qty}</span>
        <button className="btn" onClick={() => setQty((q) => Math.min(remaining, q + 1))} disabled={qty >= remaining}>＋</button>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          <div style={{ fontSize: 11, color: "var(--muted)" }}>合计</div>
          <div><span className="serif" style={{ fontSize: 28 }}>{qty * price}</span><span style={{ fontSize: 11, color: "var(--muted)", marginLeft: 4 }}>稻米</span></div>
        </div>
      </div>
      <button className="btn btn-primary" style={{ width: "100%", marginTop: 20 }} onClick={buy} disabled={loading || remaining < 1}>
        {loading ? "正在建单…" : remaining < 1 ? "已售罄" : `采购 ${qty} 份，生成 ${qty} 个领取码`}
      </button>
      {error && <p style={{ fontSize: 12, color: "var(--seal)", margin: "10px 0 0" }}>{error}</p>}
    </div>
  );
}
