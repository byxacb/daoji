import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { fingerprint, getOrder, getPromiseById, getUser, verifyPromise } from "@/lib/db";
import { requestBase } from "@/lib/auth";
import { promises as seedPromises } from "@/lib/data";

const label: Record<string, string> = { pending: "待支付", paid: "待交付", fulfilled: "已兑现" };

export default async function ClaimPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const base = await requestBase();
  const order = getOrder(id);
  const demo = id === "demo";

  let p: any;
  let buyer = "@演示用户";
  let qty = 2;
  let amount = 60;
  let serial = "DJ-2026-0012";
  let status = "paid";
  let tx = "mock_tx_demo";

  if (demo) {
    const s = seedPromises[0];
    p = { ...s, issuer_meta: s.issuerMeta, deliver_at: s.deliverAt, deliver_note: s.deliverNote, public_key: "" };
  } else if (order) {
    p = getPromiseById(order.promise_id);
    if (!p) notFound();
    const u = getUser(order.user_id);
    buyer = u ? "@" + (u.handle || u.name || "成员") : "@成员";
    qty = order.qty;
    amount = order.amount;
    serial = order.claim_code;
    status = order.status;
    tx = order.transaction_id || "—";
  } else {
    notFound();
  }

  const qr = await QRCode.toString(base + "/claim/" + (order?.id || id), {
    type: "svg", margin: 0, width: 148, color: { dark: "#1b2a23", light: "#fffdf6" },
  });
  const sigShort = String(p.signature || "").replace(/^ed25519:/, "").slice(0, 10) + "…";
  const verified = !demo && p.signature && p.public_key
    ? verifyPromise({ id: p.id, price: p.price, capacity: p.capacity, deliver_at: p.deliver_at }, p.signature, p.public_key)
    : false;
  const isMock = String(tx).startsWith("mock") || process.env.DEMO_MODE === "1";

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 900 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26, flexWrap: "wrap", gap: 12 }}>
        <div>
          <div className="eyebrow">{status === "pending" ? "待支付" : "认领凭证"}</div>
          <h1 className="h-display" style={{ fontSize: 34, margin: "8px 0 0" }}>
            {status === "fulfilled" ? "这一份，已经兑现。" : "这是你的凭证。"}
          </h1>
        </div>
        <Link href="/market#promises" className="btn btn-sm">再逛逛</Link>
      </div>

      <div className="deed">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
          <div>
            <div className="serif" style={{ fontSize: 26, letterSpacing: ".14em", fontWeight: 600 }}>认领凭证</div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: ".18em", color: "var(--muted)", marginTop: 6 }}>
              CERTIFICATE OF CLAIM · DAO JI
            </div>
          </div>
          <div className="mono" style={{ fontSize: 11, color: "var(--muted)", textAlign: "right", whiteSpace: "nowrap", flexShrink: 0 }}>
            No. {serial}<br />{new Date().toISOString().slice(0, 10)} · 测试稻米
          </div>
        </div>

        <div style={{ height: 1, background: "rgba(178,58,46,.2)", margin: "22px 0 26px" }} />

        <div className="grid gap-8 md:grid-cols-[1.4fr_.6fr]">
          <div>
            <div className="eyebrow">承诺</div>
            <h2 className="serif" style={{ fontSize: 27, lineHeight: 1.35, margin: "8px 0 18px", fontWeight: 600 }}>
              {p.title}
            </h2>
            <div className="grid gap-6" style={{ fontSize: 13, gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))" }}>
              {[
                ["认领人", buyer],
                ["发布者", p.issuer + " · " + String(p.issuer_meta || "").split(" · ")[0]],
                ["份数", qty + " 份 · " + p.unit],
                ["支付", amount + " 稻米"],
                ["交付窗口", p.deliver_at],
                ["交付方式", p.deliver_note],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontSize: 10, letterSpacing: ".12em", color: "var(--muted)", textTransform: "uppercase" }}>{k}</div>
                  <div className="serif" style={{ fontSize: 15, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px dashed rgba(178,58,46,.28)", fontSize: 11, color: "var(--muted)", lineHeight: 1.9 }}>
              {p.risk}
              <br />稻米不兑法币；凭证不可转让，不可质押。
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
            <div dangerouslySetInnerHTML={{ __html: qr }} style={{ width: 148, height: 148 }} />
            <div className="seal">稻季<br />{label[status] || "已认领"}</div>
            <div className="mono" style={{ fontSize: 9, color: "var(--muted)", textAlign: "center", lineHeight: 1.7 }}>
              {demo ? "演示凭证" : verified ? "签名已验证" : "签名待核验"}<br />
              ed25519:{demo ? sigShort : fingerprint()}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 28, paddingTop: 14, borderTop: "1px solid rgba(178,58,46,.18)", display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--muted)", flexWrap: "wrap", gap: 8 }}>
          <span>出示此页给发布者，或让发布者在「发布者台」核销编号。</span>
          <span className="mono">tx: {tx} · {label[status]}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 26, flexWrap: "wrap" }}>
        {status === "pending" && order?.checkout_url && (
          <a href={order.checkout_url} className="btn btn-primary">去支付 {amount} 稻米</a>
        )}
        {status === "paid" && <Link href="/console" className="btn btn-primary">让发布者核销</Link>}
        {status === "fulfilled" && <Link href="/ledger" className="btn btn-primary">看承诺账本</Link>}
        <Link href="/ledger" className="btn">承诺账本</Link>
        <Link href={"/p/" + p.id} className="btn btn-ghost">回到承诺页</Link>
      </div>

      <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 22, lineHeight: 1.8 }}>
        {isMock
          ? "演示凭证：本页使用测试稻米，不涉及真钱。付款与核销均走演示适配器，UI 不假装已接入生产。"
          : "凭证由发布者 Ed25519 签名，可在承诺账本公开验签。"}
      </p>
    </div>
  );
}
