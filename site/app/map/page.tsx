import Link from "next/link";
import { DaliMap } from "@/components/food-art";
import places from "@/data/places.json";

const routeMeta = [
  { id: "gucheng", n: "01", name: "古城半日", price: "198", color: "#a63a2b", line: "dashed" },
  { id: "cangshan", n: "02", name: "苍山一日", price: "398", color: "#2a5341", line: "solid" },
  { id: "xizhou", n: "03", name: "喜洲两日", price: "1280", color: "#1e3a50", line: "dotted" },
];

const guideIds = new Set(["beimen", "wuxiangsong", "jizhaoyan"]);

const pins: Record<string, [number, number]> = {
  beimen: [42.5, 53.7],
  wuxiangsong: [48.75, 61.1],
  ciyuanzhai: [44.6, 64.8],
  gantongsi: [37.5, 44.4],
  jizhaoyan: [31.25, 34.3],
  xizhou: [65.6, 32.4],
  zhoucheng: [71.9, 26.9],
  sufangzhou: [55.6, 73.1],
};

export default function MapPage() {
  return (
    <div style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <section className="container" style={{ paddingTop: 44, paddingBottom: 24, maxWidth: 1180 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
          <div>
            <div className="eyebrow" style={{ color: "var(--seal)" }}>苍洱席图 · 手绘 · 2026-11-28</div>
            <h1 className="h-display" style={{ fontSize: "clamp(38px,5.2vw,62px)", margin: "10px 0 8px" }}>三条线，一张图。</h1>
          </div>
          <p style={{ fontSize: 12, lineHeight: 1.9, color: "var(--muted)", maxWidth: 300 }}>
            比例尺是时间：步行 10 分钟 = 8mm。点图上的点，看地点；点右边的线，看路线。
          </p>
        </div>

        <div className="map-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 300px", gap: 30, marginTop: 26, alignItems: "start" }}>
          <div style={{ position: "relative", border: "1px solid rgba(23,25,26,.16)", background: "#f5f4ee", aspectRatio: "800 / 540" }}>
            <DaliMap />
            {places.map((p) => {
              const pos = pins[p.id];
              if (!pos) return null;
              return (
                <a key={p.id} href={"#" + p.id} aria-label={p.name}
                  style={{ position: "absolute", left: pos[0] + "%", top: pos[1] + "%", width: 30, height: 30, transform: "translate(-50%,-50%)", borderRadius: "50%", border: "1px solid transparent" }}
                  title={p.name}
                />
              );
            })}
          </div>

          <aside>
            <div className="eyebrow">三条线</div>
            {routeMeta.map((r) => (
              <Link key={r.id} href={"/route/" + r.id} style={{ display: "block", padding: "12px 0", borderBottom: "1px solid rgba(23,25,26,.12)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)" }}>
                  <span>{r.n}</span><span>¥{r.price}</span>
                </div>
                <div className="serif" style={{ fontSize: 18, marginTop: 2 }}>{r.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <span style={{ width: 34, borderTop: "1px " + r.line + " " + r.color }} />
                  <span style={{ fontSize: 9, color: "var(--muted)" }}>{r.line === "dashed" ? "半日 · 市场/素菜馆" : r.line === "solid" ? "一日 · 苍山/斋堂" : "两日 · 喜洲/扎染"}</span>
                </div>
              </Link>
            ))}
            <div style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.9, marginTop: 12 }}>
              地点章只做记录，不做交易；寺院只到店吃、不代售。价格与营业时间以现场为准。
            </div>
          </aside>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 60, maxWidth: 1180 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          {places.map((p) => (
            <div key={p.id} id={p.id} className="card" style={{ padding: 18, scrollMarginTop: 90 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                <div className="serif" style={{ fontSize: 20 }}>{p.name}</div>
                <span className="mono" style={{ fontSize: 9, color: "var(--seal)" }}>{p.kind}</span>
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>{p.address}</div>
              <div style={{ fontSize: 11, marginTop: 8 }}>{p.hours} · {p.price}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                {p.tags.map((t) => <span key={t} className="tag" style={{ fontSize: 9 }}>{t}</span>)}
              </div>
              <p style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.8, margin: "8px 0 0" }}>{p.note}</p>
              {p.route && <Link href={"/route/" + p.route} style={{ fontSize: 10, color: "var(--seal)", display: "inline-block", marginTop: 8, marginRight: 12 }}>在路线里 →</Link>}
              {guideIds.has(p.id) && <Link href={"/guide/" + p.id} style={{ fontSize: 10, color: "var(--seal)", display: "inline-block", marginTop: 8 }}>90 秒导览 →</Link>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
