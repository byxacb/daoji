"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function NeedForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [place, setPlace] = useState("");
  const [when, setWhen] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function submit() {
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch("/api/needs", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title, detail, place, window: when }),
      });
      if (res.status === 401) { window.location.href = "/login?next=/help"; return; }
      if (!res.ok) throw new Error("发布失败，请重试。");
      setTitle(""); setDetail(""); setPlace(""); setWhen("");
      setMsg("发出去了。先给同桌过的人看，再公开。");
      router.refresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "发布失败");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card" style={{ padding: 20 }}>
      <div className="eyebrow">发一个需求</div>
      <div className="grid gap-3 md:grid-cols-2" style={{ marginTop: 10 }}>
        <label style={{ gridColumn: "1 / -1" }}>
          <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>需要什么</div>
          <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="帮我带一把豌豆尖 / 借一把梯子 / 教我腌菜" maxLength={60} />
        </label>
        <label>
          <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>在哪</div>
          <input className="field" value={place} onChange={(e) => setPlace(e.target.value)} placeholder="古城 / 银桥 / 喜洲" maxLength={40} />
        </label>
        <label>
          <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>什么时候</div>
          <input className="field" value={when} onChange={(e) => setWhen(e.target.value)} placeholder="今天傍晚 / 这周末" maxLength={40} />
        </label>
        <label style={{ gridColumn: "1 / -1" }}>
          <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>多说一句</div>
          <input className="field" value={detail} onChange={(e) => setDetail(e.target.value)} placeholder="为什么需要 / 怎么算完成 / 不方便的地方" maxLength={240} />
        </label>
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 12, flexWrap: "wrap" }}>
        <button className="btn btn-primary" onClick={submit} disabled={busy || !title.trim()}>
          {busy ? "发出中…" : "发出去"}
        </button>
        <span style={{ fontSize: 10, color: "var(--muted)" }}>不标价、不竞拍；人情 0 米，节点任务另算。</span>
      </div>
      {msg && <p style={{ fontSize: 11, color: "var(--seal)", margin: "8px 0 0" }}>{msg}</p>}
    </div>
  );
}
