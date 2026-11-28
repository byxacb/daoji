import Link from "next/link";
import { fmt, modeLabel, type Mode } from "@/lib/data";
import { fingerprint, listPromises, orderStats, verifyPromise } from "@/lib/db";

type NodeRow = { name: string; balance: number };

async function getNetwork() {
  const fallback = {
    nodes: 31, balance: 7485437, tasks: 6, proposals: 13,
    top: [
      { name: "北京共仁公益基金会", balance: 980000 },
      { name: "三和精舍", balance: 962639 },
      { name: "岭南彩园", balance: 961809 },
      { name: "国仁乡建", balance: 912736 },
      { name: "绿手指份额农园", balance: 467568 },
    ] as NodeRow[],
    live: false,
  };
  try {
    const [nRes, tRes, pRes] = await Promise.all([
      fetch("https://xjdao.xyz/api/nodes", { next: { revalidate: 300 } }),
      fetch("https://xjdao.xyz/api/tasks", { next: { revalidate: 300 } }),
      fetch("https://xjdao.xyz/api/proposals", { next: { revalidate: 300 } }),
    ]);
    if (!nRes.ok || !tRes.ok) return fallback;
    const nodes = (await nRes.json()).data as Array<{ name: string; grain_balance?: number }>;
    const tasks = (await tRes.json()).data as unknown[];
    const proposals = pRes.ok ? ((await pRes.json()).data as unknown[]) : [];
    const top = [...nodes]
      .map((n) => ({ name: n.name, balance: n.grain_balance || 0 }))
      .sort((a, b) => b.balance - a.balance)
      .slice(0, 5);
    return {
      nodes: nodes.length,
      balance: nodes.reduce((s, n) => s + (n.grain_balance || 0), 0),
      tasks: tasks.length,
      proposals: proposals.length,
      top,
      live: true,
    };
  } catch {
    return fallback;
  }
}

