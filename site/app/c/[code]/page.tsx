import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { currentUser, requestBase } from "@/lib/auth";
import { getClaimCode, getOrder, getPromiseById, getUser } from "@/lib/db";
import { ClaimCodeButton } from "@/components/claim-code-button";

const label: Record<string, string> = { pending: "待支付", paid: "待交付", fulfilled: "已兑现" };

export default async function ClaimByCode({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const row = getClaimCode(decodeURIComponent(code));
  if (!row) notFound();
  const order = getOrder(row.order_id);
  const promise = order ? getPromiseById(order.promise_id) : null;
  if (!order || !promise) notFound();
  const user = await currentUser();
  const claimedBy = row.claimed_by ? getUser(row.claimed_by) : null;
  const isMine = Boolean(user && row.claimed_by === user.id);
  const base = await requestBase();
  const qr = await QRCode.toString(base + "/c/" + row.code, { type: "svg", margin: 0, width: 132, color: { dark: "#1b2a23", light: "#fffdf6" } });

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 820 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22, gap: 12, flexWrap: "wrap" }}>
        <div>
          <div className="eyebrow">一份被认领的承诺</div>
          <h1 className="h-display" style={{ fontSize: 34, margin: "8px 0 0" }}>
            {isMine ? "这是你的。" : row.claimed_by ? "这份已经名花有主。" : "有人给你留了一份。"}
          </h1>
        </div>
        <Link href="/market#promises" className="btn btn-sm">逛逛</Link>
      </div>

      <div className="deed">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
          <div>
            <div className="serif" style={{ fontSize: 25, letterSpacing: ".12em" }}>领取凭证</div>
            <div className="mono" style={{ fontSize: 9, letterSpacing: ".16em", color: "var(--muted)", marginTop: 5 }}>CLAIM CERTIFICATE · DAO JI</div>
          </div>
          <div className="mono" style={{ fontSize: 10, color: "var(--muted)", textAlign: "right", whiteSpace: "nowrap" }}>
            {row.code}<br />{new Date(row.created_at).toISOString().slice(0, 10)}
          </div>
        </div>

        <div style={{ height: 1, background: "rgba(178,58,46,.2)", margin: "18px 0 20px" }} />

        <div className="grid gap-8 md:grid-cols-[1.35fr_.65fr]">
          <div>
            <div className="eyebrow">承诺</div>
            <h2 className="serif" style={{ fontSize: 25, lineHeight: 1.4, margin: "8px 0 14px" }}>{promise.title}</h2>
            <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(130px,1fr))", fontSize: 12 }}>
              {[
                ["来自", promise.issuer + " · " + String(promise.issuer_meta).split(" · ")[0]],
                ["份量", promise.unit],
                ["交付窗口", promise.deliver_at],
                ["怎么拿到", promise.deliver_note],
                ["领取人", claimedBy ? "@" + (claimedBy.handle || claimedBy.name) : "待领取"],
                ["状态", label[order.status] || order.status],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontSize: 9, letterSpacing: ".1em", color: "var(--muted)" }}>{k}</div>
                  <div className="serif" style={{ fontSize: 14, marginTop: 3 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, paddingTop: 12, borderTop: "1px dashed rgba(178,58,46,.25)", fontSize: 11, color: "var(--muted)", lineHeight: 1.8 }}>
              {promise.risk}
              <br />这份由节点采购并赠予成员；稻米已由节点支付，领取人不需要有稻米。
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <div dangerouslySetInnerHTML={{ __html: qr }} style={{ width: 132, height: 132 }} />
            <div className="seal">{isMine || row.claimed_by ? "已领取" : "待领取"}</div>
          </div>
        </div>

        <div style={{ marginTop: 20, paddingTop: 12, borderTop: "1px solid rgba(178,58,46,.18)", display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--muted)", flexWrap: "wrap", gap: 8 }}>
          <span>出示此页给发布者，或让发布者在发布者台核销。</span>
          <span className="mono">order {order.id} · {label[order.status] || order.status}</span>
        </div>
      </div>

      <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        {!user && <a className="btn btn-primary" href={"/login?next=" + encodeURIComponent("/c/" + row.code)}>登录后领取</a>}
        {user && !row.claimed_by && <ClaimCodeButton code={row.code} />}
        {isMine && <Link href="/ledger" className="btn btn-primary">看承诺账本</Link>}
        <Link href="/" className="btn btn-ghost">回稻季</Link>
      </div>

      <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 18, lineHeight: 1.8 }}>
        {user && !row.claimed_by ? "领取后，这份承诺会记在你的身份下；发布者交付时核销。" : "一个领取码只能被一个身份领取。"}
      </p>
    </div>
  );
}
