import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { SeatForm } from "@/components/seat-form";

export default async function NewSeat({ searchParams }: { searchParams: Promise<{ place?: string; dish?: string; mode?: string }> }) {
  const sp = await searchParams;
  const user = await currentUser();
  if (!user) {
    return (
      <div className="container" style={{ paddingTop: 60, paddingBottom: 90, maxWidth: 620 }}>
        <div className="eyebrow">留一席</div>
        <h1 className="h-display" style={{ fontSize: 38, margin: "12px 0 10px" }}>先登录，再留席。</h1>
        <Link href="/login?next=/seat/new" className="btn btn-primary" style={{ marginTop: 18 }}>登录</Link>
      </div>
    );
  }
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 760 }}>
      <div className="eyebrow">留一席 · 给身边的人</div>
      <h1 className="h-display" style={{ fontSize: 38, margin: "10px 0 8px" }}>今天多做了一份，留一席给你。</h1>
      <p className="muted" style={{ fontSize: 14, lineHeight: 1.9, maxWidth: 600 }}>
        生成一张卡：一道菜、一个时间、一个地方。对方碰一下/扫一下领取；吃完，记进共食账。
      </p>
      <div style={{ marginTop: 24 }}>
        <SeatForm initialPlace={sp.place} initialDish={sp.dish} initialMode={sp.mode} />
      </div>
      <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 16 }}>
        一席卡不是优惠券，不能兑现；寺院斋饭只做到店打卡，不代售、不配送。
      </p>
    </div>
  );
}