export default async function LedgerPage() {
  const net = await getNetwork();
  const max = Math.max(...net.top.map((t) => t.balance), 1);
  const rows = listPromises().map((p) => {
    const fields = { id: String(p.id), price: Number(p.price || 0), capacity: Number(p.capacity || 0), deliver_at: String(p.deliver_at || "") };
    return {
      id: String(p.id),
      title: String(p.title || ""),
      issuer: String(p.issuer || ""),
      mode: String(p.mode || "spot") as Mode,
      price: fields.price,
      capacity: fields.capacity,
      claimed: Number(p.claimed || 0),
      fulfilled: Number(orderStats(String(p.id)).fulfilled || 0),
      ok: verifyPromise(fields, String(p.signature || ""), String(p.public_key || "")),
    };
  });
  const totalCapacity = rows.reduce((s, p) => s + p.capacity, 0);
  const totalClaimed = rows.reduce((s, p) => s + p.claimed, 0);
  const totalFulfilled = rows.reduce((s, p) => s + p.fulfilled, 0);

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 80 }}>
      <div className="eyebrow">公开账本</div>
      <h1 className="h-display" style={{ fontSize: 44, margin: "12px 0 10px" }}>承诺账本</h1>
      <p className="muted" style={{ fontSize: 14, lineHeight: 1.9, maxWidth: 640 }}>
        稻米不是钱，是一张张尚未兑现的承诺。这里记录每一份承诺的容量、认领与兑现，
        也记录整个网络真实的稻米存量与任务。
      </p>

      <div className="grid gap-4 md:grid-cols-4" style={{ marginTop: 30 }}>
        {[
          [fmt(net.nodes), "乡建节点"],
          [fmt(net.balance), "稻米在账"],
          [fmt(net.tasks), "在招任务"],
          [String(totalFulfilled), "已兑现承诺"],
        ].map(([n, l]) => (
          <div key={l} className="card" style={{ padding: "20px 22px" }}>
            <div className="serif" style={{ fontSize: 28 }}>{n}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 8 }}>
        网络数据来自 xjdao.xyz 公开接口（{net.live ? "本次实时读取" : "缓存/兜底"}，截至 2026-11-28）；该接口为站内 Web API，非官方对外契约。
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.3fr_.7fr]" style={{ marginTop: 40 }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 14 }}>这一季的承诺</div>
          <div className="card" style={{ padding: "4px 22px 16px", overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr><th>承诺</th><th>发布者</th><th>稻米/份</th><th>认领</th><th>兑现</th><th>状态</th></tr>
              </thead>
              <tbody>
                {rows.map((p) => {
                  const pct = Math.round((p.claimed / p.capacity) * 100);
                  return (
                    <tr key={p.id}>
                      <td>
                        <Link href={`/p/${p.id}`} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>{p.title}</Link>
                        <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}>{modeLabel[p.mode]}</div>
                      </td>
                      <td style={{ fontSize: 12 }}>{p.issuer}</td>
                      <td>{p.price}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div className="capacity" style={{ width: 56 }}><i style={{ width: `${pct}%` }} /></div>
                          <span className="mono" style={{ fontSize: 10 }}>{p.claimed}/{p.capacity}</span>
                        </div>
                      </td>
                      <td>{p.fulfilled}</td>
                      <td><span className="tag tag-green">{p.claimed >= p.capacity ? "已满" : "在售"}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 10 }}>
            演示承诺：{totalClaimed} / {totalCapacity} 份已认领，{totalFulfilled} 份已兑现。
          </p>

          <div className="eyebrow" style={{ margin: "38px 0 14px" }}>余额最集中的 5 个节点</div>
          <div className="card" style={{ padding: 24 }}>
            {net.top.map((t) => (
              <div key={t.name} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
                  <span>{t.name}</span>
                  <span className="mono">{fmt(t.balance)}</span>
                </div>
                <div className="capacity" style={{ height: 6 }}>
                  <i style={{ width: `${Math.round((t.balance / max) * 100)}%`, background: "var(--gold)" }} />
                </div>
              </div>
            ))}
            <p style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.8, margin: "4px 0 0" }}>
              前 4 个节点合计占全网余额约 51%。余额不是「钱」，是尚未被兑现的兑付责任。
            </p>
          </div>
        </div>

        <aside>
          <div className="card" style={{ padding: 24 }}>
            <div className="eyebrow">怎么验签</div>
            <p style={{ fontSize: 12, lineHeight: 1.9, color: "var(--muted)", margin: "10px 0 14px" }}>
              每条承诺都会生成 canonical JSON（键排序、无空白），由发布者 Ed25519 私钥签名。
              任何人可用公钥复算哈希并验签。
            </p>
            <div className="mono" style={{ fontSize: 10, lineHeight: 1.8, background: "rgba(30,91,67,.05)", border: "1px solid var(--line)", borderRadius: 10, padding: 12, wordBreak: "break-all" }}>
              ed25519 pub: {fingerprint()}
            </div>
            <pre className="mono" style={{ fontSize: 10, lineHeight: 1.7, background: "rgba(30,91,67,.05)", border: "1px solid var(--line)", borderRadius: 10, padding: 12, overflowX: "auto", marginTop: 10 }}>
{JSON.stringify({ id: "tomato-apeng", price: 30, capacity: 40, deliver_at: "2026-11-29T18:00+08:00" }, null, 2)}
            </pre>
            <p style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.7, marginTop: 10 }}>
              v1 先做签名 JSON 与公开验签；v2 计划写入 AT Protocol 的 xyz.xjdao.promise 记录，让承诺跟着 DID 走。
            </p>
          </div>

          <div className="card" style={{ padding: 24, marginTop: 16 }}>
            <div className="eyebrow">我们不改什么</div>
            <ul style={{ fontSize: 12, lineHeight: 2, color: "var(--muted)", paddingLeft: 18, margin: "10px 0 0" }}>
              <li>不增发、不转账稻米</li>
              <li>不做平台资金池、不抽成</li>
              <li>不提供法币兑换或提现</li>
              <li>不把凭证做成可交易资产</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
