import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ paddingTop: 90, paddingBottom: 120, maxWidth: 620 }}>
      <div className="eyebrow">404</div>
      <h1 className="h-display" style={{ fontSize: 44, margin: "12px 0 10px" }}>这一份，找不到。</h1>
      <p className="muted" style={{ fontSize: 14, lineHeight: 1.9 }}>
        可能已下架、卖完，或链接不完整。回首页看看这一季还有什么。
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
        <Link href="/" className="btn btn-primary">回首页</Link>
        <Link href="/ledger" className="btn">看账本</Link>
      </div>
    </div>
  );
}
