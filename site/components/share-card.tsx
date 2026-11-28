"use client";

import { useState } from "react";

export function ShareCard({ text, composeUrl }: { text: string; composeUrl: string }) {
  const [copied, setCopied] = useState(false);
  const [msg, setMsg] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setMsg("剪贴板不可用，请手动选中下方文本复制。");
    }
  }

  return (
    <div className="card" style={{ padding: 22 }}>
      <div className="eyebrow">分享到广场</div>
      <p style={{ fontSize: 13, lineHeight: 1.9, margin: "10px 0 14px" }}>
        乡建广场不支持第三方直接发帖。我们只做合规的两步：复制文案 → 打开发布页粘贴。
      </p>
      <div className="mono" style={{ fontSize: 11, lineHeight: 1.8, background: "rgba(30,91,67,.05)", border: "1px solid var(--line)", borderRadius: 10, padding: 12, whiteSpace: "pre-wrap", maxHeight: 190, overflow: "auto" }}>
        {text}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
        <button className="btn btn-sm btn-primary" onClick={copy}>{copied ? "已复制" : "复制文案"}</button>
        <a className="btn btn-sm" href={composeUrl} target="_blank" rel="noreferrer">打开发布页</a>
      </div>
      <p style={{ fontSize: 10, color: "var(--muted)", marginTop: 10, lineHeight: 1.7 }}>
        {msg || "发帖结果以乡建 App 为准；我们不会显示「已发布」。"}
      </p>
    </div>
  );
}
