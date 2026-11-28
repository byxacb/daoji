"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function RedeemButton({ code }: { code: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  async function redeem() {
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch("/api/redeem/" + code, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error === "already" ? "这一桌已经核销过了。" : "核销失败。");
      router.refresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "核销失败");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div>
      <button className="btn btn-primary" style={{ width: "100%" }} onClick={redeem} disabled={busy}>
        {busy ? "核销中…" : "确认核销（一桌一次）"}
      </button>
      {msg && <p style={{ fontSize: 12, color: "var(--seal)", margin: "10px 0 0" }}>{msg}</p>}
    </div>
  );
}
