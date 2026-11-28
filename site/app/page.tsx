import Link from "next/link";
import { whyToday } from "@/lib/why";
import { getWeather } from "@/lib/weather";
import routes from "@/data/routes.json";
import { IngredientIcon, PatternBand, TermRing } from "@/components/food-art";

const kindFor: Record<string, string> = {
  r1: "pea", r2: "bean", r3: "mushroom", r4: "lotus", r5: "yam", r6: "rice",
  r7: "walnut", r8: "mushroom", r9: "tofu", r10: "rice", r11: "rice", r12: "radish",
  r13: "pea", r14: "pea", r15: "tofu", r16: "mushroom", r17: "tofu", r18: "mushroom",
  r19: "bean", r20: "radish", r21: "bean", r22: "bean", r23: "rice", r24: "mushroom",
  r25: "rice", r26: "mushroom", r27: "rice", r28: "mushroom", r29: "lotus", r30: "rice",
};

export default async function Home() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(new Date());
  const weather = await getWeather(today);
  const day = whyToday(new Date(today + "T12:00:00+08:00"), [], weather);

  return (
    <div style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <section className="container" style={{ paddingTop: 54, paddingBottom: 40, maxWidth: 1200 }}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div className="fade-up">
            <div className="eyebrow" style={{ color: "var(--seal)" }}>食光 · 苍洱素行 · 大理</div>
            <h1 className="h-display" style={{ fontSize: "clamp(42px,6.2vw,76px)", margin: "16px 0 20px" }}>
              大理的冬天，<br />是从一碗<br />豌豆尖开始的。
            </h1>
            <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(23,25,26,.66)", maxWidth: 470 }}>
              24 个节气、59 样本地食材、30 道菜。今天吃什么、为什么、去哪买；
              再留一席，给身边的人。
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 26, flexWrap: "wrap" }}>
              <Link href="/today" className="btn btn-primary">今天吃什么</Link>
              <Link href="/route" className="btn">三条素食路线</Link>
            </div>
            <div style={{ display: "flex", gap: 26, marginTop: 34, flexWrap: "wrap" }}>
              {[["24", "节气"], ["59", "食材"], ["30", "菜谱"], ["3", "条路线"]].map(([n, l]) => (
                <div key={l}>
                  <div className="serif" style={{ fontSize: 24 }}>{n}</div>
                  <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: ".08em" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="fade-up" style={{ position: "relative", minHeight: 380, display: "grid", placeItems: "center" }}>
            <img src="/img/bowl.svg" alt="一碗豌豆尖素面" style={{ width: "92%", maxWidth: 520, display: "block" }} />
            <div style={{ position: "absolute", top: -6, right: 0 }}>
              <TermRing active={day.term.name} size={116} />
            </div>
            <div style={{ position: "absolute", right: 0, bottom: 26, background: "#fbfaf6", border: "1px solid rgba(23,25,26,.14)", padding: "10px 14px", maxWidth: 220 }}>
              <div className="mono" style={{ fontSize: 8, color: "var(--muted)", letterSpacing: ".14em" }}>TODAY · {weather.temp}</div>
              <div className="serif" style={{ fontSize: 16, marginTop: 3 }}>{day.dishes[0]?.name}</div>
            </div>
          </div>
        </div>
      </section>

      <PatternBand />

      <section className="container" style={{ padding: "34px 24px 20px", maxWidth: 1200 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
          <div>
            <div className="eyebrow" style={{ color: "var(--seal)" }}>今日三菜 · {day.term.name}</div>
            <h2 className="section-title" style={{ margin: "6px 0 0" }}>先看菜，再看理由。</h2>
          </div>
          <Link href="/today" className="btn btn-sm">看完整食养 →</Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 18 }}>
          {day.dishes.map((d) => (
            <Link key={d.id} href={"/today?dish=" + encodeURIComponent(d.name)} className="card" style={{ padding: 18, display: "block" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div className="serif" style={{ fontSize: 21 }}>{d.name}</div>
                <IngredientIcon kind={kindFor[d.id] ?? "rice"} size={40} />
              </div>
              <div className="mono" style={{ fontSize: 9, color: "var(--muted)", marginTop: 6 }}>
                {d.estimate.kcal} kcal · 蛋白 {d.estimate.protein}g · 钙 {d.estimate.calcium}mg
              </div>
              <p style={{ fontSize: 11, lineHeight: 1.8, color: "rgba(23,25,26,.68)", margin: "8px 0 0" }}>{d.why[0]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container" style={{ padding: "26px 24px 46px", maxWidth: 1200 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
          <div>
            <div className="eyebrow" style={{ color: "var(--seal)" }}>03 文创文旅 · 素食文化</div>
            <h2 className="section-title" style={{ margin: "6px 0 0" }}>三条路线，一张席图。</h2>
          </div>
          <Link href="/map" className="btn btn-sm">看苍洱席图 →</Link>
        </div>

        <div style={{ marginTop: 14, borderTop: "1px solid rgba(23,25,26,.16)" }}>
          {routes.map((r) => (
            <Link key={r.id} href={"/route/" + r.id} style={{ display: "grid", gridTemplateColumns: "44px 1fr auto", gap: 16, padding: "16px 0", borderBottom: "1px solid rgba(23,25,26,.1)", alignItems: "baseline" }}>
              <span className="mono" style={{ fontSize: 10, color: "var(--seal)" }}>{r.n}</span>
              <span>
                <span className="serif" style={{ fontSize: 20 }}>{r.name}</span>
                <span style={{ fontSize: 11, color: "var(--muted)", marginLeft: 10 }}>{r.tag}</span>
              </span>
              <span className="serif" style={{ fontSize: 18 }}>¥{r.price}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container" style={{ padding: "0 24px 54px", maxWidth: 1200 }}>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/seat/new" style={{ background: "#1e3a50", color: "#f5f4ee", padding: 26, display: "block" }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: ".16em", color: "rgba(245,244,238,.55)" }}>一席 · YI XI</div>
            <h2 className="serif" style={{ fontSize: 26, lineHeight: 1.45, margin: "8px 0 10px" }}>今天多做了一份，<br />留一席给你。</h2>
            <p style={{ fontSize: 11, lineHeight: 1.9, color: "rgba(245,244,238,.7)" }}>买一席，撕成两半；两个人都到，才生效。</p>
            <div style={{ marginTop: 14, fontSize: 11, color: "rgba(245,244,238,.9)" }}>留一席 →</div>
          </Link>
          <Link href="/help" className="card" style={{ padding: 26, display: "block" }}>
            <div className="mono" style={{ fontSize: 9, letterSpacing: ".16em", color: "var(--muted)" }}>互助 · 桌边的事</div>
            <h2 className="serif" style={{ fontSize: 26, lineHeight: 1.45, margin: "8px 0 10px" }}>帮忙可以被感谢，<br />但不能被定价。</h2>
            <p style={{ fontSize: 11, lineHeight: 1.9, color: "var(--muted)" }}>发一个具体需求，等一个人接；完成由双方确认。人情 0 米。</p>
            <div style={{ marginTop: 14, fontSize: 11, color: "var(--seal)" }}>去互助 →</div>
          </Link>
        </div>
      </section>

      <section style={{ background: "#e6e4da", padding: "22px 0" }}>
        <div className="container" style={{ maxWidth: 1200, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div style={{ fontSize: 11, color: "rgba(23,25,26,.65)" }}>
            乡建承诺市集：稻米认领收成、房间、课程；保留为支付与凭证底座。
          </div>
          <Link href="/market" className="btn btn-sm">去市集 →</Link>
        </div>
      </section>
    </div>
  );
}
