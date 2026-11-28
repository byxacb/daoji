"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Row = { id: string; claim_code: string; buyer: string; qty: number; amount: number; status: string; created_at: string; transaction_id?: string | null };

const label: Record<string, string> = { pending: "待支付", paid: "待交付", fulfilled: "已兑现" };

export function FulfillTable({ rows }: { rows: Row[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function fulfill(id: string) {
    setBusy(id);
    setError("");
    try {
      const res = await fetch("/api/orders/" + id + "/fulfill", { method: "POST" });
      if (!res.ok) throw new Error(res.status === 403 ? "只有发布者可以核销。" : "核销失败，请重试。");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "核销失败");
    } finally {
      setBusy("");
    }
  }

  if (rows.length === 0) {
    return <p style={{ fontSize: 13, color: "var(--muted)", padding: "24px 4px" }}>还没有人认领。把链接发到群里，或打印二维码贴在摊位上。</p>;
  }

  return (
    <>
      <table className="table">
        <thead>
          <tr><th>编号</th><th>买家</th><th>份数</th><th>稻米</th><th>状态</th><th /></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td className="mono" style={{ fontSize: 11 }}>{r.claim_code}</td>
              <td className="mono" style={{ fontSize: 12 }}>{r.buyer}</td>
              <td>{r.qty}</td>
              <td>{r.amount}</td>
              <td><span className={r.status === "fulfilled" ? "tag tag-green" : r.status === "paid" ? "tag tag-seal" : "tag"}>{label[r.status] || r.status}</span></td>
              <td style={{ textAlign: "right" }}>
                <button className="btn btn-sm" disabled={r.status !== "paid" || busy === r.id} onClick={() => fulfill(r.id)}>
                  {busy === r.id ? "核销中…" : r.status === "fulfilled" ? "已核销" : "核销"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {error && <p style={{ fontSize: 12, color: "var(--seal)", margin: "10px 4px 0" }}>{error}</p>}
    </>
  );
}
