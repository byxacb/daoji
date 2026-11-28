import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { requestBase } from "@/lib/auth";
import { getSeat, getUser } from "@/lib/db";
import { PrintButton } from "@/components/print-button";

export default async function PrintSeat({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const seat = getSeat(decodeURIComponent(code));
  if (!seat) notFound();
  const giver = getUser(seat.giver_id);
  const base = await requestBase();
  const qrA = await QRCode.toString(base + "/seat/" + seat.code + "?half=a", { type: "svg", margin: 0, width: 150, color: { dark: "#17191a", light: "#efeade" } });
  const qrB = await QRCode.toString(base + "/seat/" + seat.code + "?half=b", { type: "svg", margin: 0, width: 150, color: { dark: "#17191a", light: "#efeade" } });

  return (
    <div style={{ background: "#f5f4ee", minHeight: "100vh" }}>
      <div className="container" style={{ padding: "28px 24px 60px", maxWidth: 920 }}>
        <div className="no-print" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
          <div>
            <div className="eyebrow">打印 · 沿虚线撕开</div>
            <h1 className="h-display" style={{ fontSize: 28, margin: "6px 0 0" }}>一张要两个人才能打开的票。</h1>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Link href={"/seat/" + seat.code} className="btn btn-sm">回席卡</Link>
            <PrintButton />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", border: "1px solid rgba(23,25,26,.2)", background: "#efeade" }}>
          {[
            { half: "a", label: "甲", side: "方", qr: qrA },
            { half: "b", label: "乙", side: "由", qr: qrB },
          ].map((h, i) => (
            <div key={h.half} style={{ padding: "28px 26px", borderLeft: i === 0 ? "none" : "1px dashed rgba(23,25,26,.45)", position: "relative", minHeight: 430, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <div className="serif" style={{ fontSize: 22, letterSpacing: ".18em" }}>合符 · {h.label}</div>
                  <div className="mono" style={{ fontSize: 8, letterSpacing: ".14em", color: "var(--muted)", marginTop: 4 }}>HE FU · {seat.code} · {h.side}</div>
                </div>
                <div style={{ width: 40, height: 40, border: "1px solid rgba(166,58,43,.6)", borderRadius: "50%", display: "grid", placeItems: "center", color: "var(--seal)", fontFamily: "var(--serif)", fontSize: 9, transform: "rotate(-8deg)" }}>
                  骑缝
                </div>
              </div>

              {h.half === "a" ? (
                <>
                  <div className="serif" style={{ fontSize: 25, lineHeight: 1.35, marginTop: 20 }}>{seat.place}</div>
                  <div style={{ fontSize: 13, marginTop: 2 }}>{seat.dish}</div>
                  <div className="mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 6 }}>{seat.at || "时间待约"}</div>
                  <div style={{ marginTop: "auto", textAlign: "right", fontSize: 15, lineHeight: 1.8 }}>
                    小雪 二候 · 苍山下{" "}
                    <span style={{ letterSpacing: ".28em" }}>——</span>
                  </div>
                  <div style={{ marginTop: 10, fontSize: 11, color: "var(--muted)" }}>留给：________________</div>
                </>
              ) : (
                <>
                  <div style={{ marginTop: 20, fontSize: 15, lineHeight: 1.9 }}>
                    <span style={{ letterSpacing: ".28em" }}>——</span>{" "}
                    因为霜打过的尖，才甜。
                  </div>
                  <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 4 }}>《随息居饮食谱》</div>
                  <div style={{ marginTop: "auto", fontSize: 11, lineHeight: 1.9, color: "var(--muted)" }}>
                    来的人：________________<br />
                    回礼：一句话 / 一把菜 / 一个故事
                  </div>
                </>
              )}

              <div style={{ marginTop: 18, display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
                <div dangerouslySetInnerHTML={{ __html: h.qr }} style={{ width: 124, height: 124 }} />
                <div style={{ fontSize: 9, color: "var(--muted)", lineHeight: 1.8, textAlign: "right" }}>
                  两半对上才生效<br />一符一合 · 核销作废<br />不可转售 · 不可兑现
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="no-print" style={{ fontSize: 11, color: "var(--muted)", marginTop: 14, lineHeight: 1.8 }}>
          打印后沿中间虚线撕开：一半给留席的人，一半挂在符架上等人。两半都扫过，页面会显示「合上了」。
          屏幕阅读器/无打印条件时，也可以直接分享 /seat/{seat.code}?half=a 与 ?half=b 两个链接。
        </p>
      </div>
    </div>
  );
}
