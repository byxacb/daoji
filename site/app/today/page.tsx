import Link from "next/link";
import { buildDay, gapLabel, gapReason } from "@/lib/assistant";
import { getWeather } from "@/lib/weather";
import images from "@/data/images.json";
import { AiChain } from "@/components/ai-chain";

const goals = [
  ["", "不设目标"],
  ["calcium", "补钙"],
  ["iron", "补铁"],
  ["fiber", "高纤维"],
  ["protein", "高蛋白"],
  ["lowfat", "低脂"],
];

const avoidOptions = ["花生", "坚果", "大豆", "五辛", "蛋奶", "麸质"];

function shift(dateISO: string, days: number) {
  const d = new Date(dateISO + "T12:00:00+08:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function FoodPhoto({ part, term, big = false }: { part: any; term: string; big?: boolean }) {
  const img = (images as any)[part.id];
  if (!img) return null;
  return (
    <figure style={{ margin: 0, position: "relative" }}>
      <img
        src={img.src}
        alt={part.name + " 食材图"}
        loading="lazy"
        style={{ width: "100%", aspectRatio: big ? "16 / 9" : "4 / 3", objectFit: "cover", display: "block", borderRadius: 3 }}
      />
      <span className="tag" style={{ position: "absolute", top: 8, left: 8, background: "rgba(251,250,246,.94)", fontSize: 9 }}>
        {term}
      </span>
      <figcaption style={{ fontSize: 8, color: "var(--muted)", marginTop: 5, lineHeight: 1.6 }}>
        食材图 · <a href={img.source} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>{img.title}</a>
        {" · "}{img.license}{img.artist ? " · " + img.artist : ""}
      </figcaption>
    </figure>
  );
}

export default async function TodayPage({ searchParams }: { searchParams: Promise<{ date?: string; avoid?: string | string[]; goal?: string }> }) {
  const sp = await searchParams;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(new Date());
  const dateISO = /^\d{4}-\d{2}-\d{2}$/.test(sp.date || "") ? sp.date! : today;
  const avoidRaw = Array.isArray(sp.avoid) ? sp.avoid.join(",") : sp.avoid || "";
  const avoid = avoidRaw.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 6);
  const goal = (["calcium", "iron", "fiber", "protein", "lowfat"] as const).includes(sp.goal as any) ? (sp.goal as any) : "";
  const weather = await getWeather(dateISO);
  const day = buildDay(new Date(dateISO + "T12:00:00+08:00"), avoid, goal, weather);
  const est = day.primary.estimate;
  const heroPart = day.primary.parts.find((p: any) => (images as any)[p.id]) || day.primary.parts[0];

  return (
    <div style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <section className="container" style={{ paddingTop: 44, paddingBottom: 18, maxWidth: 1080 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
          <div className="eyebrow" style={{ color: "var(--seal)" }}>今日食养 · {dateISO}</div>
          <div className="mono" style={{ fontSize: 9, color: "var(--muted)", textAlign: "right", lineHeight: 1.8 }}>
            {weather.place}<br />{weather.temp} · 湿度 {weather.humidity}%<br />{weather.source}
          </div>
        </div>
        <h1 className="h-display" style={{ fontSize: "clamp(38px,5.4vw,64px)", margin: "12px 0 8px" }}>
          {day.term.name} · {day.term.hou[0]}
        </h1>
        <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(23,25,26,.68)", maxWidth: 680 }}>{day.term.line}</p>

        <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 16, flexWrap: "wrap", fontSize: 11 }}>
          <Link href={"/today?date=" + shift(dateISO, -1) + "&avoid=" + encodeURIComponent(avoid.join(",")) + "&goal=" + goal} style={{ color: "var(--muted)" }}>← 昨天</Link>
          <Link href="/today" style={{ color: "var(--seal)" }}>今天</Link>
          <Link href={"/today?date=" + shift(dateISO, 1) + "&avoid=" + encodeURIComponent(avoid.join(",")) + "&goal=" + goal} style={{ color: "var(--muted)" }}>明天 →</Link>
          <span style={{ color: "var(--muted)" }}>·</span>
          <Link href="/map" style={{ color: "var(--muted)" }}>苍洱地图</Link>
          <Link href="/help" style={{ color: "var(--muted)" }}>互助</Link>
        </div>

        <form method="get" action="/today" style={{ display: "flex", gap: 12, alignItems: "end", flexWrap: "wrap", marginTop: 22, padding: "16px 0", borderTop: "1px solid rgba(23,25,26,.14)", borderBottom: "1px solid rgba(23,25,26,.14)" }}>
          <label>
            <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>日期</div>
            <input type="date" name="date" defaultValue={dateISO} className="field" style={{ width: 150 }} />
          </label>
          <label>
            <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>目标</div>
            <select name="goal" defaultValue={goal} className="field" style={{ width: 130 }}>
              {goals.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <div>
            <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>忌口</div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingTop: 6 }}>
              {avoidOptions.map((x) => (
                <label key={x} style={{ fontSize: 11, display: "flex", gap: 4, alignItems: "center" }}>
                  <input type="checkbox" name="avoid" value={x} defaultChecked={avoid.includes(x)} /> {x}
                </label>
              ))}
            </div>
          </div>
          <button className="btn btn-primary" style={{ padding: "9px 16px" }}>看今天</button>
        </form>
      </section>

      <section className="container" style={{ paddingBottom: 20, maxWidth: 1080 }}>
        <div className="eyebrow" style={{ color: "var(--seal)" }}>今天的推理</div>
        <h2 className="section-title" style={{ margin: "6px 0 0" }}>节气 → 身体 → 缺口 → 食材 → 这一道。</h2>

        <div style={{ marginTop: 18, borderTop: "1px solid rgba(23,25,26,.16)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 18, padding: "16px 0", borderBottom: "1px solid rgba(23,25,26,.1)" }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--seal)", paddingTop: 4 }}>01 节气</div>
            <div>
              <div className="serif" style={{ fontSize: 20 }}>{day.term.name} · {day.term.hou.join(" / ")}</div>
              <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.8, marginTop: 2 }}>{day.term.line}</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 18, padding: "16px 0", borderBottom: "1px solid rgba(23,25,26,.1)" }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--seal)", paddingTop: 4 }}>02 身体</div>
            <div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {day.profile.body.map((x: string) => <span key={x} className="tag" style={{ fontSize: 11 }}>{x}</span>)}
              </div>
              <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 6 }}>这个节气里常见的感受，不是诊断。</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 18, padding: "16px 0", borderBottom: "1px solid rgba(23,25,26,.1)" }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--seal)", paddingTop: 4 }}>03 缺口</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>
              {day.profile.gaps.map((g: any) => (
                <div key={g}>
                  <div className="serif" style={{ fontSize: 17 }}>{gapLabel[g as keyof typeof gapLabel]}</div>
                  <div style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.8 }}>{gapReason[g as keyof typeof gapReason]}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 18, padding: "16px 0", borderBottom: "1px solid rgba(23,25,26,.1)" }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--seal)", paddingTop: 4 }}>04 食材</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12 }}>
              {day.primary.parts.map((p: any) => (
                <div key={p.id} style={{ borderTop: "1px solid rgba(23,25,26,.12)", paddingTop: 6 }}>
                  <div className="serif" style={{ fontSize: 16 }}>{p.name} {p.grams}g</div>
                  <div style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.8 }}>{p.matches.length ? p.matches.join(" · ") : "当季搭配"}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 18, padding: "16px 0" }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--seal)", paddingTop: 4 }}>05 这一道</div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap", alignItems: "baseline" }}>
              <div className="serif" style={{ fontSize: 24 }}>{day.primary.name}</div>
              <a href="#dish" className="btn btn-sm">看做法与营养 ↓</a>
            </div>
          </div>
        </div>
      </section>

      <section id="dish" className="container" style={{ paddingBottom: 26, maxWidth: 1080, scrollMarginTop: 80 }}>
        <div className="dish-two" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.05fr) minmax(0,.95fr)", gap: 30, alignItems: "start" }}>
          <div>{heroPart && <FoodPhoto part={heroPart} term={day.term.name} big />}</div>
          <div>
            <div className="eyebrow" style={{ color: "var(--seal)" }}>今日一菜 · {day.term.name}</div>
            <h2 className="h-display" style={{ fontSize: 34, margin: "8px 0 10px" }}>{day.primary.name}</h2>
            <ol style={{ paddingLeft: 18, margin: 0, fontSize: 12, lineHeight: 1.9 }}>
              {day.primary.why.map((x: string) => <li key={x} style={{ marginBottom: 6 }}>{x}</li>)}
            </ol>
            <AiChain date={dateISO} fallback={day.primary.why.join(" ")} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 10, marginTop: 22, borderTop: "1px solid rgba(23,25,26,.16)", paddingTop: 14 }}>
          {[
            ["热量", est.kcal, "kcal"],
            ["蛋白", est.protein, "g"],
            ["纤维", est.fiber, "g"],
            ["钙", est.calcium, "mg"],
            ["铁", est.iron, "mg"],
            ["维 C", est.vc, "mg"],
            ["钾", est.potassium, "mg"],
            ["β-胡萝卜素", est.betaCarotene, "μg"],
          ].map(([l, v, u]) => (
            <div key={String(l)}>
              <div className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>{l}</div>
              <div className="serif" style={{ fontSize: 18 }}>{v}<span style={{ fontSize: 9, color: "var(--muted)", marginLeft: 2 }}>{u}</span></div>
            </div>
          ))}
        </div>

        <div className="how-two" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 20 }}>
          <div>
            <div className="eyebrow">做法</div>
            <ol style={{ paddingLeft: 18, margin: "8px 0 0", fontSize: 11, lineHeight: 1.9 }}>
              {day.primary.steps.map((s: string) => <li key={s}>{s}</li>)}
            </ol>
          </div>
          <div>
            <div className="eyebrow">为什么有说服力</div>
            <div style={{ fontSize: 11, lineHeight: 1.9, color: "rgba(23,25,26,.72)", marginTop: 8 }}>
              {day.primary.parts.filter((p: any) => p.matches.length).map((p: any) => (
                <div key={p.id}>{p.name} {p.grams}g：{p.matches.join("、")}。</div>
              ))}
              <div style={{ marginTop: 6, color: "var(--muted)" }}>数字按成分表 × 克数估算（±15%）。</div>
            </div>
          </div>
        </div>

        <p style={{ fontSize: 9, color: "var(--muted)", lineHeight: 1.8, marginTop: 14 }}>
          来源：{day.primary.citations.join(" / ")}。{day.disclaimer}
        </p>
      </section>

      <section className="container" style={{ paddingBottom: 60, maxWidth: 1080 }}>
        <div className="eyebrow">另外两道</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14, marginTop: 10 }}>
          {day.alternatives.map((a: any) => (
            <div key={a.id} className="card" style={{ padding: 16 }}>
              <div className="serif" style={{ fontSize: 19 }}>{a.name}</div>
              <div className="mono" style={{ fontSize: 9, color: "var(--muted)", marginTop: 4 }}>{a.est.kcal} kcal · 蛋白 {a.est.protein}g · 纤维 {a.est.fiber}g</div>
              <div style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.8, marginTop: 6 }}>
                {a.items.map((i: any) => i.name + " " + i.grams + "g").join("、")}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
