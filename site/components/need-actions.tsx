"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function NeedActions({ id, status, isOwner, isHelper }: { id: string; status: string; isOwner: boolean; isHelper: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function act(kind: "accept" | "complete") {
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch("/api/needs/" + id + "/" + kind, { method: "POST" });
      if (res.status === 401) { window.location.href = "/login?next=/help"; return; }
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error === "taken" ? "已经被别人接了。" : data?.error === "own" ? "不能接自己的需求。" : "操作失败。");
      router.refresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "操作失败");
    } finally {
      setBusy(false);
    }
  }

  if (status === "done") return <span className="tag tag-green">已完成</span>;
  if (status === "open" && !isOwner) {
    return (
      <div>
        <button className="btn btn-sm btn-primary" onClick={() => act("accept")} disabled={busy}>{busy ? "接单中…" : "我来帮"}</button>
        {msg && <div style={{ fontSize: 10, color: "var(--seal)", marginTop: 6 }}>{msg}</div>}
      </div>
    );
  }
  if (status === "accepted" && (isOwner || isHelper)) {
    return (
      <div>
        <button className="btn btn-sm" onClick={() => act("complete")} disabled={busy}>{busy ? "确认中…" : "完成了"}</button>
        {msg && <div style={{ fontSize: 10, color: "var(--seal)", marginTop: 6 }}>{msg}</div>}
      </div>
    );
  }
  return <span className="tag">{status === "open" ? "等人接" : "已接单"}</span>;
}
