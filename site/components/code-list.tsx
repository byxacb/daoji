"use client";

import { useState } from "react";

export function CodeList({ codes, base }: { codes: { code: string; claimed_by: string | null; handle?: string | null }[]; base: string }) {
  const [copied, setCopied] = useState("");
  async function copy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1600);
    } catch {}
  }
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {codes.map((c) => (
        <div key={c.code} style={{ display: "flex", alignItems: "center", gap: 10, borderTop: "1px solid var(--line)", paddingTop: 8, flexWrap: "wrap" }}>
          <span className="mono" style={{ fontSize: 12 }}>{c.code}</span>
          <span className={c.claimed_by ? "tag tag-green" : "tag"}>
            {c.claimed_by ? "已领取" + (c.handle ? " · @" + c.handle : "") : "未领取"}
          </span>
          <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            <button className="btn btn-sm" onClick={() => copy(c.code, c.code)}>{copied === c.code ? "已复制码" : "复制码"}</button>
            <button className="btn btn-sm btn-ghost" onClick={() => copy(base + "/c/" + c.code, c.code + "u")}>{copied === c.code + "u" ? "已复制" : "复制链接"}</button>
          </div>
        </div>
      ))}
    </div>
  );
}
