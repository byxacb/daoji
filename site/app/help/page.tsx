import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { getUser, listNeeds } from "@/lib/db";
import { NeedForm } from "@/components/need-form";
import { NeedActions } from "@/components/need-actions";

export default async function HelpPage() {
  const user = await currentUser();
  const needs = listNeeds();
  const label = (id: string | null) => {
    if (!id) return "";
    const u = getUser(id);
    return u ? "@" + (u.handle || u.name || "成员") : "成员";
  };

  return (
    <div style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <section className="container" style={{ paddingTop: 44, paddingBottom: 26, maxWidth: 900 }}>
        <div className="eyebrow" style={{ color: "var(--seal)" }}>互助 · 桌边的事</div>
        <h1 className="h-display" style={{ fontSize: "clamp(36px,5vw,56px)", margin: "10px 0 8px" }}>帮忙可以被感谢，<br />但不能被定价。</h1>
        <p style={{ fontSize: 14, lineHeight: 1.95, color: "rgba(23,25,26,.66)", maxWidth: 620 }}>
          发一个具体需求，等一个人接；完成由双方确认。人情 0 米；只有节点任务才走稻米，金额由节点定，不按小时计价。
        </p>
        <div style={{ display: "flex", gap: 14, marginTop: 12, fontSize: 11, color: "var(--muted)" }}>
          <Link href="/today">今日食养</Link>
          <Link href="/map">苍洱地图</Link>
          <Link href="/route">素食文旅</Link>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 50, maxWidth: 900 }}>
        {user ? (
          <NeedForm />
        ) : (
          <div className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ fontSize: 13 }}>登录后可以发需求、接单；不登录也能看。</div>
            <Link href="/login?next=/help" className="btn btn-primary">登录</Link>
          </div>
        )}

        <div style={{ marginTop: 26 }}>
          <div className="eyebrow">桌上的事</div>
          {needs.length === 0 && (
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 10 }}>还没有需求。第一件，可以很小：带一把菜、借一把梯子、教一个做法。</p>
          )}
          <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
            {needs.map((n) => (
              <article key={n.id} className="card" style={{ padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline", flexWrap: "wrap" }}>
                  <div>
                    <span className="tag" style={{ marginRight: 8 }}>{n.status === "open" ? "等人接" : n.status === "accepted" ? "已接单" : "已完成"}</span>
                    <span className="serif" style={{ fontSize: 20 }}>{n.title}</span>
                  </div>
                  <span className="mono" style={{ fontSize: 9, color: "var(--muted)" }}>{String(n.created_at).slice(0, 10)}</span>
                </div>
                {n.detail && <p style={{ fontSize: 12, lineHeight: 1.9, color: "rgba(23,25,26,.72)", margin: "8px 0 0" }}>{n.detail}</p>}
                <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 8, lineHeight: 1.8 }}>
                  {[n.place, n.window].filter(Boolean).join(" · ") || "地点/时间待约"}<br />
                  发起 {label(n.user_id)}{n.helper_id ? " · 接单 " + label(n.helper_id) : ""}
                </div>
                <div style={{ marginTop: 12 }}>
                  <NeedActions id={n.id} status={n.status} isOwner={user?.id === n.user_id} isHelper={user?.id === n.helper_id} />
                </div>
              </article>
            ))}
          </div>
        </div>

        <p style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.9, marginTop: 20 }}>
          规则：不竞拍、不按小时计价、不折现；同一对每周最多 2 次；没来的人 7 天冷却，不做评分。礼簿只记已完成，不记金额。
        </p>
      </section>
    </div>
  );
}
