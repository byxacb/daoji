import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { createSeat } from "@/lib/db";

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const place = String(body?.place || "").slice(0, 80);
  const dish = String(body?.dish || "").slice(0, 80);
  const at = String(body?.at || "").slice(0, 40);
  const note = String(body?.note || "").slice(0, 120);
  const mode = body?.mode === "liuxi" ? "liuxi" : "hefu";
  if (!place || !dish) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const seat = createSeat({ giverId: user.id, place, dish, at, note, mode });
  return NextResponse.json({ ok: true, code: seat.code });
}
