"use client";

import { useState } from "react";

export function AiChain({ date, fallback }: { date: string; fallback: string }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run() {
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch("/api/food/chain", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ date }),
      });
      const data = await res.json();
      if (!data?.ok) setFailed(true);
      setText(data?.text || fallback);
    } catch {
      setFailed(true);
      setText(fallback);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ marginTop: 12 }}>
      <button className="btn btn-sm" onClick={run} disabled={busy}>
        {busy ? "AI 正在读这条链…" : "让 AI 把这条链说一遍"}
      </button>
      {text && (
        <p className="serif" style={{ fontSize: 15, lineHeight: 1.9, margin: "10px 0 0" }}>
          {text}
        </p>
      )}
      {failed && <span style={{ fontSize: 10, color: "var(--muted)" }}>先用模板：事实不变。</span>}
    </div>
  );
}
