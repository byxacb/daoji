import Link from "next/link";
import { currentUser, safeNext } from "@/lib/auth";
import { semiConfigured } from "@/lib/semi";

const errors: Record<string, string> = {
  semi_config: "Semi 登录暂不可用，请用演示登录。",
  denied: "你在 Semi 拒绝了授权，没有建立登录。",
  state: "回调缺少 state 或 code，已中止。",
  state_expired: "登录请求已过期（10 分钟），请重新发起。",
  semi_failed: "Semi 换码或读取用户信息失败，请重试。",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  const user = await currentUser();
  const configured = semiConfigured();

  return (
    <div className="container" style={{ paddingTop: 60, paddingBottom: 90, maxWidth: 720 }}>
      <div className="eyebrow">登录</div>
      <h1 className="h-display" style={{ fontSize: 40, margin: "12px 0 10px" }}>登录</h1>
      <p className="muted" style={{ fontSize: 14, lineHeight: 1.9, maxWidth: 560 }}>
        用乡建身份登录，用于识别领取人与订单。
      </p>

      {sp.error && (
        <div style={{ marginTop: 18, border: "1px solid rgba(178,58,46,.3)", background: "rgba(178,58,46,.05)", borderRadius: 12, padding: "12px 16px", fontSize: 13, color: "var(--seal)" }}>
          {errors[sp.error] || "登录失败，请重试。"}
        </div>
      )}

      {user ? (
        <div className="card" style={{ padding: 24, marginTop: 24 }}>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>已登录</div>
          <div className="serif" style={{ fontSize: 22, marginTop: 4 }}>@{user.handle || user.name || "成员"}</div>
          <div className="mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 6 }}>{user.issuer} · {user.sub}</div>
          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            <Link href={next} className="btn btn-primary">继续</Link>
            <Link href="/console" className="btn">发布者台</Link>
            <form action="/auth/logout" method="post"><button className="btn btn-ghost">退出</button></form>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2" style={{ marginTop: 26 }}>
          <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span className="tag tag-green">正式</span>
              <h2 className="serif" style={{ fontSize: 20, margin: "12px 0 8px" }}>Semi 数字身份</h2>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.9 }}>
                用 Semi 账号登录。
              </p>
            </div>
            {configured ? (
              <a className="btn btn-primary" style={{ marginTop: 18 }} href={`/auth/semi/start?next=${encodeURIComponent(next)}`}>用 Semi 登录</a>
            ) : (
              <>
                <button className="btn" style={{ marginTop: 18 }} disabled>待配置 client_id</button>
                <p style={{ fontSize: 10, color: "var(--muted)", margin: "8px 0 0", lineHeight: 1.7 }}>
                  需要 SEMI_CLIENT_ID / SECRET / REDIRECT_URI。配置后按钮自动启用。
                </p>
              </>
            )}
          </div>

          <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span className="tag tag-seal">演示</span>
              <h2 className="serif" style={{ fontSize: 20, margin: "12px 0 8px" }}>演示登录</h2>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.9 }}>
                不跳转，直接进入演示账号。
              </p>
            </div>
            <form action="/auth/demo" method="post" style={{ marginTop: 18 }}>
              <input type="hidden" name="next" value={next} />
              <button className="btn" style={{ width: "100%" }}>以演示用户继续</button>
            </form>
            <a href={"/auth/demo?as=helper&next=" + encodeURIComponent(next)} className="btn btn-sm btn-ghost" style={{ marginTop: 8 }}>
              以协助者身份进入
            </a>
          </div>
        </div>
      )}

      <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 22, lineHeight: 1.8 }}>
        演示登录不写入乡建网络。
      </p>
    </div>
  );
}
