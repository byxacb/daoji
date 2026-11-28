import Link from "next/link";
import { notFound } from "next/navigation";
import { modeLabel, promises as seedPromises, rmb, type Mode } from "@/lib/data";
import { getPromiseById, orderStats } from "@/lib/db";
import { ClaimButton } from "@/components/claim-button";

export default async function PromisePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = getPromiseById(id);
  if (!row) notFound();
  const seed = seedPromises.find((s) => s.id === id);
  const stats = orderStats(id);
  const p = {
    id: row.id,
    title: row.title,
    issuer: row.issuer,
    issuerMeta: row.issuer_meta,
    mode: row.mode as Mode,
    image: row.image,
    story: row.story,
    unit: row.unit,
    price: row.price as number,
    capacity: row.capacity as number,
    claimed: row.claimed as number,
    deliverAt: row.deliver_at,
    deliverNote: row.deliver_note,
    risk: row.risk,
    signature: row.signature,
    updates: seed?.updates ?? [],
    fulfilled: Number(stats.fulfilled || 0),
  };
  const remaining = Math.max(0, p.capacity - p.claimed);
  const pct = Math.min(100, Math.round((p.claimed / p.capacity) * 100));

  return (
    <article className="container" style={{ paddingTop: 28, paddingBottom: 70 }}>
      <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 26 }}>
        <Link href="/">稻季</Link> <span style={{ opacity: .4 }}>/</span>{" "}
        <Link href="/market#promises">在售承诺</Link> <span style={{ opacity: .4 }}>/</span>{" "}
        <span>{modeLabel[p.mode]}</span>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.35fr_.65fr]">
        <div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="tag tag-green">{modeLabel[p.mode]}</span>
            <span className="tag">{p.issuerMeta}</span>
            <span className="tag">还剩 {remaining} 份</span>
          </div>
          <h1 className="h-display" style={{ fontSize: "clamp(34px, 4.6vw, 52px)", margin: "18px 0 18px" }}>
            {p.title}
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.9, color: "var(--muted)", maxWidth: 640 }}>
            {p.story}
          </p>

          <div style={{ marginTop: 30, borderRadius: 22, overflow: "hidden", border: "1px solid var(--line)" }}>
            <img src={p.image} alt={p.title} style={{ width: "100%", display: "block", aspectRatio: "16/9", objectFit: "cover" }} />
          </div>

          <section style={{ marginTop: 42 }}>
            <div className="eyebrow">承诺人</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: "var(--green)", color: "#f7f4eb", display: "grid", placeItems: "center", fontFamily: "var(--serif)", fontSize: 18 }}>
                {p.issuer.slice(0, 1)}
              </div>
              <div>
                <div className="serif" style={{ fontSize: 18 }}>{p.issuer}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{p.issuerMeta}</div>
              </div>
            </div>
          </section>

          <section style={{ marginTop: 40, display: "grid", gap: 0 }}>
            <div className="eyebrow">交付</div>
            <div className="grid gap-6 md:grid-cols-2" style={{ marginTop: 14 }}>
              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>交付窗口</div>
                <div className="serif" style={{ fontSize: 19, marginTop: 6 }}>{p.deliverAt}</div>
              </div>
              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>怎么拿到</div>
                <div className="serif" style={{ fontSize: 19, marginTop: 6 }}>{p.deliverNote}</div>
              </div>
            </div>
          </section>

          <section style={{ marginTop: 34, border: "1px solid rgba(178,58,46,.25)", background: "rgba(178,58,46,.035)", borderRadius: 16, padding: "22px 24px" }}>
            <div className="eyebrow" style={{ color: "var(--seal)" }}>风险条款 · 先读完再认领</div>
            <p style={{ fontSize: 14, lineHeight: 1.9, margin: "10px 0 0" }}>{p.risk}</p>
            <p style={{ fontSize: 12, lineHeight: 1.8, color: "var(--muted)", margin: "10px 0 0" }}>
              稻米只换实物与服务，不兑法币。承诺不可转让、不可质押，不构成任何投资收益。
            </p>
          </section>

          {p.updates.length > 0 && (
            <section style={{ marginTop: 42 }}>
              <div className="eyebrow">田间更新</div>
              <div style={{ marginTop: 16, display: "grid", gap: 0 }}>
                {p.updates.map((u, i) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "92px 1fr", gap: 18, padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                    <div className="mono" style={{ fontSize: 11, color: "var(--muted)", paddingTop: 3 }}>{u.at}</div>
                    <div style={{ fontSize: 14, lineHeight: 1.8 }}>{u.text}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section style={{ marginTop: 40 }}>
            <div className="eyebrow">兑现记录</div>
            <div style={{ display: "flex", gap: 28, marginTop: 14, alignItems: "baseline" }}>
              <div><span className="serif" style={{ fontSize: 30 }}>{p.fulfilled}</span><span style={{ fontSize: 12, color: "var(--muted)", marginLeft: 6 }}>份已兑现</span></div>
              <div><span className="serif" style={{ fontSize: 30 }}>{p.claimed}</span><span style={{ fontSize: 12, color: "var(--muted)", marginLeft: 6 }}>份已认领</span></div>
              <div><span className="serif" style={{ fontSize: 30 }}>{p.claimed ? Math.round((p.fulfilled / p.claimed) * 100) : 0}%</span><span style={{ fontSize: 12, color: "var(--muted)", marginLeft: 6 }}>兑付率</span></div>
            </div>
            <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 8 }}>只统计真实订单；未被核销的认领不会算作兑现。</p>
          </section>

          <section style={{ marginTop: 40, paddingTop: 20, borderTop: "1px solid var(--line)", fontSize: 12, color: "var(--muted)", lineHeight: 1.9 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span className="tag tag-green">已签名</span>
              <span className="mono" style={{ wordBreak: "break-all" }}>
                {p.signature.length > 34 ? p.signature.slice(0, 24) + "…" + p.signature.slice(-8) : p.signature}
              </span>
            </div>
            <p style={{ margin: "8px 0 0" }}>
              承诺内容的哈希由发布者密钥签名，可在 <Link href="/ledger" style={{ textDecoration: "underline" }}>承诺账本</Link> 公开验签。
              演示期使用测试稻米，不涉及真钱。
            </p>
          </section>
        </div>

        <aside>
          <div className="card" style={{ padding: 26, position: "sticky", top: 88 }}>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>认领一份</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 6 }}>
              <span className="serif" style={{ fontSize: 44, fontWeight: 600 }}>{p.price}</span>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>稻米</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>约 ¥{rmb(p.price)} · {p.unit}</div>

            <div style={{ margin: "20px 0 8px", display: "flex", justifyContent: "space-between", fontSize: 12 }}>
              <span>已认领 {p.claimed} / {p.capacity}</span>
              <span className="mono">{remaining} 份剩余</span>
            </div>
            <div className="capacity"><i style={{ width: `${pct}%` }} /></div>

            <div style={{ marginTop: 24 }}>
              <ClaimButton promiseId={p.id} price={p.price} remaining={remaining} />
            </div>
            <p style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.7, margin: "12px 0 0" }}>
              下一步：用乡建数字身份登录 → 跳转稻米收银台 → 回到这里领取凭证。
            </p>

            <div style={{ borderTop: "1px solid var(--line)", marginTop: 20, paddingTop: 16, fontSize: 11, color: "var(--muted)", lineHeight: 1.9 }}>
              <div>· 稻米直接进入发布者钱包</div>
              <div>· 平台不抽成、不碰钱</div>
              <div>· 交付前可随时联系发布者</div>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
