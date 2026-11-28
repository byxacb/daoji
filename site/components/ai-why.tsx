"use client";

import { useState } from "react";

export function AiWhy({ date, avoid = [], goal = "" }: { date: string; avoid?: string[]; goal?: string }) {
  const [note, setNote] = useState("");
  const [why, setWhy] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run() {
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch("/api/food/ai", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ date, avoid, goal }),
      });
      const data = await res.json();
      if (!data?.ok) setFailed(true);
      setNote(data?.note || "");
      setWhy(Object.fromEntries((data?.dishes || []).map((d: any) => [d.id, d.why])));
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ marginTop: 14, border: "1px dashed rgba(43,33,24,.3)", padding: "14px 16px", background: "rgba(255,253,246,.6)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <button className="btn btn-sm" onClick={run} disabled={busy}>
          {busy ? "AI 正在读今天的节气…" : "让 AI 说今天的理由"}
        </button>
        <span style={{ fontSize: 10, color: "var(--muted)" }}>事实由成分表/指南给定，AI 只负责组织语言；失败走模板。</span>
      </div>
      {note && (
        <p className="serif" style={{ fontSize: 16, lineHeight: 1.9, margin: "12px 0 0" }}>
          {note}
        </p>
      )}
      {failed && <p style={{ fontSize: 11, color: "var(--seal)", margin: "8px 0 0" }}>LLM 超时，已用模板兜底；事实不变。</p>}
      {Object.keys(why).length > 0 && (
        <div style={{ marginTop: 10, display: "grid", gap: 6 }}>
          {Object.entries(why).map(([id, text]) => (
            <div key={id} style={{ fontSize: 12, lineHeight: 1.8, color: "var(--muted)" }}>{text}</div>
          ))}
        </div>
      )}
    </div>
  );
}
