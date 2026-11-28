import Link from "next/link";

const clay = "#a34a2a";
const ink = "#23201b";
const cream = "#f3eee3";
const green = "#35543f";

export default function CoCreateLab() {
  return (
    <div style={{ background: cream }}>
      <section style={{ background: ink, color: cream, padding: "64px 0 56px" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "rgba(243,238,227,.55)" }}>文创文旅 · 概念页 03 · 数字游民 × 乡村</div>
          <h1 className="h-display" style={{ fontSize: "clamp(42px,6.4vw,74px)", margin: "16px 0 18px", color: cream }}>
            住下来，<br />一起做成一件事。
          </h1>
          <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(243,238,227,.78)", maxWidth: 560 }}>
            大理有近 20 万旅居人口、700+ 场社群活动、100+ 个市集摊位。但「住下来」的人很多，
            「一起做成事」的很少。共事把「技能换宿」写成一张说得清的契约：交付物、里程碑、验收、凭证。
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
            <span className="tag" style={{ color: cream, borderColor: "rgba(243,238,227,.3)" }}>2 周</span>
            <span className="tag" style={{ color: cream, borderColor: "rgba(243,238,227,.3)" }}>住宿 + 稻米</span>
            <span className="tag" style={{ color: cream, borderColor: "rgba(243,238,227,.3)" }}>有交付物</span>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "54px 24px 24px" }}>
        <div className="eyebrow" style={{ color: clay }}>真实的人</div>
        <h2 className="section-title" style={{ margin: "10px 0 18px", maxWidth: 760 }}>
          不是「用户画像」，是今天在大理的人。
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            ["陈雨（化名）· 游民", "「项目时有时无，月收入时高时低……你得时刻想着下个月的钱从哪来。」", "中国社会科学网 38 位游牧者深访"],
            ["张羽 · 雪庐社区创始人", "「康养疗愈带来的大多是过客，那些安顿好生活后仍想做点事的年轻人，更值得挖掘培育。」", "云南日报 2026-09-07"],
            ["王梅 · 床单厂潮玩店主", "「和大理其他地方相比，这里能找到更多志同道合的人。」", "云南日报 2025-12-14（100+ 摊、44 元/天、周均万人）"],
            ["恭喜 · NCC 文化主理人", "以「技能换宿」入住，组织观影/瑜伽/聚餐，周末去市集摆摊。", "云南日报 2026-09-07"],
          ].map(([who, quote, src]) => (
            <div key={who} className="card" style={{ padding: 22 }}>
              <div className="serif" style={{ fontSize: 18, color: ink }}>{who}</div>
              <p style={{ fontSize: 13, lineHeight: 1.95, color: "var(--muted)", margin: "10px 0 0" }}>{quote}</p>
              <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 8 }}>{src}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#e9e1d2", padding: "52px 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: clay }}>问题</div>
          <h2 className="section-title" style={{ margin: "10px 0 8px" }}>现在是怎么合作的？</h2>
          <div className="grid gap-4 md:grid-cols-3" style={{ marginTop: 18 }}>
            {[
              ["游民", "在群里问「谁需要设计/摄影/开发」；有人介绍就做，做完没有凭证，下次还得重新证明自己。"],
              ["host", "找朋友介绍，或干脆自己扛；怕遇到不靠谱的人，也怕「给了住宿却没人交付」。"],
              ["社区", "活动一场接一场，但真正留下来的项目少；「过客」多，「创客」少。"],
            ].map(([t, d]) => (
              <div key={t} style={{ borderTop: "1px solid rgba(35,32,27,.18)", paddingTop: 14 }}>
                <div className="serif" style={{ fontSize: 20 }}>{t}</div>
                <p style={{ fontSize: 13, lineHeight: 1.9, color: "var(--muted)", margin: "8px 0 0" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "56px 24px" }}>
        <div className="grid gap-12 lg:grid-cols-[1.02fr_.98fr] items-start">
          <div>
            <div className="eyebrow" style={{ color: clay }}>共事契约 · 长什么样</div>
            <div style={{ marginTop: 14, background: "#fffdf6", border: "1px solid rgba(35,32,27,.18)", boxShadow: "0 30px 60px -40px rgba(35,32,27,.45)", padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div className="serif" style={{ fontSize: 22, letterSpacing: ".12em", color: ink }}>共事契约</div>
                  <div className="mono" style={{ fontSize: 9, letterSpacing: ".14em", color: "var(--muted)", marginTop: 4 }}>CO-CREATION AGREEMENT · NO. 007</div>
                </div>
                <div className="mono" style={{ fontSize: 9, color: "var(--muted)", textAlign: "right", lineHeight: 1.7 }}>
                  2026-11-29<br />2 周
                </div>
              </div>
              <div style={{ height: 1, background: "rgba(35,32,27,.18)", margin: "16px 0" }} />
              <div style={{ display: "grid", gap: 10, fontSize: 11.5, lineHeight: 1.8 }}>
                {[
                  ["Host", "王梅 · 床单厂 12 号摊（潮玩/手作）"],
                  ["游民", "@lin · 品牌设计 · 作品集 3 个"],
                  ["这件事", "一套品牌 + 菜单 + 3 条短视频脚本"],
                  ["周期", "2026-11-29 → 12-12"],
                  ["Host 出", "住宿 2 周 + 3,000 稻米（Rice 任务）"],
                  ["里程碑", "D3 方向 / D7 初稿 / D12 交付"],
                  ["验收", "3 选 1；logo 源文件 + 菜单可印刷 + 脚本可拍"],
                  ["凭证", "共事凭证（Ed25519 签名，公开可验）"],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 10, borderTop: "1px solid rgba(35,32,27,.1)", paddingTop: 7 }}>
                    <span style={{ fontSize: 9, color: "var(--muted)", letterSpacing: ".08em" }}>{k}</span>
                    <span style={{ color: ink }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", fontSize: 9, color: "var(--muted)", borderTop: "1px dashed rgba(35,32,27,.2)", paddingTop: 10 }}>
                <span>不是白嫖：有交付物、有里程碑、有验收</span>
                <span className="mono">hash 7d2a…</span>
              </div>
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ color: clay }}>为什么它会成立</div>
            <h2 className="serif" style={{ fontSize: 30, lineHeight: 1.45, margin: "10px 0 14px" }}>
              游民要的不是床位，<br />是「下一件事」。
            </h2>
            <ul style={{ fontSize: 13, lineHeight: 2, color: "var(--muted)", paddingLeft: 18 }}>
              <li>游民：2 周项目 + 住宿 + 稻米 + 可验证的作品凭证，解决「收入不稳/身份悬浮」。</li>
              <li>host：短期、可信、有交付物的外部能力；不用全职、不用赌人品。</li>
              <li>社区：把「过客」变成「创客」；项目可复盘、可传播。</li>
              <li>节点：用闲置稻米赞助真实项目（Rice 任务），稻米重新流动。</li>
            </ul>
            <div style={{ marginTop: 16, fontSize: 11, color: "var(--muted)", lineHeight: 1.8 }}>
              稻米 stipend 走 Rice 原生任务（应用不转账）；host 不一定是节点，可由节点做赞助方/收款方。
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: green, color: cream, padding: "52px 0" }}>
        <div className="container grid gap-10 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="eyebrow" style={{ color: "rgba(243,238,227,.55)" }}>90 秒演示</div>
            <h2 className="serif" style={{ fontSize: 30, lineHeight: 1.45, margin: "12px 0 18px" }}>
              让 host 和游民，<br />在台上签一张契约。
            </h2>
            <ol style={{ fontSize: 13, lineHeight: 2.1, color: "rgba(243,238,227,.8)", paddingLeft: 18, margin: 0 }}>
              <li>Host（床单厂摊主）说：我想要一套品牌和菜单，2 周，管住 + 3000 稻米。</li>
              <li>游民扫码申请，带作品集；host 选中。</li>
              <li>生成共事契约：交付物/里程碑/验收/凭证。</li>
              <li>第 7 天游民上传 logo 初稿；host 在页面上确认。</li>
              <li>第 12 天验收 → 共事凭证 → 稻米任务到账。</li>
              <li>故事同步到乡建广场；下一个 host 可以照着发。</li>
            </ol>
          </div>
          <div className="grid gap-3" style={{ alignContent: "start" }}>
            {[
              ["场景 25", "5", "NCC/雪庐/床单厂/周城，真人真事"],
              ["创新 20", "4.5", "不是信息板，是契约+验收+凭证"],
              ["技术 20", "4", "身份/契约/里程碑/凭证；复用底座"],
              ["完成 20", "3.5", "一个 host + 一个游民即可闭环"],
              ["市场 15", "4", "20 万旅居人口、3.7 万主体；社区付费"],
            ].map(([k, v, d]) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "70px 40px 1fr", gap: 12, alignItems: "baseline", borderTop: "1px solid rgba(243,238,227,.18)", paddingTop: 10 }}>
                <span style={{ fontSize: 11, color: "rgba(243,238,227,.55)" }}>{k}</span>
                <span className="serif" style={{ fontSize: 22 }}>{v}</span>
                <span style={{ fontSize: 11, color: "rgba(243,238,227,.7)", lineHeight: 1.7 }}>{d}</span>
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
              <li>1 个真实 host：床单厂摊主 / NCC / 雪庐 / 周城工坊</li>
              <li>1 位真实游民：设计/摄影/开发/内容，带作品集</li>
              <li>1 个节点做稻米赞助（Rice 任务），或 host 自己出住宿</li>
            </ul>
          </div>
          <div>
            <div className="eyebrow">最大风险</div>
            <ul style={{ fontSize: 13, lineHeight: 2, color: "var(--muted)", paddingLeft: 18, marginTop: 10 }}>
              <li>双边冷启动：先锁定 1 个 host + 1 位游民，不追求规模</li>
              <li>赖账/放鸽子：里程碑 + 验收 + 凭证；稻米走任务托管</li>
              <li>应用不能转账：stipend 走 Rice 原生任务，应用只做契约与验收</li>
            </ul>
            <div style={{ marginTop: 16, fontSize: 11, color: "var(--muted)" }}>
              这是概念页，不是已上线功能。真实 host/游民待今天下午确认。
            </div>
          </div>
        </div>
        <div style={{ marginTop: 30, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/lab" className="btn btn-primary">回赛道实验室</Link>
          <Link href="/lab/culture" className="btn">看一造</Link>
          <Link href="/" className="btn btn-ghost">回稻季</Link>
        </div>
      </section>
    </div>
  );
}
