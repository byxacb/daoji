import Link from "next/link";

export default function HowPage() {
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 980 }}>
      <div className="eyebrow">机制说明 · 给评委的 90 秒</div>
      <h1 className="h-display" style={{ fontSize: "clamp(36px,5vw,56px)", margin: "14px 0 18px" }}>
        为什么是承诺，<br />不是商城。
      </h1>
      <p style={{ fontSize: 16, lineHeight: 1.95, color: "var(--muted)", maxWidth: 680 }}>
        乡建 DAO 有 31 个节点、749 万稻米，却没有商城，也不打算做平台电商。
        这不是缺陷，是约束。约束决定了产品只能长成一种样子：把供给变成有限、可验证、可兑现的承诺。
      </p>

      <div className="grid gap-5 md:grid-cols-3" style={{ marginTop: 36 }}>
        {[
          ["没有商城", "兑换靠发信息、人对人、线下完成。缺的不是交易工具，是「可兑清单」与「交付凭证」。"],
          ["稻米不兑钱", "不能充值、不能提现、不能与法币发生关系。它只能换实物与服务，所以必须以「交付」收尾。"],
          ["不能发米", "公开接口只有收银台建单/查单。任何「完成任务自动发奖励」的设计都是假的，我们不装作有。"],
        ].map(([t, d]) => (
          <div key={t} className="card" style={{ padding: 22 }}>
            <div className="serif" style={{ fontSize: 20, marginBottom: 8 }}>{t}</div>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.9, margin: 0 }}>{d}</p>
          </div>
        ))}
      </div>

      <section style={{ marginTop: 56 }}>
        <div className="eyebrow">闭环</div>
        <h2 className="section-title" style={{ margin: "10px 0 22px" }}>三个动作，一条可验证的链</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["01", "发布", "节点/农人说 30 秒，AI 写成承诺：份量、稻米价、容量、交付窗口、风险条款。发布者签名后公开。"],
            ["02", "认领", "成员用 Semi 登录，选份数，跳转稻米收银台付款；回跳后服务端查单核验，生成带编号与印章的凭证。"],
            ["03", "兑现", "发布者交付并核销；凭证变为「已兑现」，记入公开账本。延期或减产按条款执行，记录同样公开。"],
          ].map(([n, t, d]) => (
            <div key={n} style={{ borderTop: "1px solid var(--line)", paddingTop: 18 }}>
              <div className="mono" style={{ fontSize: 11, color: "var(--gold)" }}>{n}</div>
              <div className="serif" style={{ fontSize: 22, margin: "8px 0" }}>{t}</div>
              <p className="muted" style={{ fontSize: 13, lineHeight: 1.9, margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 52 }}>
        <div className="eyebrow">两种时间尺度</div>
        <h2 className="section-title" style={{ margin: "10px 0 18px" }}>一集，和一季</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card" style={{ padding: 24 }}>
            <span className="tag tag-green">一集 · 现货</span>
            <p style={{ fontSize: 14, lineHeight: 1.9, margin: "14px 0 0" }}>
              「今天下午的番茄，5 斤 30 稻米，卖完下架。」
              解决的是当周剩余、临期、空房、空座——让稻米今天就能花出去。
            </p>
          </div>
          <div className="card" style={{ padding: 24 }}>
            <span className="tag tag-seal">一季 · 预售</span>
            <p style={{ fontSize: 14, lineHeight: 1.9, margin: "14px 0 0" }}>
              「明年十月的收成，300 稻米一份，减产按比例。」
              解决的是农人春耕缺现金、会员想锁价——把沉淀稻米变成生产资本。
            </p>
          </div>
        </div>
        <p className="muted" style={{ fontSize: 13, lineHeight: 1.9, marginTop: 14 }}>
          同一个对象、同一套支付、同一个凭证组件；只是交付期不同。这不是两个产品。
        </p>
      </section>

      <section style={{ marginTop: 52 }}>
        <div className="eyebrow">技术证据</div>
        <h2 className="section-title" style={{ margin: "10px 0 18px" }}>我们真的接了什么</h2>
        <div className="card" style={{ padding: "6px 24px" }}>
          {[
            ["Semi 数字身份", "OAuth 2.0 授权码 + PKCE(S256)；state 一次性、10 分钟过期；服务端换码，仅以 (issuer, sub) 建本地账户。"],
            ["稻米收银台", "服务端建单 → 303 跳转 → 回跳带 rice_order_id → 服务端查单；核对 id / external_order_id / point_id / amount / status / transaction_id 后，事务内唯一交付。"],
            ["承诺签名", "Ed25519 对 canonical JSON 签名；公钥公开；账本页可复算。v2 迁移到 AT Protocol 的 xyz.xjdao.promise 记录。"],
            ["广场分享", "只做「复制 ≤300 字符文案 + 打开 /compose」，不假装一键发布，不显示「已发布」。"],
            ["真实数据", "服务端读取 xjdao.xyz 公开节点/任务接口，账本页展示真实存量与集中度；不展示手机号等个人信息。"],
          ].map(([t, d], i) => (
            <div key={t} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 18, padding: "18px 0", borderTop: i === 0 ? "none" : "1px solid var(--line)" }}>
              <div className="serif" style={{ fontSize: 15 }}>{t}</div>
              <div className="muted" style={{ fontSize: 13, lineHeight: 1.9 }}>{d}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 52 }}>
        <div className="eyebrow">边界</div>
        <h2 className="section-title" style={{ margin: "10px 0 18px" }}>我们不做什么</h2>
        <div className="grid gap-3 md:grid-cols-2" style={{ fontSize: 13, lineHeight: 1.9 }}>
          {[
            "不增发、不转账稻米，不做应用内奖励",
            "不做平台资金池、不抽成、不碰用户资金",
            "不提供法币兑换、充值、提现",
            "不做可转让凭证、二级市场、质押生息",
            "不代替用户在乡建发帖",
            "不把测试稻米说成真钱",
          ].map((t) => (
            <div key={t} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
              <span style={{ color: "var(--seal)" }}>×</span><span>{t}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 52 }}>
        <div className="eyebrow">常见问题</div>
        <h2 className="section-title" style={{ margin: "10px 0 12px" }}>评委可能会问</h2>
        <div>
          {[
            ["这不就是认养农业 / 社区团购吗？", "认养是「一个农场对多个会员」的订阅；稻季是「多节点各自发布、成员跨节点发现」的承诺层。现货与预售同构，且承诺可验签、兑现公开、平台不碰钱。"],
            ["农人跑路 / 减产怎么办？", "发布者是实名节点，承诺里写清风险条款；减产按比例、延期有记录，兑付率公开。v1 不做资金池，所以不存在平台挪用；风险由买卖双方在条款内分担。"],
            ["为什么农人愿意用？", "因为他能在播种前拿到稻米（现金流），且不用自己开小店、写文案、做客服。AI 把口述变成承诺，发布者只需核销。"],
            ["为什么成员愿意用？", "因为第一次能看清「我的稻米能换什么」：有份量、有价格、有交付期、有凭证，而不是在群里问「谁有鸡蛋」。"],
            ["稻米从哪来？会超发吗？", "稻米只能由节点向联盟申请、由基金会授信发行；本产品不增发、不转账，只做收款与交付。超发是治理问题，不是应用能解决的。"],
            ["为什么不用区块链 / 智能合约？", "稻米暂未上链；在约束内做真事，比包装概念更重要。v2 会把承诺写入 AT Protocol 记录，让凭证跟 DID 走，而不是发币。"],
          ].map(([q, a]) => (
            <details key={q} style={{ borderTop: "1px solid var(--line)", padding: "16px 0" }}>
              <summary className="serif" style={{ fontSize: 16, cursor: "pointer" }}>{q}</summary>
              <p className="muted" style={{ fontSize: 13, lineHeight: 1.95, margin: "12px 0 0" }}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <div style={{ marginTop: 48, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link href="/market#promises" className="btn btn-primary">看这一季的承诺</Link>
        <Link href="/ledger" className="btn">打开账本</Link>
        <Link href="/console/new" className="btn btn-ghost">我是发布者</Link>
      </div>
    </div>
  );
}
