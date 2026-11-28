import Link from "next/link";
import { notFound } from "next/navigation";
import guides from "@/data/guides.json";
import { ReadAloud } from "@/components/read-aloud";

export default async function GuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = guides.find((x) => x.id === id);
  if (!g) notFound();
  const full = g.script.map((s) => s.text).join(" ");

  return (
    <div style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <div className="container" style={{ paddingTop: 36, paddingBottom: 70, maxWidth: 900 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <Link href="/map" style={{ fontSize: 11, color: "var(--muted)" }}>← 苍洱席图</Link>
          <ReadAloud text={full} />
        </div>

        <div className="eyebrow" style={{ color: "var(--seal)", marginTop: 22 }}>点位导览 · {g.seconds} 秒 · {g.place}</div>
        <h1 className="h-display" style={{ fontSize: "clamp(34px,4.8vw,54px)", margin: "10px 0 8px" }}>{g.title}</h1>
        <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.9 }}>
          边走边听，或到店再听。稿子有出处、有礼仪；不是广告词。
        </p>

        <div style={{ marginTop: 26, borderTop: "1px solid rgba(23,25,26,.18)" }}>
          {g.script.map((s) => (
            <div key={s.t} style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 18, padding: "16px 0", borderBottom: "1px solid rgba(23,25,26,.1)" }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--seal)", paddingTop: 5 }}>{s.t}</div>
              <p className="serif" style={{ fontSize: 18, lineHeight: 1.9, margin: 0 }}>{s.text}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 26 }}>
          <div style={{ borderTop: "1px solid rgba(23,25,26,.18)", paddingTop: 10 }}>
            <div className="eyebrow">文化</div>
            <p style={{ fontSize: 11, lineHeight: 1.9, color: "rgba(23,25,26,.72)" }}>{g.culture}</p>
          </div>
          <div style={{ borderTop: "1px solid rgba(23,25,26,.18)", paddingTop: 10 }}>
            <div className="eyebrow">吃</div>
            <p style={{ fontSize: 11, lineHeight: 1.9, color: "rgba(23,25,26,.72)" }}>{g.nutrition}</p>
          </div>
          <div style={{ borderTop: "1px solid rgba(23,25,26,.18)", paddingTop: 10 }}>
            <div className="eyebrow">礼仪</div>
            <ul style={{ paddingLeft: 16, margin: "6px 0 0", fontSize: 11, lineHeight: 1.9, color: "rgba(23,25,26,.72)" }}>
              {g.etiquette.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>

        <div style={{ marginTop: 22, fontSize: 10, color: "var(--muted)", lineHeight: 1.8 }}>
          出处：{g.refs.join(" / ")}。价格、营业时间、斋饭菜单以现场为准；未签约，不代售、不配送。
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
          <Link href={"/route/" + g.route} className="btn btn-sm btn-primary">在路线里</Link>
          <Link href="/map" className="btn btn-sm">回地图</Link>
          <Link href="/today" className="btn btn-sm btn-ghost">今日食养</Link>
        </div>
      </div>
    </div>
  );
}
