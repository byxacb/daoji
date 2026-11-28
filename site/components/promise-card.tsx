import Link from "next/link";
import { PromiseItem, modeLabel } from "@/lib/data";

export function PromiseCard({ item }: { item: PromiseItem }) {
  const remaining = item.capacity - item.claimed;
  const pct = Math.round((item.claimed / item.capacity) * 100);
  return (
    <Link href={`/p/${item.id}`} className="card promise-card" style={{ display: "block" }}>
      <div className="promise-media">
        <img src={item.image} alt={item.title} />
        <span className="tag tag-green" style={{ position: "absolute", top: 14, left: 14, background: "rgba(251,249,243,.92)" }}>
          {modeLabel[item.mode]}
        </span>
      </div>
      <div style={{ padding: "20px 22px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 11, color: "var(--muted)" }}>
          <span>{item.issuerMeta}</span>
          <span className="mono">{remaining} 份可认领</span>
        </div>
        <h3 className="serif" style={{ fontSize: 21, lineHeight: 1.35, margin: "10px 0 8px", fontWeight: 600 }}>
          {item.title}
        </h3>
        <p className="muted line-clamp-2" style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>
          {item.story}
        </p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 20 }}>
          <div>
            <span className="serif" style={{ fontSize: 27, fontWeight: 600 }}>{item.price}</span>
            <span style={{ fontSize: 12, color: "var(--muted)", marginLeft: 6 }}>稻米 · {item.unit}</span>
          </div>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>{item.deliverAt}</span>
        </div>
        <div className="capacity" style={{ marginTop: 12 }}>
          <i style={{ width: `${pct}%` }} />
        </div>
      </div>
    </Link>
  );
}
