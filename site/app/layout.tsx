import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "食光 · 苍洱素行",
  description: "24 节气食养助手、三条大理素食路线、一席与互助。乡建 DAO · 大理。",
};

async function Nav() {
  const user = await currentUser();
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="食光首页">
          <span className="brand-mark">食</span>
          <span className="brand-name">食光</span>
          <span className="tag" style={{ marginLeft: 8 }}>苍洱素行</span>
        </Link>
        <nav className="nav-links" aria-label="主导航">
          <Link href="/market#promises">承诺市集</Link>
          <Link href="/today">今日食养</Link>
          <Link href="/route">素食文旅</Link>
          <Link href="/help">互助</Link>
          <Link href="/ledger">承诺账本</Link>
          <Link href="/how">为什么是承诺</Link>
          <Link href="/console">发布者台</Link>
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {user ? (
            <>
              <Link href="/console" className="btn btn-sm btn-ghost">@{user.handle || user.name || "成员"}</Link>
              <form action="/auth/logout" method="post"><button className="btn btn-sm btn-ghost">退出</button></form>
            </>
          ) : (
            <Link href="/login" className="btn btn-sm btn-ghost">登录</Link>
          )}
          <Link href="/seat/new" className="btn btn-sm btn-primary">留一席</Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--line)", padding: "48px 0 64px", marginTop: 0 }}>
      <div className="container grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="brand" style={{ marginBottom: 14 }}>
            <span className="brand-mark">食</span>
            <span className="brand-name">食光</span>
          </div>
          <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, maxWidth: 360 }}>
            一间只有六个展柜的私人博物馆：每天只开一个，展完就吃掉。
            24 节气食养、三条大理素食路线、一席与互助；不碰资金池。
          </p>
        </div>
        <div style={{ fontSize: 13, lineHeight: 2.1 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>产品</div>
          <div><Link href="/today">今日食养</Link></div>
          <div><Link href="/route">素食文旅</Link></div>
          <div><Link href="/map">苍洱地图</Link></div>
          <div><Link href="/seat/new">留一席</Link></div>
          <div><Link href="/help">互助</Link></div>
          <div><Link href="/market#promises">承诺市集</Link></div>
        </div>
        <div style={{ fontSize: 13, lineHeight: 2.1 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>关于</div>
          <div><Link href="/how">机制说明</Link></div>
          <div><a href="https://xjdao.xyz" target="_blank" rel="noreferrer">乡建 DAO</a></div>
          <div><a href="https://github.com/xjdao2025/integration" target="_blank" rel="noreferrer">集成仓库</a></div>
        </div>
      </div>
      <div className="container" style={{ marginTop: 36, paddingTop: 18, borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", fontSize: 11, color: "var(--muted)" }}>
        <span>食材/地点/价格采集 2026-11-28，以现场为准；演示期使用测试身份与测试稻米。</span>
        <span>不兑法币 · 不抽成 · 不碰用户资金</span>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}