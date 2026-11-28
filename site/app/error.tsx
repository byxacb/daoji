"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container" style={{ paddingTop: 90, paddingBottom: 120, maxWidth: 620 }}>
      <div className="eyebrow">出错了</div>
      <h1 className="h-display" style={{ fontSize: 40, margin: "12px 0 10px" }}>这一页没接住。</h1>
      <p className="muted" style={{ fontSize: 14, lineHeight: 1.9 }}>
        可以重试一次；如果还不行，回首页或直接打开凭证页。
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
        <button className="btn btn-primary" onClick={() => reset()}>重试</button>
        <a href="/" className="btn">回首页</a>
      </div>
    </div>
  );
}
