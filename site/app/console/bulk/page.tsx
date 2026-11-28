import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { getPromiseById } from "@/lib/db";
import { BulkForm } from "@/components/bulk-form";

export default async function Bulk() {
  const user = await currentUser();
  const p = getPromiseById("tomato-apeng");
  if (!user) {
    return (
      <div className="container" style={{ paddingTop: 50, paddingBottom: 80, maxWidth: 620 }}>
        <div className="eyebrow">节点采购</div>
        <h1 className="h-display" style={{ fontSize: 36, margin: "10px 0" }}>先登录，再采购。</h1>
        <p className="muted" style={{ fontSize: 14, lineHeight: 1.9 }}>采购用节点公共钱包付稻米，领取码发给成员——成员不需要有稻米。</p>
        <Link href="/login?next=/console/bulk" className="btn btn-primary" style={{ marginTop: 18 }}>登录</Link>
      </div>
    );
  }
  if (!p) return null;
  const remaining = p.capacity - p.claimed;

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 760 }}>
      <div className="eyebrow">节点采购 · 发放给成员</div>
      <h1 className="h-display" style={{ fontSize: 38, margin: "10px 0 8px" }}>买 10 份，发给 10 个人。</h1>
      <p className="muted" style={{ fontSize: 14, lineHeight: 1.9, maxWidth: 600 }}>
        节点用公共钱包里的稻米采购，生成 N 个领取码；成员用乡建身份领取，发布者交付并核销。
        成员不需要自己持有稻米。
      </p>

      <div className="grid gap-6 md:grid-cols-[1fr_1fr]" style={{ marginTop: 26 }}>
        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ aspectRatio: "16/10", overflow: "hidden" }}>
            <img src={p.image} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ padding: 20 }}>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>{p.issuer_meta}</div>
            <h2 className="serif" style={{ fontSize: 22, margin: "8px 0" }}>{p.title}</h2>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>{p.unit} · {p.deliver_at} · {p.deliver_note}</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontSize: 12 }}>
              <span>已认领 {p.claimed} / {p.capacity}</span>
              <span className="mono">{p.price} 稻米 / 份</span>
            </div>
          </div>
        </div>

        <div>
          <BulkForm promiseId={p.id} price={p.price} remaining={remaining} />
          <div className="card" style={{ padding: 20, marginTop: 14, fontSize: 12, color: "var(--muted)", lineHeight: 1.9 }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>怎么发</div>
            付款后回到发布者台，会看到 N 个领取码；把码发给成员/员工/客户，或打印成卡片。
            每个码只能被一个身份领取。
          </div>
        </div>
      </div>
    </div>
  );
}
