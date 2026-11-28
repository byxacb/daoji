import Link from "next/link";
import { whyToday } from "@/lib/why";
import { getWeather } from "@/lib/weather";
import { AiWhy } from "@/components/ai-why";
import { IngredientIcon, TermRing } from "@/components/food-art";
import images from "@/data/images.json";

const goals = [
  ["", "不设目标"],
  ["calcium", "补钙"],
  ["iron", "补铁"],
  ["fiber", "高纤维"],
  ["protein", "高蛋白"],
  ["lowfat", "低脂"],
];

const avoidOptions = ["花生", "坚果", "大豆", "五辛", "蛋奶", "麸质"];

const imgFor: Record<string, string> = {
  r1: "wandouxian", r2: "qingcandou", r3: "bailuobo", r4: "lianou",
  r8: "xianggu", r9: "doufu", r10: "nangua", r12: "bailuobo",
  r13: "chunsun", r15: "doufu", r16: "xianggu", r17: "fanqie",
  r21: "kugua", r23: "banli", r24: "yutou", r28: "nangua",
  r29: "lianou", r30: "yutou",
};

function DishPhoto({ id, term }: { id: string; term: string }) {
  const key = imgFor[id];
  const img = key ? (images as any)[key] : null;
  if (!img?.src) return null;
  return (
    <figure style={{ margin: "0 0 12px", position: "relative" }}>
      <img
        src={img.src}
        alt={term + " 食材图"}
        loading="lazy"
        style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block", borderRadius: 3 }}
      />
      <span className="tag" style={{ position: "absolute", top: 8, left: 8, background: "rgba(251,250,246,.94)", fontSize: 9 }}>
        {term}
      </span>
      <figcaption style={{ fontSize: 8, color: "var(--muted)", marginTop: 4, lineHeight: 1.6 }}>
        食材图 · <a href={img.source} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>{img.title}</a>
        {" · "}{img.license}{img.artist ? " · " + img.artist : ""}
      </figcaption>
    </figure>
  );
}

const kindFor: Record<string, string> = {
  r1: "pea", r2: "bean", r3: "mushroom", r4: "lotus", r5: "yam", r6: "rice",
  r7: "walnut", r8: "mushroom", r9: "tofu", r10: "rice", r11: "rice", r12: "radish",
  r13: "pea", r14: "pea", r15: "tofu", r16: "mushroom", r17: "tofu", r18: "mushroom",
  r19: "bean", r20: "radish", r21: "bean", r22: "bean", r23: "rice", r24: "mushroom",
  r25: "rice", r26: "mushroom", r27: "rice", r28: "mushroom", r29: "lotus", r30: "rice",
};

