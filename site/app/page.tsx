import Link from "next/link";
import { promises as seedPromises, network, fmt, type Mode, type PromiseItem } from "@/lib/data";
import { PromiseCard } from "@/components/promise-card";
import { listPromises } from "@/lib/db";

export default function Home() {
  const rows = listPromises();
  const promises: PromiseItem[] = rows.length
    ? rows.map((r) => {
        const seed = seedPromises.find((s) => s.id === r.id);
        return {
          id: r.id,
          title: r.title,
          issuer: r.issuer,
          issuerMeta: r.issuer_meta,
          mode: r.mode as Mode,
          category: r.category,
          image: r.image,
          story: r.story,
          unit: r.unit,
          price: Number(r.price),
          capacity: Number(r.capacity),
          claimed: Number(r.claimed),
          deliverAt: r.deliver_at,
          deliverNote: r.deliver_note,
          risk: r.risk,
          signature: r.signature,
          updates: seed?.updates ?? [],
          fulfilled: 0,
        };
      })
    : seedPromises;
  const featured = promises[0];
  return (
    <>
      <section className="container" style={{ paddingTop: 60, paddingBottom: 30 }}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div className="fade-up">
            <div className="eyebrow">乡建 DAO · 社区经济实验</div>
            <h1 className="h-display" style={{ fontSize: "clamp(42px, 6.4vw, 72px)", margin: "18px 0 22px" }}>
              用稻米，<br />认领一季。
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.9, color: "var(--muted)", maxWidth: 460 }}>
              31 个节点、749 万稻米，却常常「有米没处花」。
              稻季把每一份收成、每一间房、每一堂课，变成一张有限、可验证的承诺——
              你先认领，农人再交付。
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 30, flexWrap: "wrap" }}>
              <Link href="#promises" className="btn btn-primary">逛逛这一季</Link>
              <Link href="/console/new" className="btn">我是发布者</Link>
            </div>
            <div style={{ display: "flex", gap: 34, marginTop: 44, flexWrap: "wrap" }}>
              {[
                ["31", "个乡建节点"],
                ["749 万", "稻米在账"],
                ["0", "平台抽成"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="serif" style={{ fontSize: 26, fontWeight: 600 }}>{n}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: ".08em", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <Link href={`/p/${featured.id}`} className="card promise-card fade-up" style={{ display: "block", position: "relative" }}>
            <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
              <img src={featured.image} alt={featured.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <span className="tag" style={{ position: "absolute", top: 16, left: 16, background: "rgba(251,249,243,.94)" }}>
                本周 · 大理银桥
              </span>
            </div>
            <div style={{ padding: "22px 24px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)" }}>
                <span>阿鹏 · 两亩露地</span>
                <span className="mono">剩 {featured.capacity - featured.claimed} 份</span>
              </div>
              <h2 className="serif" style={{ fontSize: 24, margin: "10px 0 6px", fontWeight: 600 }}>{featured.title}</h2>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 16 }}>
                <div>
                  <span className="serif" style={{ fontSize: 34, fontWeight: 600 }}>{featured.price}</span>
                  <span style={{ fontSize: 12, color: "var(--muted)", marginLeft: 6 }}>稻米 / 5 斤</span>
                </div>
                <span className="tag tag-seal">今晚可自提</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="section" id="promises">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">在售承诺</div>
              <h2 className="section-title" style={{ marginTop: 10 }}>这一季，可以认领什么</h2>
            </div>
            <p className="muted" style={{ fontSize: 13, maxWidth: 320, lineHeight: 1.8 }}>
              每一份都有明确的份量、稻米价、交付窗口与风险条款。卖完即下架，不制造无限货架。
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {promises.map((p) => <PromiseCard key={p.id} item={p} />)}
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 20 }}>
        <div style={{ background: "var(--green-deep)", color: "#f7f4eb", borderRadius: 26, padding: "44px 40px" }}>
          <div className="grid gap-10 md:grid-cols-[1.1fr_1.6fr] items-center">
            <div>
              <div className="eyebrow" style={{ color: "rgba(247,244,235,.55)" }}>今天的网络</div>
              <h2 className="serif" style={{ fontSize: 30, lineHeight: 1.4, margin: "12px 0 4px", fontWeight: 600 }}>
                有 749 万稻米，<br />却只有 1 笔在途交易。
              </h2>
              <p style={{ fontSize: 13, lineHeight: 1.9, color: "rgba(247,244,235,.72)", maxWidth: 380 }}>
                稻米不缺发行，缺的是出口。兑换不销毁，存量只会越积越多；
                于是「通胀」不表现为涨价，而表现为兑付的队伍越来越长。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {[
                [fmt(network.nodes), "乡建节点"],
                [fmt(network.balance), "稻米在账"],
                [fmt(network.tasks), "在招任务"],
                ["51%", "余额集中在前 4 节点"],
              ].map(([n, l]) => (
                <div key={l} style={{ borderTop: "1px solid rgba(247,244,235,.18)", paddingTop: 14 }}>
                  <div className="serif" style={{ fontSize: 30, fontWeight: 600 }}>{n}</div>
                  <div style={{ fontSize: 11, color: "rgba(247,244,235,.6)", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30, paddingTop: 18, borderTop: "1px solid rgba(247,244,235,.14)", fontSize: 11, color: "rgba(247,244,235,.55)" }}>
            <span>数据抓取于 {network.fetchedAt} · 来自 xjdao.xyz 公开接口</span>
            <Link href="/ledger" style={{ color: "#f7f4eb" }}>看承诺账本 →</Link>
          </div>
        </div>
      </section>

      <section className="section" id="why">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">机制</div>
              <h2 className="section-title" style={{ marginTop: 10 }}>为什么是承诺，不是商城</h2>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ["01", "有限", "每份承诺都有容量与交付期。卖完就下架，卖不掉就过期——不制造一个无限货架，也不假装供给是无限的。"],
              ["02", "可验", "发布者用密钥签名，承诺内容可公开验签；每一次兑现、延期、减产都记在账本上。信用不是评分，是记录。"],
              ["03", "直达", "稻米直接进入发布者的收款钱包，平台不碰钱、不抽成。每个节点可以自己部署一套，联邦式地互相发现。"],
            ].map(([n, t, d]) => (
              <div key={n} style={{ borderTop: "1px solid var(--line)", paddingTop: 22 }}>
                <div className="mono" style={{ fontSize: 11, color: "var(--gold)" }}>{n}</div>
                <h3 className="serif" style={{ fontSize: 22, margin: "10px 0 10px", fontWeight: 600 }}>{t}</h3>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.9, margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 80 }}>
        <div className="card" style={{ padding: "38px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <div>
            <div className="eyebrow">给第一个节点</div>
            <h2 className="serif" style={{ fontSize: 26, margin: "8px 0 6px", fontWeight: 600 }}>今晚挂 10 份，明天就能兑现。</h2>
            <p className="muted" style={{ fontSize: 13, margin: 0 }}>说 30 秒，AI 帮你写成一份承诺；稻米进你自己的钱包。</p>
          </div>
          <Link href="/console/new" className="btn btn-primary">发布第一份承诺</Link>
        </div>
      </section>
    </>
  );
}
