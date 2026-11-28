import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { currentUser, requestBase } from "@/lib/auth";
import { getSeat, getUser, openHalf, seatMatched } from "@/lib/db";
import { SeatClaim } from "@/components/seat-claim";

export default async function SeatPage({ params, searchParams }: { params: Promise<{ code: string }>; searchParams: Promise<{ half?: string }> }) {
  const { code } = await params;
  const sp = await searchParams;
  const half = sp.half === "a" || sp.half === "b" ? sp.half : null;
  let seat = getSeat(decodeURIComponent(code));
  if (!seat) notFound();
  if (half) seat = openHalf(seat.code, half);
  const matched = seatMatched(seat);
  const giver = getUser(seat.giver_id);
  const claimer = seat.claimer_id ? getUser(seat.claimer_id) : null;
  const user = await currentUser();
  const base = await requestBase();
  const qr = await QRCode.toString(base + "/seat/" + seat.code, { type: "svg", margin: 0, width: 132, color: { dark: "#17191a", light: "#fbfaf6" } });

  return (
    <div style={{ background: "#f5f4ee", color: "#17191a", minHeight: "100vh" }}>
      <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 760 }}>
        <div className="eyebrow" style={{ color: "var(--seal)" }}>一席 · 不是优惠券</div>
        <h1 className="h-display" style={{ fontSize: 38, margin: "10px 0 8px" }}>
          {claimer ? "这一席，有人坐下了。" : half && !matched ? "这一半，在等另一半。" : matched ? "两半对上了。" : "有人给你留了一席。"}
        </h1>
        <p className="muted" style={{ fontSize: 14, lineHeight: 1.9 }}>
          {half && !matched
            ? "这一半在你手里。另一个人拿着另一半；两半的毛边对上，这一席才生效。"
            : matched && !claimer
            ? "两半对上了。收下这一席，替留席的人坐一会儿；来的时候带一件不花钱的回礼。"
            : (giver ? "@" + (giver.handle || giver.name) + " 留的" : "一张卡") + "：一道菜、一个时间、一个地方。收下后，你们见面；吃完，记进共食账。"}
        </p>

        <div style={{ marginTop: 24, background: "#1e3a50", color: "#f5f4ee", padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
            <div>
              <div className="serif" style={{ fontSize: 26, letterSpacing: ".12em" }}>一席</div>
              <div className="mono" style={{ fontSize: 9, letterSpacing: ".16em", color: "rgba(245,244,238,.6)", marginTop: 4 }}>YI XI · {seat.code} · {seat.mode === "liuxi" ? "留席" : "合符"}</div>
            </div>
            <div className="mono" style={{ fontSize: 10, color: "rgba(245,244,238,.6)", textAlign: "right" }}>
              {seat.at || "时间待约"}<br />{seat.place}
            </div>
          </div>

          <div style={{ background: "#fbfaf6", color: "#17191a", padding: "22px 24px", marginTop: 20, transform: "rotate(-0.8deg)" }}>
            <div className="serif" style={{ fontSize: 24, lineHeight: 1.4 }}>{seat.place} · {seat.dish}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>{seat.note || "今天多做了一份，留给你。"}</div>
            <div className="mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 14, borderTop: "1px dashed rgba(23,25,26,.25)", paddingTop: 10 }}>
              留给：{claimer ? "@" + (claimer.handle || claimer.name) : "________"}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 18, gap: 16, flexWrap: "wrap" }}>
            <div style={{ fontSize: 10, color: "rgba(245,244,238,.6)", lineHeight: 1.8, maxWidth: 360 }}>
              一席不可兑现、不可转让炒作；寺院斋饭只做到店打卡，不代售、不配送。<br />
              领取后可以「再留一席」给下一个人。
            </div>
            <div dangerouslySetInnerHTML={{ __html: qr }} style={{ width: 132, height: 132, background: "#fbfaf6", padding: 6 }} />
          </div>
        </div>

        {matched && seat.table_code && (
          <div style={{ marginTop: 20, border: "1px dashed rgba(23,25,26,.35)", padding: "16px 18px", background: "rgba(255,253,246,.6)" }}>
            <div className="eyebrow">同桌码 · 给店员扫</div>
            <div className="mono" style={{ fontSize: 26, letterSpacing: ".12em", marginTop: 4 }}>{seat.table_code}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4, lineHeight: 1.8 }}>
              两半都打开了才会出现。到店把此码给店员；一桌一次，核销作废。
              {seat.redeemed_at ? "（已核销）" : ""}
              {" "}<Link href={"/redeem/" + seat.table_code} style={{ textDecoration: "underline" }}>店员核销页</Link>
            </div>
          </div>
        )}

        {seat.return_gift && (
          <p style={{ fontSize: 12, color: "var(--seal)", marginTop: 12, lineHeight: 1.9 }}>
            回礼：{seat.return_gift}
          </p>
        )}

        <div style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          {half && <span className={matched ? "tag tag-green" : "tag"}>{matched ? "已合" : "半符 · 等另一半"}</span>}
          {!user && <a className="btn btn-primary" href={"/login?next=" + encodeURIComponent("/seat/" + seat.code)}>登录后领取</a>}
          {user && !seat.claimer_id && (!half || matched) && <div style={{ width: "100%", maxWidth: 320 }}><SeatClaim code={seat.code} /></div>}
          {user && !seat.claimer_id && half && !matched && (
            <p style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>把另一半带给一个人；两半都打开后，这里会出现「收下」。</p>
          )}
          {seat.claimer_id && (
            <>
              <span className="tag tag-green">已领取 · @{claimer?.handle || claimer?.name || "成员"}</span>
              <Link href="/seat/new" className="btn">再留一席</Link>
            </>
          )}
          <Link href={"/seat/" + seat.code + "/print"} className="btn btn-ghost">打印两半</Link>
        </div>

        {seat.claimer_id && (
          <p style={{ fontSize: 12, color: "var(--seal)", marginTop: 14, lineHeight: 1.9 }}>
            凭证：你坐了这一席，替 {giver ? "@" + (giver.handle || giver.name) : "留席的人"}。带回礼：一句话、一把菜，或一个故事。
          </p>
        )}

        <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 18, lineHeight: 1.8 }}>
          演示：这一席由 {giver ? "@" + (giver.handle || giver.name) : "一位成员"} 留下；真实场景里，它可以是一碗面、一份菜，或一次一起买菜。
        </p>
      </div>
    </div>
  );
}