function shift(dateISO: string, days: number) {
  const d = new Date(dateISO + "T12:00:00+08:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export default async function TodayPage({ searchParams }: { searchParams: Promise<{ date?: string; avoid?: string | string[]; goal?: string }> }) {
  const sp = await searchParams;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(new Date());
  const dateISO = /^\d{4}-\d{2}-\d{2}$/.test(sp.date || "") ? sp.date! : today;
  const avoidRaw = Array.isArray(sp.avoid) ? sp.avoid.join(",") : sp.avoid || "";
  const avoid = avoidRaw.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 6);
  const goal = (["calcium", "iron", "fiber", "protein", "lowfat"] as const).includes(sp.goal as any) ? (sp.goal as any) : "";
  const weather = await getWeather(dateISO);
  const day = whyToday(new Date(dateISO + "T12:00:00+08:00"), avoid, weather, goal);

  return (
    <div style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <section className="container" style={{ paddingTop: 44, paddingBottom: 20, maxWidth: 1080 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
          <div className="eyebrow" style={{ color: "var(--seal)" }}>今日食养 · {dateISO}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <TermRing active={day.term.name} size={96} />
            <div className="mono" style={{ fontSize: 9, color: "var(--muted)", lineHeight: 1.8 }}>
              {day.weather.place}<br />{day.weather.temp} · 湿度 {day.weather.humidity}%<br />{day.weather.source}
            </div>
          </div>
        </div>
        <h1 className="h-display" style={{ fontSize: "clamp(38px,5.4vw,64px)", margin: "12px 0 8px" }}>
          {day.term.name} · {day.term.hou[0]}
        </h1>
        <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(23,25,26,.68)", maxWidth: 680 }}>{day.term.line}</p>

        <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 16, flexWrap: "wrap", fontSize: 11 }}>
          <Link href={"/today?date=" + shift(dateISO, -1) + "&avoid=" + encodeURIComponent(avoid.join(",")) + "&goal=" + goal} style={{ color: "var(--muted)" }}>← 昨天</Link>
          <Link href={"/today"} style={{ color: "var(--seal)" }}>今天</Link>
          <Link href={"/today?date=" + shift(dateISO, 1) + "&avoid=" + encodeURIComponent(avoid.join(",")) + "&goal=" + goal} style={{ color: "var(--muted)" }}>明天 →</Link>
          <span style={{ color: "var(--muted)" }}>·</span>
          <Link href="/route" style={{ color: "var(--muted)" }}>素食文旅</Link>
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

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18, marginTop: 24 }}>
          {day.dishes.map((d) => (
            <article key={d.id} className="card" style={{ padding: 20 }}>
              <DishPhoto id={d.id} term={day.term.name} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div className="serif" style={{ fontSize: 22 }}>{d.name}</div>
                <IngredientIcon kind={kindFor[d.id] ?? "rice"} size={42} />
              </div>
              <p style={{ fontSize: 11, lineHeight: 1.8, color: "var(--muted)", margin: "6px 0 10px" }}>{d.blurb}</p>
              <div className="mono" style={{ fontSize: 9, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3, color: "var(--muted)" }}>
                <span>{d.estimate.kcal} kcal</span><span>蛋白 {d.estimate.protein}g</span>
                <span>纤维 {d.estimate.fiber}g</span><span>钙 {d.estimate.calcium}mg</span>
                <span>铁 {d.estimate.iron}mg</span><span>维 C {d.estimate.vc}mg</span>
              </div>
              <div style={{ fontSize: 11, lineHeight: 1.9, marginTop: 10 }}>
                <div>为什么：{d.why[0]}</div>
              </div>
              <Link href={"/checkin?dish=" + encodeURIComponent(d.name)} className="btn btn-sm" style={{ marginTop: 10 }}>
                今天吃了这个 → 盖章
              </Link>
              <details style={{ marginTop: 10, fontSize: 11, lineHeight: 1.9 }}>
                <summary style={{ cursor: "pointer", color: "var(--seal)" }}>做法 / 去哪买 / 来源</summary>
                <ol style={{ paddingLeft: 18, margin: "8px 0 0" }}>
                  {d.steps.map((s: string) => <li key={s}>{s}</li>)}
                </ol>
                <div style={{ color: "var(--muted)", marginTop: 6 }}>{d.where} · {d.cost}</div>
                <div style={{ color: "var(--muted)", marginTop: 4 }}>来源：{d.citations.map((c: any) => c.title).join(" / ")}</div>
              </details>
            </article>
          ))}
        </div>

        <div style={{ marginTop: 26, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
          {day.steps.map((s, i) => (
            <div key={s.k} style={{ borderTop: "1px solid rgba(23,25,26,.14)", paddingTop: 10 }}>
              <div className="mono" style={{ fontSize: 9, color: "var(--seal)" }}>0{i + 1} · {s.tag}</div>
              <div className="serif" style={{ fontSize: 16, marginTop: 3 }}>{s.k}</div>
              <div style={{ fontSize: 11, lineHeight: 1.8 }}>{s.t}</div>
              <div style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.8, marginTop: 3 }}>{s.d}</div>
            </div>
          ))}
        </div>

        <AiWhy date={dateISO} avoid={avoid} goal={goal} />

        <p style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.9, marginTop: 18 }}>
          营养值为估算（±15%）；不构成医疗建议；忌口不替代医生。
        </p>
      </section>
    </div>
  );
}
