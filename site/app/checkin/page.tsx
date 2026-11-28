import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { daily } from "@/lib/food";
import { checkinCount, getRewardForUser, listCheckins } from "@/lib/db";
import { CheckinForm } from "@/components/checkin-form";
import { ClaimReward } from "@/components/claim-reward";

export default async function CheckinPage({ searchParams }: { searchParams: Promise<{ dish?: string; place?: string }> }) {
  const sp = await searchParams;
  const user = await currentUser();
  if (!user) {
    return (
      <div className="container" style={{ paddingTop: 60, paddingBottom: 90, maxWidth: 620 }}>
        <div className="eyebrow">今日盖章</div>
        <h1 className="h-display" style={{ fontSize: 38, margin: "12px 0 10px" }}>先登录，再盖这一章。</h1>
        <p className="muted" style={{ fontSize: 14, lineHeight: 1.9 }}>登录只用于记录你的节气印章，不公开、不排名。</p>
        <Link href="/login?next=/checkin" className="btn btn-primary" style={{ marginTop: 20 }}>登录</Link>
      </div>
    );
  }

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(new Date());
  const day = daily(new Date(today + "T12:00:00+08:00"));
  const since = new Date(Date.now() - 6 * 86400_000).toISOString().slice(0, 10);
  const count = checkinCount(user.id, since);
  const recent = listCheckins(user.id, 7);
  const reward = getRewardForUser(user.id);

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 860 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
        <div>
          <div className="eyebrow">{day.term.name} · 第 {count} / 7 天</div>
          <h1 className="h-display" style={{ fontSize: 38, margin: "10px 0 6px" }}>今天，盖一个章。</h1>
          <p className="muted" style={{ fontSize: 13, lineHeight: 1.8 }}>
            {day.term.line} 打卡只记录，不承诺健康效果；奖励来自节点赞助。
          </p>
        </div>
        <Link href="/seat/new" className="btn btn-sm">留一席</Link>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 22 }}>
        {[1, 2, 3, 4, 5, 6, 7].map((d) => (
          <div key={d} style={{ flex: 1, aspectRatio: "1", borderRadius: "50%", border: "1px solid " + (d <= count ? "rgba(163,74,42,.6)" : "rgba(43,33,24,.16)"), display: "grid", placeItems: "center", fontFamily: "var(--serif)", fontSize: 14, color: d <= count ? "var(--seal)" : "rgba(43,33,24,.3)", background: d <= count ? "rgba(163,74,42,.05)" : "transparent" }}>{d}</div>
        ))}
      </div>

      <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18, flexWrap: "wrap", border: "1px dashed rgba(23,25,26,.22)", padding: "14px 18px", background: "rgba(255,253,246,.5)" }}>
        <div>
          <div className="eyebrow">七日奖励 · 节点赞助</div>
          <p style={{ fontSize: 11, color: "var(--muted)", margin: "4px 0 0", lineHeight: 1.8 }}>
            连续 7 天盖章，换一份当季菜/菜盒；一码一次，不兑现。
          </p>
        </div>
        {count >= 7 ? <ClaimReward initialCode={reward?.code} /> : <div style={{ fontSize: 12, color: "var(--muted)" }}>还差 {7 - count} 天</div>}
      </div>

      <div style={{ marginTop: 26 }}>
        <CheckinForm dishes={day.dishes.map((d) => d.name)} date={today} initialDish={sp.dish} initialPlace={sp.place} />
      </div>

      <div style={{ marginTop: 34 }}>
        <div className="eyebrow">最近的章</div>
        <div className="card" style={{ marginTop: 10, padding: "4px 20px" }}>
          {recent.length === 0 && <p style={{ fontSize: 13, color: "var(--muted)", padding: "18px 0" }}>还没有记录。今天这一餐，就是第一枚。</p>}
          {recent.map((c) => (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderTop: "1px solid var(--line)" }}>
              {c.photo ? <img src={c.photo} alt="" style={{ width: 44, height: 44, objectFit: "cover", borderRadius: 8 }} /> : <div style={{ width: 44, height: 44, borderRadius: 8, background: "rgba(43,33,24,.06)", display: "grid", placeItems: "center", fontFamily: "var(--serif)", color: "var(--muted)" }}>章</div>}
              <div style={{ flex: 1 }}>
                <div className="serif" style={{ fontSize: 15 }}>{c.dish}</div>
                <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}>{c.date} · {c.place || "未写地点"} · {c.note || ""}</div>
              </div>
              <span style={{ fontSize: 10, color: "var(--seal)" }}>已盖</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
