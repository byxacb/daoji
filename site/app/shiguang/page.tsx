import Link from "next/link";
import { whyToday } from "@/lib/why";
import { AiWhy } from "@/components/ai-why";

const paper = "#f5f4ee";
const ink = "#17191a";
const clay = "#a63a2b";
const green = "#2a5341";
const gold = "#bfa05c";
const indigo = "#1e3a50";

const stamps = ["立春","雨水","惊蛰","春分","清明","谷雨","立夏","小满","芒种","夏至","小暑","大暑","立秋","处暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至","小寒","大寒"];

export default function Shiguang() {
  const day = whyToday(new Date("2026-11-28"));
  return (
    <div style={{ background: paper, color: ink }}>
      <section style={{ padding: "54px 0 30px" }}>
        <div className="container grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: ".18em", color: clay }}>食光 · 节气餐桌 · 大理</div>
            <h1 className="h-display" style={{ fontSize: "clamp(40px,6vw,68px)", margin: "14px 0 18px", color: ink }}>
              大理的冬天，<br />是从一碗<br />豌豆尖开始的。
            </h1>
            <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(23,25,26,.7)", maxWidth: 470 }}>
              小雪之后，苍山脚下的豌豆尖最嫩。食光每天只做一件事：告诉你今天该吃什么、为什么、
              去哪里买；再留一席，给身边的人。
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
              <Link href="/checkin" className="btn btn-sm btn-primary">今日盖章</Link>
              <Link href="/seat/new" className="btn btn-sm">留一席</Link>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
              <span className="tag" style={{ borderColor: "rgba(23,25,26,.25)", color: ink }}>{day.term.name} · 小雪后 7 日</span>
              <span className="tag" style={{ borderColor: "rgba(23,25,26,.25)", color: ink }}>大理 {day.weather.temp}</span>
              <span className="tag" style={{ borderColor: "rgba(23,25,26,.25)", color: ink }}>当季 · 本地</span>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <img src="/img/bowl.svg" alt="一碗豌豆尖素面" style={{ width: "100%", display: "block", borderRadius: 6 }} />
            <div style={{ position: "absolute", left: -8, bottom: 18, background: "#fbfaf6", border: "1px solid rgba(23,25,26,.18)", padding: "12px 16px", transform: "rotate(-2deg)", boxShadow: "0 16px 30px -22px rgba(23,25,26,.5)" }}>
              <div className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>TODAY</div>
              <div className="serif" style={{ fontSize: 16, marginTop: 2 }}>{day.dishes[0]?.name ?? "今日三菜"} · 当季</div>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "26px 24px 50px" }}>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <div style={{ background: "#fbfaf6", border: "1px solid rgba(23,25,26,.16)", padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div className="eyebrow" style={{ color: clay }}>今日食光</div>
              <div className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>2026-11-28 · 小雪后 7 日</div>
            </div>
            <h2 className="serif" style={{ fontSize: 30, margin: "10px 0 6px" }}>
              {day.dishes.map((d) => d.name).join(" · ")}
            </h2>
            <p style={{ fontSize: 13, lineHeight: 1.95, color: "rgba(23,25,26,.68)" }}>
              {day.term.name} · 大理 {day.weather.temp} · 湿度 {day.weather.humidity}%。{day.term.line}
              今天这三道，按「当季 + 本地 + 营养缺口」排出来；数字由成分表计算，节气只负责讲故事。
            </p>
            <div className="grid gap-4 md:grid-cols-3" style={{ marginTop: 18 }}>
              {day.dishes.map((d) => (
                <div key={d.id} style={{ borderTop: "1px solid rgba(23,25,26,.16)", paddingTop: 10 }}>
                  <div className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>
                    {d.estimate.kcal} kcal · 蛋白 {d.estimate.protein}g · 纤维 {d.estimate.fiber}g
                  </div>
                  <div className="serif" style={{ fontSize: 14, marginTop: 4 }}>{d.name}</div>
                  <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 4 }}>{d.citations[0]?.title}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, paddingTop: 12, borderTop: "1px dashed rgba(23,25,26,.2)", display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", fontSize: 10, color: "var(--muted)" }}>
              <span>证据层：数字来自成分表计算；性味/进补只做文化标签，不参与筛选；每条推荐带来源。</span>
              <span className="mono">非医疗建议</span>
            </div>
          </div>

          <div style={{ background: indigo, color: paper, padding: 28, position: "relative" }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: ".18em", color: "rgba(245,244,238,.55)" }}>一席 · YI XI</div>
            <h2 className="serif" style={{ fontSize: 27, lineHeight: 1.45, margin: "10px 0 14px" }}>
              今天多做了一份，<br />留一席给你。
            </h2>
            <p style={{ fontSize: 12, lineHeight: 1.9, color: "rgba(245,244,238,.72)" }}>
              不是优惠券，是一张可以递出去的卡：一道菜、一个时间、一个地方。
              对方扫码领取，你们见面；吃完，这张卡记进「共食账」。
            </p>
            <div style={{ marginTop: 18, background: "#fbfaf6", color: ink, padding: "18px 20px", transform: "rotate(1.2deg)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "var(--muted)" }}>
                <span>一席 · 小雪 017</span><span>2026-11-30 12:00</span>
              </div>
              <div className="serif" style={{ fontSize: 19, margin: "8px 0 4px" }}>寂照庵 · 一碗豌豆尖素面</div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>苍山 · 感通寺上方 · 需爬 20 分钟</div>
              <div className="mono" style={{ fontSize: 9, marginTop: 10, borderTop: "1px dashed rgba(23,25,26,.25)", paddingTop: 8 }}>
                CODE YX-小雪-017 · 留给：________
              </div>
            </div>
            <div style={{ marginTop: 16, fontSize: 10, color: "rgba(245,244,238,.55)", lineHeight: 1.8 }}>
              可以买（稻米），也可以自己做（一张手写卡）。领取后可以「再留一席」给下一个人。
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "8px 24px 50px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
          <div>
            <div className="eyebrow" style={{ color: clay }}>为什么是今天</div>
            <h2 className="section-title" style={{ margin: "8px 0 0" }}>节气 → 气候 → 营养 → 这一口。</h2>
          </div>
          <div style={{ fontSize: 10, color: "var(--muted)", maxWidth: 280, lineHeight: 1.8 }}>
            不是「推荐」，是一条说得清的链：每条都有出处，每个数字都由成分表算。
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-4" style={{ marginTop: 20 }}>
          {day.steps.map((s, i) => (
            <div key={s.k} className="card" style={{ padding: 18 }}>
              <div className="mono" style={{ fontSize: 9, color: clay }}>{String(i + 1).padStart(2, "0")} · {s.tag}</div>
              <div className="serif" style={{ fontSize: 18, margin: "6px 0 4px" }}>{s.k}</div>
              <div style={{ fontSize: 12, lineHeight: 1.7 }}>{s.t}</div>
              <div style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.8, marginTop: 6 }}>{s.d}</div>
            </div>
          ))}
        </div>

        <AiWhy date="2026-11-28" />

        <div className="grid gap-4 md:grid-cols-3" style={{ marginTop: 18 }}>
          {day.dishes.map((d) => (
            <div key={d.id} className="card" style={{ padding: 20 }}>
              <div className="serif" style={{ fontSize: 20 }}>{d.name}</div>
              <p style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.8, margin: "6px 0 8px" }}>{d.blurb}</p>
              <div className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>
                {d.estimate.kcal} kcal · 蛋白 {d.estimate.protein}g · 纤维 {d.estimate.fiber}g · 钙 {d.estimate.calcium}mg
              </div>
              <div style={{ marginTop: 10, fontSize: 11, lineHeight: 1.9 }}>
                {d.why.map((w, i) => (
                  <div key={i} style={{ color: i === 0 ? "var(--ink)" : "var(--muted)" }}>
                    {i === 0 ? "为什么：" : "· "}{w}
                  </div>
                ))}
                <div style={{ marginTop: 6 }}>怎么烧：{d.cook}</div>
                <div>去哪买：{d.where} · {d.cost}</div>
              </div>
              <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 10, borderTop: "1px dashed rgba(23,25,26,.2)", paddingTop: 8 }}>
                来源：{d.citations.map((c: any) => c.title).join(" / ")}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#ece3d0", padding: "46px 0" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20, flexWrap: "wrap" }}>
            <div>
              <div className="eyebrow" style={{ color: clay }}>节气印章</div>
              <h2 className="section-title" style={{ margin: "8px 0 0" }}>一年 24 个章，盖在吃过的饭上。</h2>
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>已盖 3 / 24 · 不排名，只记录</div>
          </div>
          <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(74px, 1fr))", marginTop: 22 }}>
            {stamps.map((s, i) => {
              const filled = ["小雪", "立冬", "霜降"].includes(s);
              return (
                <div key={s} style={{ aspectRatio: "1", border: "1px solid " + (filled ? "rgba(163,74,42,.55)" : "rgba(23,25,26,.16)"), borderRadius: "50%", display: "grid", placeItems: "center", color: filled ? clay : "rgba(23,25,26,.35)", fontFamily: "var(--serif)", fontSize: 13, transform: filled ? "rotate(-6deg)" : "none", background: filled ? "rgba(163,74,42,.05)" : "transparent" }}>
                  {s}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "50px 24px" }}>
        <div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr]">
          <div>
            <div className="eyebrow" style={{ color: clay }}>素地图 · 三条路</div>
            <h2 className="section-title" style={{ margin: "8px 0 14px" }}>把一座城，吃成一张节气表。</h2>
            <div style={{ display: "grid", gap: 12 }}>
              {[
                ["苍山线", "古城 → 感通寺 → 寂照庵", "斋饭 20 元 · 11:30–13:00 · 现金 · 止语 · 初一十五免费"],
                ["古城线", "北门市场 → 慈缘斋（绿玉路 207 号）→ 无相颂（叶榆路 95 号）", "慈缘斋免费/随喜 · 周三休 · 一餐 ↔ 1 小时义工；无相颂 12:00–13:30 / 18:00–20:30"],
                ["洱海线", "才村 → 素方舟 → 喜洲（无相颂喜洲店 / 粑粑）", "零废弃市集 · 喜洲粑粑甜味也抹猪油（显式标注）"],
              ].map(([t, route, note]) => (
                <div key={t} style={{ borderTop: "1px solid rgba(23,25,26,.16)", paddingTop: 10, display: "grid", gridTemplateColumns: "70px 1fr", gap: 12 }}>
                  <div className="serif" style={{ fontSize: 16 }}>{t}</div>
                  <div>
                    <div style={{ fontSize: 12 }}>{route}</div>
                    <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}>{note}</div>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: "var(--muted)", marginTop: 14, lineHeight: 1.8 }}>
              价格/时间以现场为准（采集 2026-11-28）；寺院斋饭不代售、不配送，只做到店打卡。
              地图用手绘 + 地点卡，不接地图 API。
            </p>

            <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px dashed rgba(23,25,26,.25)" }}>
              <div className="eyebrow" style={{ color: clay }}>点单前先看</div>
              <div className="serif" style={{ fontSize: 19, margin: "6px 0 12px" }}>“素”不是形容词，是五个字段。</div>
              <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", fontSize: 10 }}>
                {[
                  ["纯素", "豌豆尖、豆腐、饵块（素汤）"],
                  ["蛋奶", "乳扇、乳饼、甜三道茶"],
                  ["五辛", "蘸水里的蒜、葱、韭菜"],
                  ["猪油", "喜洲粑粑甜味也抹熟猪油"],
                  ["骨汤", "饵丝/米线默认骨汤"],
                ].map(([k, v]) => (
                  <div key={k} style={{ border: "1px solid rgba(23,25,26,.16)", borderRadius: 8, padding: "8px 10px" }}>
                    <div className="serif" style={{ fontSize: 13 }}>{k}</div>
                    <div style={{ color: "var(--muted)", marginTop: 3, lineHeight: 1.6 }}>{v}</div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 10, color: clay, marginTop: 10, lineHeight: 1.7 }}>
                海菜花全属国家二级保护野生植物，野生不可采食；11 月鲜菌已过季。
              </p>
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ color: clay }}>共食账 · 不记钱</div>
            <h2 className="section-title" style={{ margin: "8px 0 14px" }}>今年，你被谁请过饭？</h2>
            <div style={{ background: "#fbfaf6", border: "1px solid rgba(23,25,26,.16)", padding: "10px 22px" }}>
              {[
                ["11-20", "你在慈缘斋帮厨 1 小时，换了一餐", "一餐 ↔ 1 小时"],
                ["11-22", "恭喜在寂照庵留了一席给你", "寂照庵 · 素斋"],
                ["11-24", "你教了 3 个人腌紫萝卜", "共食时 2h"],
                ["11-26", "你把无相颂的一席再留给了小北", "传递 · 第 2 手"],
              ].map(([d, t, s]) => (
                <div key={d} style={{ display: "grid", gridTemplateColumns: "52px 1fr auto", gap: 10, alignItems: "baseline", padding: "12px 0", borderTop: "1px solid rgba(23,25,26,.1)" }}>
                  <span className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>{d}</span>
                  <span style={{ fontSize: 12 }}>{t}</span>
                  <span style={{ fontSize: 9, color: clay }}>{s}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: "var(--muted)", marginTop: 12, lineHeight: 1.8 }}>
              默认只给自己看；可以选择性公开一条故事，不公开余额、不排名、不催收。
            </p>
          </div>
        </div>
      </section>

      <section style={{ background: green, color: paper, padding: "50px 0" }}>
        <div className="container grid gap-10 md:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mono" style={{ fontSize: 9, letterSpacing: ".18em", color: "rgba(245,244,238,.55)" }}>七日素光 · 节点赞助</div>
            <h2 className="serif" style={{ fontSize: 30, lineHeight: 1.45, margin: "10px 0 14px" }}>
              连续七天，<br />把一餐吃成一张章。
            </h2>
            <p style={{ fontSize: 13, lineHeight: 1.95, color: "rgba(245,244,238,.78)" }}>
              节点出 500 份稻米做池子：7 天打卡满 5 天，得 200 稻米 + 一份当季菜盒；
              满 7 天，再得一张「一席」卡，可以留给自己，也可以留给别人。
            </p>
            <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              {["拍照", "地点", "同伴确认", "随机抽查"].map((x) => (
                <span key={x} className="tag" style={{ color: paper, borderColor: "rgba(245,244,238,.3)" }}>{x}</span>
              ))}
            </div>
          </div>
          <div style={{ background: "rgba(245,244,238,.08)", border: "1px solid rgba(245,244,238,.2)", padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(245,244,238,.7)" }}>
              <span>第 4 天 / 7</span><span>已盖 4 章</span>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <div key={d} style={{ flex: 1, aspectRatio: "1", borderRadius: "50%", border: "1px solid rgba(245,244,238,.4)", display: "grid", placeItems: "center", fontFamily: "var(--serif)", fontSize: 12, background: d <= 4 ? "rgba(245,244,238,.16)" : "transparent", color: d <= 4 ? paper : "rgba(245,244,238,.4)" }}>{d}</div>
              ))}
            </div>
            <div style={{ marginTop: 18, fontSize: 11, lineHeight: 1.9, color: "rgba(245,244,238,.7)" }}>
              奖励走「领取码 / Rice 任务」，应用不增发、不转账；节点是出资方。
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "46px 24px 70px" }}>
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <div className="eyebrow" style={{ color: clay }}>为什么是大理</div>
            <h2 className="section-title" style={{ margin: "8px 0 12px" }}>一座每天都在吃素的城市。</h2>
            <ul style={{ fontSize: 13, lineHeight: 2, color: "rgba(23,25,26,.7)", paddingLeft: 18 }}>
              <li>2026 上半年大理市旅居人口近 20 万，旅居创业相关市场主体 3.7 万户。</li>
              <li>古城有一条 424 米、13 家素食的街；素方舟聚集 70+ 生态农人。</li>
              <li>寂照庵的素斋排队、感通寺的斋饭、喜洲的粑粑、白族的腌菜——素食不是小众，是日常。</li>
              <li>但游客不知道去哪吃、素食者不知道纯不纯、本地农场不知道种什么——信息与信任都缺。</li>
            </ul>
          </div>
          <div className="grid gap-3" style={{ alignContent: "start" }}>
            {[
              ["场景 25", "5", "真实的人/地点/当季食材；每天都能用"],
              ["创新 20", "4.5", "节气 × 食养 × 一席礼物 × 共食账，不是菜谱 App"],
              ["技术 20", "4", "知识库 + LLM 推理 + 打卡 + 领取码 + 手绘地图"],
              ["完成 20", "3.5", "一餐/一席/一章即可闭环；全量地图可砍"],
              ["市场 15", "4", "20 万旅居人口；餐厅/农场/社区都可合作"],
            ].map(([k, v, d]) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "70px 40px 1fr", gap: 12, alignItems: "baseline", borderTop: "1px solid rgba(23,25,26,.16)", paddingTop: 10 }}>
                <span className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>{k}</span>
                <span className="serif" style={{ fontSize: 21, color: clay }}>{v}</span>
                <span style={{ fontSize: 11, color: "rgba(23,25,26,.66)", lineHeight: 1.7 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/lab" className="btn btn-primary">回赛道实验室</Link>
          <Link href="/lab/co-create" className="btn">看共事</Link>
          <a href="https://github.com/byxacb/daoji" className="btn btn-ghost" target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <p style={{ fontSize: 10, color: "var(--muted)", marginTop: 16, lineHeight: 1.8 }}>
          概念页：食材/营养/文化/地点待与知识库、田野调研对齐；不构成医疗建议。
        </p>
      </section>
    </div>
  );
}
