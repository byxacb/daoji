import Link from "next/link";

const amber = "#8a5a1e";
const ink = "#2b2118";
const cream = "#fbf6ea";
const green = "#3f5b3a";

function LabelMock() {
  return (
    <div style={{ background: "#fffdf6", border: "1px solid rgba(43,33,24,.18)", borderRadius: 6, padding: 26, boxShadow: "0 30px 60px -40px rgba(43,33,24,.55)", transform: "rotate(-1.2deg)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div className="serif" style={{ fontSize: 24, letterSpacing: ".12em", color: ink }}>苍山百花蜜</div>
          <div style={{ fontSize: 9, letterSpacing: ".14em", color: "var(--muted)", marginTop: 4 }}>CANG SHAN WILDFLOWER HONEY</div>
        </div>
        <div style={{ width: 54, height: 54, borderRadius: 4, border: "1px solid rgba(43,33,24,.35)", display: "grid", placeItems: "center", fontFamily: "var(--mono)", fontSize: 7, textAlign: "center", lineHeight: 1.3 }}>
          数字标签<br />SCAN
        </div>
      </div>
      <div style={{ height: 1, background: "rgba(43,33,24,.2)", margin: "14px 0" }} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 10, lineHeight: 1.7, color: ink }}>
        <div>配料：中华蜜蜂蜂蜜</div>
        <div>净含量：500g</div>
        <div>产地：云南大理</div>
        <div>保质期：24 个月</div>
        <div>生产日期：2026-11-20</div>
        <div>贮存：阴凉干燥</div>
      </div>
      <div style={{ marginTop: 14, fontSize: 9, lineHeight: 1.7, color: "var(--muted)" }}>
        生产者：大理银桥 · 阿鹏蜂场（大理市）<br />
        执行标准：GB 14963 · 食品生产许可证：SC××××
      </div>
      <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px dashed rgba(43,33,24,.2)", paddingTop: 10 }}>
        <span className="mono" style={{ fontSize: 7, color: "var(--muted)" }}>v2 · 2026-11-28 14:20 · hash 7d2a…</span>
        <span style={{ fontSize: 8, letterSpacing: ".1em", color: amber }}>数字标签 · 可听可放大</span>
      </div>
    </div>
  );
}

