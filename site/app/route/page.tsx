import Link from "next/link";
import routes from "@/data/routes.json";

export default function RoutePage() {
  return (
    <div style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <section className="container" style={{ paddingTop: 54, paddingBottom: 34 }}>
        <div className="eyebrow" style={{ color: "var(--seal)" }}>03 文创文旅 · 素食文化与创新文旅</div>
        <h1 className="h-display" style={{ fontSize: "clamp(40px,5.6vw,66px)", margin: "14px 0 14px" }}>
          三条路线，<br />三种走进大理的方式。
        </h1>
        <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(23,25,26,.66)", maxWidth: 620 }}>
          不是美食榜，是三条有人讲、有出处、有礼仪的素食路线。
          半日、一日、两日；一顿面、一顿斋饭、一桌白族素宴。
        </p>
        <Link href="/map" className="btn btn-sm" style={{ marginTop: 16 }}>看苍洱席图</Link>
      </section>

      <section className="container" style={{ paddingBottom: 60 }}>
        {routes.map((r) => (
          <div key={r.id} style={{ borderTop: "1px solid rgba(23,25,26,.18)", padding: "26px 0", display: "grid", gridTemplateColumns: "64px 1fr 220px", gap: 24, alignItems: "start" }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--seal)" }}>{r.n}</div>
            <div>
              <div style={{ display: "flex", gap: 10, alignItems: "baseline", flexWrap: "wrap" }}>
                <h2 className="serif" style={{ fontSize: 26, margin: 0 }}>{r.name}</h2>
                <span className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>{r.tag}</span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.9, color: "rgba(23,25,26,.66)", margin: "8px 0 0", maxWidth: 560 }}>{r.summary}</p>
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 10, lineHeight: 1.9 }}>
                {r.stops.map((s) => s.t + " " + s.place).join("  →  ")}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="serif" style={{ fontSize: 28 }}>¥{r.price}</div>
              <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 4 }}>{r.priceNote}</div>
              <Link href={"/route/" + r.id} className="btn btn-sm" style={{ marginTop: 12 }}>看这一天</Link>
            </div>
          </div>
        ))}
        <p style={{ fontSize: 10, color: "var(--muted)", marginTop: 20, lineHeight: 1.9 }}>
          地点与价格以现场为准，采集 2026-11-28；无相颂/慈缘斋/寂照庵未签约，寺院只到店吃、不代售。
        </p>
      </section>
    </div>
  );
}
