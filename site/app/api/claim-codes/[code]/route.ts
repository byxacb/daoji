import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { getClaimCode, getOrder, getPromiseById, takeClaimCode } from "@/lib/db";

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const row = getClaimCode(code);
  if (!row) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const order = getOrder(row.order_id);
  const promise = order ? getPromiseById(order.promise_id) : null;
  return NextResponse.json({
    code: row.code,
    claimed: Boolean(row.claimed_by),
    orderId: row.order_id,
    status: order?.status,
    title: promise?.title ?? null,
  });
}

export async function POST(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });
  const { code } = await params;
  const result = takeClaimCode(code, user.id);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.error === "not_found" ? 404 : 409 });
  }
  return NextResponse.json({ ok: true, orderId: result.row.order_id });
}
