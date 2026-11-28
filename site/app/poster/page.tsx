import QRCode from "qrcode";
import { getPromiseById } from "@/lib/db";
import { requestBase } from "@/lib/auth";

export default async function Poster() {
  const base = await requestBase();
  const p = getPromiseById("tomato-apeng")!;
  const qr = await QRCode.toString(base + "/p/" + p.id, { type: "svg", margin: 0, width: 220, color: { dark: "#1b2a23", light: "#fffdf6" } });

  return (
    <div className="container" style={{ paddingTop: 30, paddingBottom: 60 }}>
      <div style={{ maxWidth: 720, margin: "0 auto", background: "#fffdf6", border: "1px solid rgba(178,58,46,.25)", borderRadius: 6, padding: "48px 48px 40px", boxShadow: "0 30px 60px -40px rgba(27,42,35,.4)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid rgba(178,58,46,.2)", paddingBottom: 14 }}>
          <div className="serif" style={{ fontSize: 22, letterSpacing: ".2em" }}>稻季</div>
          <div className="mono" style={{ fontSize: 10, color: "var(--muted)", letterSpacing: ".14em" }}>DAO JI · 乡建 DAO</div>
        </div>
        <div style={{ marginTop: 34, fontSize: 13, color: "var(--seal)", letterSpacing: ".1em" }}>本周 · 大理银桥 · 当周现货</div>
        <h1 className="h-display" style={{ fontSize: 44, lineHeight: 1.25, margin: "12px 0 10px" }}>{p.title}</h1>
        <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--muted)", maxWidth: 520 }}>{p.story}</p>

        <div style={{ display: "flex", gap: 36, alignItems: "center", marginTop: 34, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span className="serif" style={{ fontSize: 54 }}>{p.price}</span>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>稻米 / {p.unit}</span>
            </div>
            <div style={{ marginTop: 14, fontSize: 13, lineHeight: 2 }}>
              <div>交付：{p.deliver_at}</div>
              <div>{p.deliver_note}</div>
              <div style={{ color: "var(--muted)" }}>剩 {p.capacity - p.claimed} 份 · 卖完下架</div>
            </div>
            <div style={{ marginTop: 18, fontSize: 12, color: "var(--muted)", borderTop: "1px dashed rgba(178,58,46,.25)", paddingTop: 12, lineHeight: 1.8 }}>
              {p.risk}
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div dangerouslySetInnerHTML={{ __html: qr }} style={{ width: 220, height: 220 }} />
            <div style={{ fontSize: 12, marginTop: 10, letterSpacing: ".06em" }}>扫码 · 用稻米认领</div>
          </div>
        </div>

        <div style={{ marginTop: 34, paddingTop: 14, borderTop: "1px solid rgba(178,58,46,.2)", display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--muted)" }}>
          <span>稻米只换实物与服务，不兑法币 · 平台不抽成</span>
          <span className="mono">{base.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
      <p style={{ textAlign: "center", fontSize: 11, color: "var(--muted)", marginTop: 16 }}>Ctrl/Cmd + P 可直接打印成 A4 海报。</p>
    </div>
  );
}