export default function AgriLab() {
  return (
    <div style={{ background: cream }}>
      <section style={{ background: "#2b2118", color: cream, padding: "62px 0 54px" }}>
        <div className="container grid items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
          <div>
            <div className="eyebrow" style={{ color: "rgba(251,246,234,.55)" }}>农业科技 · 概念页 02</div>
            <h1 className="h-display" style={{ fontSize: "clamp(36px,5.4vw,58px)", margin: "16px 0 18px", color: cream, letterSpacing: "-0.01em" }}>
              一张会说话的标签。
            </h1>
            <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(251,246,234,.78)", maxWidth: 470 }}>
              2025 是「食品数字标签推广年」。小农的实体标签放不下配料来源、工艺、检测；
              新规又要求数字内容不可篡改、修改留痕。码上把这两件事一次做完：一张实体标签，一个可扫码、可追溯的数字页。
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
              <span className="tag" style={{ color: cream, borderColor: "rgba(251,246,234,.3)" }}>GB 7718-2025</span>
              <span className="tag" style={{ color: cream, borderColor: "rgba(251,246,234,.3)" }}>修改留痕</span>
              <span className="tag" style={{ color: cream, borderColor: "rgba(251,246,234,.3)" }}>50 稻米 / 10 张</span>
            </div>
          </div>
          <LabelMock />
        </div>
      </section>

      <section className="container" style={{ padding: "56px 24px 24px" }}>
        <div className="eyebrow" style={{ color: amber }}>问题</div>
        <h2 className="section-title" style={{ margin: "10px 0 18px", maxWidth: 760 }}>
          小农不是不想合规，是没人把规则翻译成一张能贴的纸。
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            ["实体标签", "版面有限，配料来源、工艺、检测报告放不下；手写标签经常缺项。"],
            ["数字标签", "公告要求内容不可篡改、修改要留痕；小农没有系统，改一次就说不清。"],
            ["成本", "数字标签可简化实体地址标注，省版面、省印刷、减碳；但没人会做。"],
          ].map(([t, d]) => (
            <div key={t} style={{ borderTop: "1px solid rgba(43,33,24,.18)", paddingTop: 16 }}>
              <div className="serif" style={{ fontSize: 20 }}>{t}</div>
              <p style={{ fontSize: 13, lineHeight: 1.9, color: "var(--muted)", margin: "8px 0 0" }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#f1e7d2", padding: "52px 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: amber }}>机制</div>
          <h2 className="section-title" style={{ margin: "10px 0 8px" }}>录入 → 生成 → 留痕。</h2>
          <p className="muted" style={{ fontSize: 14, lineHeight: 1.9, maxWidth: 700 }}>
            不是让 AI 编文案，而是把生产者已知的事实，翻译成监管要求的结构；每改一次，版本和哈希都留下。
          </p>
          <div className="grid gap-4 md:grid-cols-3" style={{ marginTop: 24 }}>
            {[
              ["01", "录入", "拍包装/产品，说 30 秒：配料、产地、工艺、保质期、致敏原。AI 只补问缺的字段，不替你编。"],
              ["02", "生成", "输出两张：可印刷的实体标签（强制项齐全）+ 数字标签页（来源、工艺、检测、食用方法）。"],
              ["03", "留痕", "每次修改记录内容、时间、操作者、版本哈希；扫码看到 v1→v2 的差异，仿不了。"],
            ].map(([n, t, d]) => (
              <div key={n} className="card" style={{ padding: 22, background: "rgba(255,253,246,.75)" }}>
                <div className="mono" style={{ fontSize: 11, color: amber }}>{n}</div>
                <div className="serif" style={{ fontSize: 21, margin: "8px 0" }}>{t}</div>
                <p className="muted" style={{ fontSize: 12, lineHeight: 1.9, margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "58px 24px" }}>
        <div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr] items-start">
          <div>
            <div className="eyebrow" style={{ color: amber }}>数字标签页 · 结构</div>
            <div className="card" style={{ marginTop: 14, padding: 24, background: "#fffdf6" }}>
              <div className="serif" style={{ fontSize: 22 }}>苍山百花蜜</div>
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>大理银桥 · 阿鹏蜂场 · v2</div>
              <div style={{ marginTop: 16, display: "grid", gap: 10, fontSize: 12, lineHeight: 1.8 }}>
                {[
                  ["配料来源", "中华蜜蜂（本地蜂群），采自苍山海拔 2200m 野花"],
                  ["生产工艺", "自然成熟蜜，不浓缩、不添加；2026-11-20 取蜜"],
                  ["产地", "云南省大理市银桥镇××村（实体标简化：大理市）"],
                  ["检测", "波美度 42.5；农残未检出（报告编号待填）"],
                  ["食用方法", "温水冲饮，1 岁以下婴儿不宜"],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "grid", gridTemplateColumns: "74px 1fr", gap: 10, borderTop: "1px solid rgba(43,33,24,.12)", paddingTop: 8 }}>
                    <span style={{ fontSize: 10, color: "var(--muted)" }}>{k}</span>
                    <span style={{ color: ink }}>{v}</span>
                  </div>
                ))}
              </div>
              <div className="mono" style={{ fontSize: 9, color: "var(--muted)", marginTop: 14, borderTop: "1px dashed rgba(43,33,24,.2)", paddingTop: 10 }}>
                版本记录：v1 2026-11-27 18:02（创建）→ v2 2026-11-28 14:20（补充检测）<br />
                内容哈希 7d2a9c… · 操作者 ed25519:ab2f…
              </div>
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ color: amber }}>为什么现在</div>
            <h2 className="serif" style={{ fontSize: 30, lineHeight: 1.45, margin: "10px 0 14px" }}>
              政策在推，平台在要，<br />小农没有工具。
            </h2>
            <ul style={{ fontSize: 13, lineHeight: 2, color: "var(--muted)", paddingLeft: 18 }}>
              <li>2025-07-29 卫健委/市场监管总局公告：数字标签内容须符合强制标示，<b>不得篡改、修改留痕</b>。</li>
              <li>2025 被定为「食品数字标签推广年」；数字标签可与实体标签「多码合一」。</li>
              <li>用数字标签展示详细地址，实体标签可简化到县级，省版面、省成本、减碳。</li>
              <li>电商/CSA 平台要求配料、产地、检测可查；小农用微信+手写标签，改一次就乱。</li>
            </ul>
            <div style={{ marginTop: 16, fontSize: 11, color: "var(--muted)", lineHeight: 1.8 }}>
              注：数字标签为推广/鼓励，实体标签仍须合规；本产品是辅助工具，最终由生产者复核并承担责任。
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: green, color: cream, padding: "52px 0" }}>
        <div className="container grid gap-10 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="eyebrow" style={{ color: "rgba(251,246,234,.55)" }}>90 秒演示</div>
            <h2 className="serif" style={{ fontSize: 30, lineHeight: 1.45, margin: "12px 0 18px" }}>
              带一瓶真蜜上台，<br />现场改一个字段。
            </h2>
            <ol style={{ fontSize: 13, lineHeight: 2.1, color: "rgba(251,246,234,.8)", paddingLeft: 18, margin: 0 }}>
              <li>桌上放一瓶大理蜂蜜 + 现有手写标签（缺项）。</li>
              <li>生产者说 30 秒 → 码上生成实体标签 + 数字页。</li>
              <li>扫二维码：配料、产地、检测、食用方法。</li>
              <li>现场把「保质期」从 18 个月改成 24 个月 → 版本 v2、留痕。</li>
              <li>再扫：看到 v1→v2 差异与哈希；打印新标签。</li>
            </ol>
          </div>
          <div className="grid gap-3" style={{ alignContent: "start" }}>
            {[
              ["场景 25", "5", "政策 + 小农 + 真实产品"],
              ["创新 20", "4", "合规翻译 + 不可篡改版本，不是模板生成器"],
              ["技术 20", "4.5", "规则校验 + 版本哈希 + QR + 支付"],
              ["完成 20", "4", "一瓶蜜、一张标、一次修改即可闭环"],
              ["市场 15", "4", "30 节点 + 数千小农；按标签包收稻米"],
            ].map(([k, v, d]) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "70px 40px 1fr", gap: 12, alignItems: "baseline", borderTop: "1px solid rgba(251,246,234,.18)", paddingTop: 10 }}>
                <span style={{ fontSize: 11, color: "rgba(251,246,234,.55)" }}>{k}</span>
                <span className="serif" style={{ fontSize: 22 }}>{v}</span>
                <span style={{ fontSize: 11, color: "rgba(251,246,234,.7)", lineHeight: 1.7 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "46px 24px 70px" }}>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="eyebrow">要谁配合</div>
            <ul style={{ fontSize: 13, lineHeight: 2, color: "var(--muted)", paddingLeft: 18, marginTop: 10 }}>
              <li>一个真实产品（蜂蜜/米/茶/菌子）+ 现有包装与手写标签</li>
              <li>一个节点/合作社作为付费方：按标签包付稻米</li>
              <li>一台打印机 + 不干胶纸（现场可打印）</li>
            </ul>
          </div>
          <div>
            <div className="eyebrow">最大风险</div>
            <ul style={{ fontSize: 13, lineHeight: 2, color: "var(--muted)", paddingLeft: 18, marginTop: 10 }}>
              <li>法规准确性：必须标注「辅助生成，生产者复核」，不替代法律意见</li>
              <li>规则版本会变：把规则做成可更新的配置，而非硬编码</li>
              <li>没有检测报告时不能编：留空并提示补录</li>
            </ul>
            <div style={{ marginTop: 16, fontSize: 11, color: "var(--muted)" }}>
              这是概念页，不是已上线功能。法规依据：2025 年第 5 号公告、GB 7718-2025。
            </div>
          </div>
        </div>

        <div style={{ marginTop: 30, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/lab" className="btn btn-primary">回赛道实验室</Link>
          <Link href="/lab/culture" className="btn">看文创方案</Link>
          <Link href="/" className="btn btn-ghost">回稻季</Link>
        </div>
      </section>
    </div>
  );
}
