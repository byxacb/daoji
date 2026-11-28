import Link from "next/link";

const cards = [
  {
    href: "/",
    tag: "社区经济",
    title: "稻季",
    line: "用稻米，认领一季。",
    desc: "收成/房间/课程 → 有限承诺 → 稻米认领 → 凭证 → 核销。唯一让买家与卖家都在稻米网络内的方案。",
    score: "4.43",
    img: "/img/tomato.jpg",
    color: "#1e5b43",
  },
  {
    href: "/lab/culture",
    tag: "文创文旅",
    title: "一缸",
    line: "这一缸，染完即止。",
    desc: "一次染缸 = 20 条限量承诺；先卖后染；每条布一张可验真的缸证。解决假货与淡季现金流。",
    score: "4.15",
    img: "/img/indigo.jpg",
    color: "#1c3550",
  },
  {
    href: "/lab/agritech",
    tag: "农业科技",
    title: "码上",
    line: "一张会说话的标签。",
    desc: "新规数字标签：实体标签 + 可扫码数字页 + 修改留痕。把小农的合规成本变成一次录入。",
    score: "4.35",
    img: "",
    color: "#8a5a1e",
  },
  {
    href: "/lab/co-create",
    tag: "文创文旅 · 游民",
    title: "共事",
    line: "住下来，一起做成一件事。",
    desc: "把技能换宿写成契约：交付物、里程碑、验收、凭证。游民有项目，host 有交付，社区有过客变创客。",
    score: "4.30",
    img: "",
    color: "#a34a2a",
  },
];

export default function Lab() {
  return (
    <div className="container" style={{ paddingTop: 44, paddingBottom: 80 }}>
      <div className="eyebrow">内部 · 赛道实验室</div>
      <h1 className="h-display" style={{ fontSize: "clamp(36px,5vw,56px)", margin: "12px 0 12px" }}>
        三个方向，<br />一个底座。
      </h1>
      <p className="muted" style={{ fontSize: 14, lineHeight: 1.95, maxWidth: 660 }}>
        同一套能力——Semi 身份、稻米支付、可验证凭证、广场分享——可以长出三种产品。
        这一页不是提交作品，是给你拍板用的：看场景、看买家、看供给侧是否在稻米网络内。
      </p>

      <div className="grid gap-6 md:grid-cols-3" style={{ marginTop: 34 }}>
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="card promise-card" style={{ display: "block", overflow: "hidden" }}>
            <div style={{ aspectRatio: "16/10", background: c.img ? undefined : `linear-gradient(135deg, #e8d9b8, #c9a86a)`, overflow: "hidden", position: "relative" }}>
              {c.img ? (
                <img src={c.img} alt={c.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ height: "100%", display: "grid", placeItems: "center" }}>
                  <div style={{ background: "#fffdf6", border: "1px solid rgba(43,33,24,.25)", padding: "14px 18px", borderRadius: 4, transform: "rotate(-2deg)", textAlign: "center" }}>
                    <div className="serif" style={{ fontSize: 16, color: "#2b2118" }}>苍山百花蜜</div>
                    <div className="mono" style={{ fontSize: 7, color: "#8a5a1e", marginTop: 4 }}>DIGITAL LABEL · SCAN</div>
                  </div>
                </div>
              )}
              <span className="tag" style={{ position: "absolute", top: 12, left: 12, background: "rgba(251,249,243,.92)" }}>{c.tag}</span>
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <h2 className="serif" style={{ fontSize: 23, margin: 0 }}>{c.title}</h2>
                <span className="serif" style={{ fontSize: 20, color: c.color }}>{c.score}</span>
              </div>
              <div style={{ fontSize: 12, color: c.color, marginTop: 4 }}>{c.line}</div>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.9, margin: "10px 0 0" }}>{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="card" style={{ marginTop: 34, padding: "8px 22px 14px", overflowX: "auto" }}>
        <table className="table">
          <thead>
            <tr><th>方案</th><th>买家</th><th>供给侧</th><th>稻米流</th><th>36h 难度</th><th>最大风险</th></tr>
          </thead>
          <tbody>
            <tr><td>稻季</td><td>有稻米的成员</td><td>乡建节点（在网内）</td><td>强：认领付款</td><td>中</td><td>需要 1 个真实农人/节点</td></tr>
            <tr><td>一缸</td><td>有稻米的成员</td><td>外部工坊（需节点代收）</td><td>中：需代收代结</td><td>中</td><td>工坊拿到稻米花不出去</td></tr>
            <tr><td>码上</td><td>节点/合作社</td><td>节点/小农（在网内）</td><td>中：标签包付费</td><td>中高</td><td>法规准确性 + 真实产品数据</td></tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 26, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link href="/" className="btn btn-primary">回稻季</Link>
        <Link href="/lab/culture" className="btn">一缸</Link>
        <Link href="/lab/agritech" className="btn">码上</Link>
      </div>
      <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 18, lineHeight: 1.8 }}>
        评分是我的判断（±0.3），用于比较，不是评委打分。概念页均为演示素材，合作方待确认。
      </p>
    </div>
  );
}
