import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getOrder, getPromiseById } from "@/lib/db";
import { riceDemoMode } from "@/lib/rice";

export default async function MockCheckout({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = getOrder(id);
  if (!order) notFound();
  if (!riceDemoMode()) redirect("/pay/return?rice_order_id=" + encodeURIComponent(order.rice_payment_id || ""));
  const p = getPromiseById(order.promise_id);
  if (!p) notFound();
  if (order.status !== "pending") redirect("/claim/" + order.id);

  return (
    <div className="container" style={{ paddingTop: 50, paddingBottom: 80, maxWidth: 560 }}>
      <div className="eyebrow">稻米收银台 · 演示</div>
      <div className="card" style={{ padding: 28, marginTop: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)" }}>
          <span>测试环境 · 不产生真实扣款</span>
          <span className="mono">{order.id}</span>
        </div>
        <h1 className="serif" style={{ fontSize: 26, margin: "16px 0 4px" }}>{p.title}</h1>
        <div style={{ fontSize: 13, color: "var(--muted)" }}>{p.issuer} · {order.qty} 份 · {p.unit}</div>

        <div style={{ marginTop: 24, paddingTop: 18, borderTop: "1px dashed var(--line)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>应付</span>
            <span><span className="serif" style={{ fontSize: 40 }}>{order.amount}</span><span style={{ fontSize: 12, color: "var(--muted)", marginLeft: 6 }}>稻米</span></span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--muted)", marginTop: 10 }}>
            <span>收款方</span><span>{p.issuer}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--muted)", marginTop: 6 }}>
            <span>资产</span><span>稻米 · 测试</span>
          </div>
        </div>

        <form action="/api/mock/pay" method="post" style={{ marginTop: 24 }}>
          <input type="hidden" name="orderId" value={order.id} />
          <button className="btn btn-primary" style={{ width: "100%" }}>确认支付（演示）</button>
        </form>
        <p style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.8, marginTop: 12 }}>
          正式环境会跳转 xjdao.net 的收银台，由用户在乡建会话中确认；应用永远不接触用户凭证。
        </p>
      </div>
      <div style={{ marginTop: 16, fontSize: 12 }}>
        <Link href={"/p/" + p.id} style={{ color: "var(--muted)" }}>← 返回承诺页</Link>
      </div>
    </div>
  );
}
