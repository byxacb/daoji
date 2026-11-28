import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "稻季 · 用稻米，认领一季",
  description: "把每一份收成、每一间房、每一堂课，变成一张有限、可验证的承诺。乡建 DAO 社区经济实验。",
};

async function Nav() {
  const user = await currentUser();
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="稻季首页">
          <span className="brand-mark">稻</span>
          <span className="brand-name">稻季</span>
          <span className="tag" style={{ marginLeft: 8 }}>乡建 DAO</span>
        </Link>
        <nav className="nav-links" aria-label="主导航">
          <Link href="/#promises">在售承诺</Link>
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
          <Link href="/console/new" className="btn btn-sm btn-primary">发布一份承诺</Link>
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
            <span className="brand-mark">稻</span>
            <span className="brand-name">稻季</span>
          </div>
          <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, maxWidth: 360 }}>
            一个关于「承诺」的开源实验：让社区里的稻米，重新对应到具体的收成、房间与课程。
            不涉及法币兑换，不做平台资金池。
          </p>
        </div>
        <div style={{ fontSize: 13, lineHeight: 2.1 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>产品</div>
          <div><Link href="/#promises">在售承诺</Link></div>
          <div><Link href="/ledger">承诺账本</Link></div>
          <div><Link href="/console">发布者台</Link></div>
        </div>
        <div style={{ fontSize: 13, lineHeight: 2.1 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>关于</div>
          <div><Link href="/how">机制说明</Link></div>
          <div><a href="https://xjdao.xyz" target="_blank" rel="noreferrer">乡建 DAO</a></div>
          <div><a href="https://github.com/xjdao2025/integration" target="_blank" rel="noreferrer">集成仓库</a></div>
        </div>
      </div>
      <div className="container" style={{ marginTop: 36, paddingTop: 18, borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", fontSize: 11, color: "var(--muted)" }}>
        <span>数据来自乡建 DAO 公开接口，截至 2026-11-28 14:00；演示期使用测试稻米。</span>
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