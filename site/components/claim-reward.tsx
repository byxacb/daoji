"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ClaimReward({ initialCode }: { initialCode?: string }) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode || "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function claim() {
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch("/api/rewards/claim", { method: "POST" });
      if (res.status === 401) { window.location.href = "/login?next=/checkin"; return; }
      const data = await res.json();
      if (!res.ok) throw new Error("还没满 7 天。");
      setCode(data.code);
      router.refresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "领取失败");
    } finally {
      setBusy(false);
    }
  }

  if (code) {
    return (
      <div>
        <div className="mono" style={{ fontSize: 24, letterSpacing: ".12em" }}>{code}</div>
        <p style={{ fontSize: 11, color: "var(--muted)", margin: "6px 0 0", lineHeight: 1.8 }}>
          凭此码到合作点换一份当季菜/菜盒；由节点赞助，应用不发米、不兑现、不找零。
        </p>
      </div>
    );
  }

  return (
    <div>
      <button className="btn btn-primary" onClick={claim} disabled={busy}>{busy ? "领取中…" : "领取七日奖励"}</button>
      <p style={{ fontSize: 10, color: "var(--muted)", margin: "8px 0 0", lineHeight: 1.8 }}>奖励由节点赞助；一码一次，不兑现。</p>
      {msg && <p style={{ fontSize: 11, color: "var(--seal)", margin: "6px 0 0" }}>{msg}</p>}
    </div>
  );
}
