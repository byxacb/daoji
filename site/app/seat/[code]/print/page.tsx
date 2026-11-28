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
  const qrA = await QRCode.toString(base + "/seat/" + seat.code + "?half=a", { type: "svg", margin: 0, width: 150, color: { dark: "#2b2118", light: "#fffdf6" } });
  const qrB = await QRCode.toString(base + "/seat/" + seat.code + "?half=b", { type: "svg", margin: 0, width: 150, color: { dark: "#2b2118", light: "#fffdf6" } });

  return (
    <div style={{ background: "#f6f1e4", minHeight: "100vh" }}>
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", border: "1px solid rgba(43,33,24,.2)", background: "#fffdf6" }}>
          {[
            { half: "a", label: "甲", qr: qrA },
            { half: "b", label: "乙", qr: qrB },
          ].map((h, i) => (
            <div key={h.half} style={{ padding: "30px 26px", borderLeft: i === 0 ? "none" : "1px dashed rgba(43,33,24,.45)", position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <div className="serif" style={{ fontSize: 22, letterSpacing: ".18em" }}>合符 · {h.label}</div>
                  <div className="mono" style={{ fontSize: 8, letterSpacing: ".14em", color: "var(--muted)", marginTop: 4 }}>HE FU · {seat.code}</div>
                </div>
                <div style={{ width: 42, height: 42, border: "1px solid rgba(163,74,42,.6)", borderRadius: "50%", display: "grid", placeItems: "center", color: "var(--seal)", fontFamily: "var(--serif)", fontSize: 10, transform: "rotate(-8deg)" }}>
                  骑缝
                </div>
              </div>

              <div className="serif" style={{ fontSize: 24, lineHeight: 1.4, marginTop: 22 }}>{seat.place}</div>
              <div style={{ fontSize: 13, marginTop: 2 }}>{seat.dish}</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 6 }}>{seat.at || "时间待约"}</div>

              <div style={{ marginTop: 18, fontSize: 11, lineHeight: 1.9, color: "var(--muted)" }}>
                {seat.note || "今天多做了一份，留给你。"}
                <br />留给：________________
              </div>

              <div style={{ marginTop: 18, display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
                <div dangerouslySetInnerHTML={{ __html: h.qr }} style={{ width: 130, height: 130 }} />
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
