import Link from "next/link";

const indigo = "#1c3550";
const deep = "#122338";
const paper = "#f4f1e8";
const rust = "#a8552f";

function Seal({ text }: { text: string }) {
  return (
    <div style={{ width: 86, height: 86, borderRadius: "50%", border: "2px solid rgba(168,85,47,.65)", color: "rgba(168,85,47,.85)", display: "grid", placeItems: "center", textAlign: "center", fontFamily: "var(--serif)", fontSize: 12, lineHeight: 1.3, letterSpacing: ".16em", transform: "rotate(-8deg)" }}>
      {text}
    </div>
  );
}

export default function CultureLab() {
  return (
    <div style={{ background: paper, marginTop: -1 }}>
      <section style={{ background: deep, color: paper, padding: "64px 0 56px" }}>
        <div className="container grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="eyebrow" style={{ color: "rgba(244,241,232,.55)" }}>文创文旅 · 概念页 01</div>
            <h1 className="h-display" style={{ fontSize: "clamp(42px,6vw,68px)", margin: "16px 0 18px", color: paper }}>
              这一缸，<br />染完即止。
            </h1>
            <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(244,241,232,.78)", maxWidth: 440 }}>
              周城的扎染，最怕两件事：机器印花冒充手工，和染好了卖不掉。
              「一缸」把一次染缸变成 20 份可认领的承诺：先卖，再染；每条布有一张可验真的缸证。
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 26, flexWrap: "wrap" }}>
              <span className="tag" style={{ color: paper, borderColor: "rgba(244,241,232,.3)" }}>一缸 = 20 条</span>
              <span className="tag" style={{ color: paper, borderColor: "rgba(244,241,232,.3)" }}>480 稻米 / 条</span>
              <span className="tag" style={{ color: paper, borderColor: "rgba(244,241,232,.3)" }}>染坏按比例退</span>
            </div>
          </div>
          <div style={{ borderRadius: 4, overflow: "hidden", border: "1px solid rgba(244,241,232,.18)" }}>
            <img src="/img/indigo.jpg" alt="周城染缸与晾晒的蓝布" style={{ width: "100%", display: "block", aspectRatio: "4/3", objectFit: "cover", filter: "saturate(.9)" }} />
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "58px 24px 30px" }}>
        <div className="eyebrow" style={{ color: rust }}>问题</div>
        <h2 className="section-title" style={{ margin: "10px 0 18px", maxWidth: 720 }}>
          大理满街都是「扎染」，但没人能证明它是手工的。
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            ["工坊", "淡季没订单，旺季被压价；一缸布染出来，卖不掉就是库存。"],
            ["买家", "分不清手工与机器印花；买贵了怕被坑，买便宜了怕是假货。"],
            ["手艺", "真正的纹样、染次、匠人，没有被记录，也没有被定价。"],
          ].map(([t, d]) => (
            <div key={t} style={{ borderTop: "1px solid rgba(28,53,80,.18)", paddingTop: 16 }}>
              <div className="serif" style={{ fontSize: 20 }}>{t}</div>
              <p style={{ fontSize: 13, lineHeight: 1.9, color: "var(--muted)", margin: "8px 0 0" }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#e9e4d5", padding: "52px 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: rust }}>机制</div>
          <h2 className="section-title" style={{ margin: "10px 0 8px" }}>一缸，就是一次有限的染缸。</h2>
          <p className="muted" style={{ fontSize: 14, lineHeight: 1.9, maxWidth: 680 }}>
            不是无限货架，不是 AIGC 生成纹样。工坊说清楚这一缸：什么纹样、几尺布、什么时候出缸、染坏怎么办；
            会员先认领，工坊再下缸。每条布出缸时，生成一张带缸号、日期、匠人、过程照片哈希的「缸证」。
          </p>
          <div className="grid gap-4 md:grid-cols-3" style={{ marginTop: 26 }}>
            {[
              ["01", "开缸", "工坊 30 秒语音 + 3 张过程照，AI 写成缸页：纹样故事、尺寸、20 条、480 稻米、出缸日、风险条款。"],
              ["02", "认领", "会员用乡建身份登录，付稻米认领；可备注「送人」；染坏按条退稻米或转下一缸。"],
              ["03", "出缸", "每条布一个编号，缸证记录缸号/日期/匠人/照片哈希；扫码验真，仿不了。"],
            ].map(([n, t, d]) => (
              <div key={n} className="card" style={{ padding: 22, background: "rgba(255,253,246,.7)" }}>
                <div className="mono" style={{ fontSize: 11, color: rust }}>{n}</div>
                <div className="serif" style={{ fontSize: 21, margin: "8px 0" }}>{t}</div>
                <p className="muted" style={{ fontSize: 12, lineHeight: 1.9, margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "58px 24px" }}>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] items-start">
          <div>
            <div className="eyebrow" style={{ color: rust }}>缸证 · 长什么样</div>
            <div style={{ marginTop: 16, background: "#fffdf6", border: "1px solid rgba(28,53,80,.2)", boxShadow: "0 30px 60px -40px rgba(18,35,56,.5)", padding: 30, position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div className="serif" style={{ fontSize: 24, letterSpacing: ".16em", color: indigo }}>缸证</div>
                  <div className="mono" style={{ fontSize: 9, letterSpacing: ".16em", color: "var(--muted)", marginTop: 4 }}>VAT CERTIFICATE · NO. 017</div>
                </div>
                <Seal text="周城 · 丙午年" />
              </div>
              <div style={{ height: 1, background: "rgba(28,53,80,.18)", margin: "18px 0" }} />
              <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr", fontSize: 12 }}>
                {[
                  ["缸号", "ZC-2026-11-03"],
                  ["出缸", "2026-11-21"],
                  ["纹样", "蝴蝶梅 · 手工扎结"],
                  ["匠人", "杨师傅 · 周城"],
                  ["尺寸", "200 × 45 cm"],
                  ["材质", "纯棉 · 植物靛蓝"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 9, letterSpacing: ".1em", color: "var(--muted)" }}>{k}</div>
                    <div className="serif" style={{ fontSize: 14, marginTop: 3, color: indigo }}>{v}</div>
                  </div>
                ))}
              </div>
              <div className="mono" style={{ fontSize: 9, color: "var(--muted)", marginTop: 18, borderTop: "1px dashed rgba(28,53,80,.2)", paddingTop: 12, lineHeight: 1.8 }}>
                过程照片哈希 9f3c…a71e · 匠人签名 ed25519:7d20…1f44<br />
                扫码验真：/claim/ZC-2026-11-03-017
              </div>
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ color: rust }}>为什么不是 AI 扎染</div>
            <h2 className="serif" style={{ fontSize: 30, lineHeight: 1.4, margin: "10px 0 14px", color: indigo }}>
              不生成纹样，<br />只证明它真的被染过。
            </h2>
            <p className="muted" style={{ fontSize: 13, lineHeight: 2 }}>
              AI 生成一张「扎染图」只要 10 秒，但它不解决任何人的问题：工坊拿不到订单，买家还是分不清真假。
              一缸把 AI 放在后台——把匠人的口述变成可读的缸页，把过程照片变成可验证的证据，把一次染缸变成可预售的产能。
            </p>
            <div style={{ marginTop: 18, borderLeft: "2px solid rgba(168,85,47,.5)", paddingLeft: 14, fontSize: 13, lineHeight: 1.9, color: indigo }}>
              「机器印的花，洗两次就掉了；手工扎的结，每一处都不一样。」
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>—— 周城工坊访谈（待补充真实姓名）</div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: indigo, color: paper, padding: "52px 0" }}>
        <div className="container grid gap-10 md:grid-cols-[1fr_1fr]">
          <div>
            <div className="eyebrow" style={{ color: "rgba(244,241,232,.55)" }}>90 秒演示</div>
            <h2 className="serif" style={{ fontSize: 30, lineHeight: 1.45, margin: "12px 0 18px" }}>
              让评委摸到一块布，<br />再扫一张证。
            </h2>
            <ol style={{ fontSize: 13, lineHeight: 2.1, color: "rgba(244,241,232,.78)", paddingLeft: 18, margin: 0 }}>
              <li>桌上放一块真实的周城蓝布 + 一张缸证。</li>
              <li>扫码 → 缸页：纹样、匠人语音、20 条、480 稻米。</li>
              <li>评委用测试稻米认领 1 条 → 凭证编号 017。</li>
              <li>翻到缸证背面：缸号/日期/照片哈希/匠人签名。</li>
              <li>再扫一次：验签通过；伪造的证会红。</li>
            </ol>
          </div>
          <div className="grid gap-3" style={{ alignContent: "start" }}>
            {[
              ["场景 25", "4.5", "真实工坊 + 真假难辨的痛点"],
              ["创新 20", "4.5", "缸次预售 + 可验真缸证，不是 AIGC 贴皮"],
              ["技术 20", "4", "复用 OAuth/支付/Ed25519；新增照片哈希与验真页"],
              ["完成 20", "4", "一条缸页 + 一张证 + 一次支付即可闭环"],
              ["市场 15", "3.5", "工坊有淡季现金流需求；但稻米买家池较小"],
            ].map(([k, v, d]) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "70px 40px 1fr", gap: 12, alignItems: "baseline", borderTop: "1px solid rgba(244,241,232,.18)", paddingTop: 10 }}>
                <span style={{ fontSize: 11, color: "rgba(244,241,232,.55)" }}>{k}</span>
                <span className="serif" style={{ fontSize: 22 }}>{v}</span>
                <span style={{ fontSize: 11, color: "rgba(244,241,232,.7)", lineHeight: 1.7 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "48px 24px 70px" }}>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="eyebrow">要谁配合</div>
            <ul style={{ fontSize: 13, lineHeight: 2, color: "var(--muted)", paddingLeft: 18, marginTop: 10 }}>
              <li>一个周城/喜洲的扎染工坊：出镜、给 3 张过程照、同意 20 条预售</li>
              <li>一个乡建节点做「策展/代售」：收稻米、与工坊结法币（避免工坊拿到没处花的稻米）</li>
              <li>一块真实蓝布 + 一张打印缸证（现场道具）</li>
            </ul>
          </div>
          <div>
            <div className="eyebrow">最大风险</div>
            <ul style={{ fontSize: 13, lineHeight: 2, color: "var(--muted)", paddingLeft: 18, marginTop: 10 }}>
              <li>供给侧不在稻米网络内：工坊收到稻米花不出去 → 必须由节点代收代结</li>
              <li>色差/缩水/物流：条款要写清，退换按条</li>
              <li>买家池：有稻米的会员是否愿意买布？需要 1 次真实成交验证</li>
            </ul>
            <div style={{ marginTop: 16, fontSize: 11, color: "var(--muted)" }}>
              这是概念页，不是已上线功能。真实合作方待今天下午确认。
            </div>
          </div>
        </div>

        <div style={{ marginTop: 30, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary">回到稻季</Link>
          <Link href="/how" className="btn">看承诺机制</Link>
          <a href="https://github.com/byxacb/daoji" className="btn btn-ghost" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </section>
    </div>
  );
}
