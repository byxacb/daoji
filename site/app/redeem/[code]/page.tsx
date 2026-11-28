import Link from "next/link";
import { notFound } from "next/navigation";
import { getSeatByTableCode, getUser } from "@/lib/db";
import { RedeemButton } from "@/components/redeem-button";

export default async function RedeemPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const seat = getSeatByTableCode(decodeURIComponent(code));
  if (!seat) notFound();
  const giver = getUser(seat.giver_id);
  const claimer = seat.claimer_id ? getUser(seat.claimer_id) : null;
  const done = Boolean(seat.redeemed_at);

  return (
    <div style={{ background: "#f5f4ee", minHeight: "100vh" }}>
      <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 720 }}>
        <div className="eyebrow" style={{ color: "var(--seal)" }}>店员核销 · 一桌一次</div>
        <h1 className="h-display" style={{ fontSize: 36, margin: "10px 0 8px" }}>
          {done ? "这一桌，已经吃过了。" : "两个人到了吗？"}
        </h1>
        <p className="muted" style={{ fontSize: 13, lineHeight: 1.9 }}>
          核销只确认「两半对上、两个人都到场」，不检查回礼、不评价人。核销后这一桌作废，不能再用。
        </p>

        <div className="card" style={{ marginTop: 22, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)" }}>
            <span className="mono">{seat.table_code}</span>
            <span>{done ? "已核销" : "待核销"}</span>
          </div>
          <h2 className="serif" style={{ fontSize: 26, margin: "10px 0 4px" }}>{seat.place} · {seat.dish}</h2>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>{seat.at || "时间待约"} · 留席人 @{giver?.handle || giver?.name || "成员"} · 受席人 @{claimer?.handle || claimer?.name || "待领"}</div>
          <div style={{ marginTop: 18 }}>
            {done ? (
              <div style={{ fontSize: 12, color: "var(--green)" }}>已于 {String(seat.redeemed_at).slice(0, 16).replace("T", " ")} 核销。</div>
            ) : (
              <RedeemButton code={seat.table_code} />
            )}
          </div>
        </div>

        <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href={"/seat/" + seat.code} className="btn btn-sm">回席卡</Link>
          <Link href="/" className="btn btn-sm btn-ghost">回食光</Link>
        </div>
      </div>
    </div>
  );
}
