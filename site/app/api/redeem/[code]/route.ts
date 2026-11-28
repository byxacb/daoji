import { NextResponse } from "next/server";
import { redeemSeat } from "@/lib/db";

export async function POST(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const result = redeemSeat(code);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.error === "not_found" ? 404 : 409 });
  }
  return NextResponse.json({ ok: true, seat: { code: result.seat.code, place: result.seat.place, dish: result.seat.dish } });
}
