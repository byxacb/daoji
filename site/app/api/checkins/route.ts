import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { checkinCount, createCheckin } from "@/lib/db";

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const date = String(body?.date || "").slice(0, 10);
  const dish = String(body?.dish || "").slice(0, 80);
  const place = String(body?.place || "").slice(0, 80);
  const note = String(body?.note || "").slice(0, 160);
  const photo = String(body?.photo || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !dish) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (photo.length > 400_000) return NextResponse.json({ error: "photo_too_large" }, { status: 413 });
  const res = createCheckin({ userId: user.id, date, dish, place, note, photo });
  const since = new Date(Date.now() - 6 * 86400_000).toISOString().slice(0, 10);
  return NextResponse.json({ ...res, count: checkinCount(user.id, since) });
}
