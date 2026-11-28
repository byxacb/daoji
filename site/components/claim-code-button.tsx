"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ClaimCodeButton({ code }: { code: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function claim() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/claim-codes/" + code, { method: "POST" });
      if (res.status === 401) {
        window.location.href = "/login?next=" + encodeURIComponent("/c/" + code);
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error === "claimed" ? "这份已经被别人领走了。" : "领取失败，请重试。");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "领取失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button className="btn btn-primary" style={{ width: "100%" }} onClick={claim} disabled={loading}>
        {loading ? "领取中…" : "领取这份承诺"}
      </button>
      {error && <p style={{ fontSize: 12, color: "var(--seal)", margin: "10px 0 0" }}>{error}</p>}
    </div>
  );
}
