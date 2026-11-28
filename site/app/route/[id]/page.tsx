import Link from "next/link";
import { notFound } from "next/navigation";
import routes from "@/data/routes.json";

export default async function RouteDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = routes.find((x) => x.id === id);
  if (!r) notFound();

  return (
    <div style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <div className="container" style={{ paddingTop: 40, paddingBottom: 70, maxWidth: 1040 }}>
        <Link href="/route" style={{ fontSize: 11, color: "var(--muted)" }}>← 三条路线</Link>
        <div className="eyebrow" style={{ color: "var(--seal)", marginTop: 18 }}>路线 {r.n} · {r.tag}</div>
        <h1 className="h-display" style={{ fontSize: "clamp(34px,4.6vw,54px)", margin: "10px 0 10px" }}>{r.name}</h1>
        <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(23,25,26,.66)", maxWidth: 640 }}>{r.summary}</p>

        <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 40, marginTop: 34, alignItems: "start" }}>
          <div>
            {r.stops.map((s, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "82px 1fr", gap: 18, padding: "18px 0", borderTop: i === 0 ? "1px solid rgba(23,25,26,.2)" : "1px solid rgba(23,25,26,.1)" }}>
                <div className="mono" style={{ fontSize: 10, color: "var(--seal)", paddingTop: 4 }}>{s.t}</div>
                <div>
                  <div className="serif" style={{ fontSize: 20 }}>{s.place}</div>
                  <div style={{ fontSize: 12, lineHeight: 1.9, marginTop: 4 }}>{s.what}</div>
                  <div style={{ fontSize: 11, lineHeight: 1.8, color: "var(--muted)", marginTop: 2 }}>{s.why}</div>
                </div>
              </div>
            ))}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 24 }}>
              <div style={{ borderTop: "1px solid rgba(23,25,26,.18)", paddingTop: 12 }}>
                <div className="eyebrow">文化</div>
                <p style={{ fontSize: 12, lineHeight: 1.9, color: "rgba(23,25,26,.7)" }}>{r.culture}</p>
              </div>
              <div style={{ borderTop: "1px solid rgba(23,25,26,.18)", paddingTop: 12 }}>
                <div className="eyebrow">吃</div>
                <p style={{ fontSize: 12, lineHeight: 1.9, color: "rgba(23,25,26,.7)" }}>{r.food}</p>
              </div>
            </div>

            <p style={{ fontSize: 10, lineHeight: 1.9, color: "var(--muted)", marginTop: 18 }}>{r.notes}</p>
          </div>

          <aside className="detail-aside" style={{ background: "#fbfaf6", border: "1px solid rgba(23,25,26,.16)", padding: 22, position: "sticky", top: 90 }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>一人 · 含导览</div>
            <div className="serif" style={{ fontSize: 34, marginTop: 2 }}>¥{r.price}</div>
            <p style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.8 }}>{r.priceNote}</p>
            <div style={{ fontSize: 11, lineHeight: 1.9, marginTop: 12 }}>
              <div style={{ color: "var(--muted)" }}>含</div>
              {r.includes.map((x) => <div key={x}>· {x}</div>)}
              <div style={{ color: "var(--muted)", marginTop: 8 }}>不含</div>
              {r.excludes.map((x) => <div key={x}>· {x}</div>)}
            </div>
            <Link href={"/seat/new?place=" + encodeURIComponent(r.mealPlace || r.stops[0].place) + "&dish=" + encodeURIComponent(r.name)} className="btn btn-primary" style={{ width: "100%", marginTop: 16 }}>
              预约这条线
            </Link>
            <p style={{ fontSize: 9, color: "var(--muted)", lineHeight: 1.7, marginTop: 8 }}>
              先留一席，主理人 24 小时内确认；不收款、可取消。
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
