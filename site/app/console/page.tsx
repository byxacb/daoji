import Link from "next/link";
import { currentUser, requestBase } from "@/lib/auth";
import { getPromiseById, listClaimCodes, listOrdersWithBuyer, orderStats } from "@/lib/db";
import { FulfillTable } from "@/components/fulfill-table";
import { ShareCard } from "@/components/share-card";
import { CodeList } from "@/components/code-list";



export default async function Console({ searchParams }: { searchParams: Promise<{ paid?: string }> }) {
  const sp = await searchParams;
  const user = await currentUser();
  const promise = getPromiseById("tomato-apeng");

  if (!user) {
    return (
      <div className="container" style={{ paddingTop: 60, paddingBottom: 90, maxWidth: 640 }}>
        <div className="eyebrow">发布者台</div>
        <h1 className="h-display" style={{ fontSize: 38, margin: "12px 0 10px" }}>先登录，再管理你的承诺。</h1>
        <p className="muted" style={{ fontSize: 14, lineHeight: 1.9 }}>
          核销需要确认你是发布者本人。演示环境可以直接用演示账号登录。
        </p>
        <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
          <Link href="/login?next=/console" className="btn btn-primary">用乡建身份登录</Link>
          <Link href="/console/new" className="btn">先发布一份</Link>
        </div>
      </div>
    );
  }

  if (!promise || promise.owner_user_id !== user.id) {
    return (
      <div className="container" style={{ paddingTop: 60, paddingBottom: 90, maxWidth: 640 }}>
        <div className="eyebrow">发布者台</div>
        <h1 className="h-display" style={{ fontSize: 36, margin: "12px 0 10px" }}>这个账号还没有承诺。</h1>
        <p className="muted" style={{ fontSize: 14, lineHeight: 1.9 }}>发布第一份承诺，或者用演示账号登录查看「阿鹏的番茄」。</p>
        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          <Link href="/console/new" className="btn btn-primary">新建承诺</Link>
          <form action="/auth/logout" method="post"><button className="btn btn-ghost">换个账号</button></form>
        </div>
      </div>
    );
  }

  const stats = orderStats(promise.id);
  const rows = listOrdersWithBuyer(promise.id).map((o) => ({
    id: o.id, claim_code: o.claim_code, buyer: "@" + (o.handle || o.name || "成员"),
    qty: o.qty, amount: o.amount, status: o.status, created_at: o.created_at, transaction_id: o.transaction_id,
  }));
  const paid = Number(stats.total || 0) - Number(stats.fulfilled || 0) - Number(stats.pending || 0);
  const base = await requestBase();
  const bulkOrders = listOrdersWithBuyer(promise.id).filter((o) => Number(o.qty) > 1 && (o.status === "paid" || o.status === "fulfilled"));
  const shareText = promise.title + "。" + promise.story.slice(0, 48) + " " + promise.unit + "换 " + promise.price + " 稻米，" + promise.deliver_note + "。还剩 " + Math.max(0, promise.capacity - promise.claimed) + " 份。\n" + base + "/p/" + promise.id;

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 80 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
        <div>
          <div className="eyebrow">发布者台</div>
          <h1 className="h-display" style={{ fontSize: 38, margin: "10px 0 6px" }}>{promise.issuer}的发布台</h1>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
            {promise.issuer_meta} · @{user.handle || user.name} {process.env.DEMO_MODE === "1" && "· 演示模式"}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Link href={"/p/" + promise.id} className="btn btn-sm">看买家视角</Link>
          <a href="/poster" target="_blank" rel="noreferrer" className="btn btn-sm">打印海报</a>
          <Link href="/console/new" className="btn btn-sm btn-primary">+ 新建承诺</Link>
        </div>
      </div>

      {sp.paid && (
        <div style={{ marginTop: 18, background: "rgba(30,91,67,.08)", border: "1px solid rgba(30,91,67,.25)", borderRadius: 12, padding: "12px 16px", fontSize: 13 }}>
          已支付：{bulkOrders.find((o) => o.id === sp.paid)?.qty || 0} 个领取码已生成。往下翻，复制给成员。
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-4" style={{ marginTop: 28 }}>
        {[
          [String(stats.pending || 0), "待支付"],
          [String(paid), "待核销"],
          [String(stats.fulfilled || 0), "已兑现"],
          [String(stats.rice || 0), "收到稻米"],
        ].map(([n, l]) => (
          <div key={l} className="card" style={{ padding: "18px 20px" }}>
            <div className="serif" style={{ fontSize: 30 }}>{n}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.35fr_.65fr]" style={{ marginTop: 26 }}>
        <div className="card" style={{ padding: "8px 22px 18px", overflowX: "auto" }}>
          <FulfillTable rows={rows} />
          <p style={{ fontSize: 11, color: "var(--muted)", margin: "12px 4px 0", lineHeight: 1.8 }}>
            核销只改承诺状态，不动稻米账本；稻米在付款时已直达你的收款钱包。
          </p>

          {bulkOrders.length > 0 && (
            <div style={{ marginTop: 20, borderTop: "1px solid var(--line)", paddingTop: 16 }}>
              <div className="eyebrow">领取码 · 发给成员</div>
              {bulkOrders.map((o) => (
                <div key={o.id} style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 12, marginBottom: 8 }}>
                    订单 {o.claim_code} · {o.qty} 份 · {o.status === "fulfilled" ? "已兑现" : "待交付"}
                  </div>
                  <CodeList
                    base={base}
                    codes={listClaimCodes(o.id).map((c) => ({
                      code: String(c.code),
                      claimed_by: c.claimed_by ? String(c.claimed_by) : null,
                      handle: c.handle ? String(c.handle) : null,
                    }))}
                  />
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
            <a href="/console/bulk" className="btn btn-sm">批量采购 / 发给成员</a>
          </div>
        </div>

        <div>
          <ShareCard text={shareText} composeUrl="https://xjdao.net/compose" />
          <div className="card" style={{ padding: 22, marginTop: 16 }}>
            <div className="eyebrow">下一份承诺</div>
            <p style={{ fontSize: 13, lineHeight: 1.9, margin: "10px 0 12px" }}>
              把下一季的收成也挂出去：说 30 秒，AI 写成草稿，你改完再发。
            </p>
            <Link href="/console/new" className="btn btn-sm">去写</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
