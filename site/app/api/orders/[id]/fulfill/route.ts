import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { fulfillOrder, getOrder, getPromiseById } from "@/lib/db";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });
  const { id } = await params;
  const order = getOrder(id);
  if (!order) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const promise = getPromiseById(order.promise_id);
  if (!promise) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (promise.owner_user_id !== user.id) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const updated = fulfillOrder(id);
  return NextResponse.json({ ok: true, status: updated.status });
}
