import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { createOrder, getPromiseById, setOrderPayment } from "@/lib/db";
import { createIntent } from "@/lib/rice";

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "login_required", login: "/login" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const promiseId = String(body?.promiseId || "");
  const qty = Math.max(1, Math.min(99, Math.round(Number(body?.qty) || 1)));
  const p = getPromiseById(promiseId);
  if (!p) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (p.claimed + qty > p.capacity) return NextResponse.json({ error: "sold_out" }, { status: 409 });

  const order = createOrder({ promiseId, userId: user.id, qty, amount: p.price * qty });
  try {
    const intent = await createIntent(order.id, order.amount);
    setOrderPayment(order.id, intent.id, intent.checkout_url);
    return NextResponse.json({ ok: true, orderId: order.id, checkoutUrl: intent.checkout_url });
  } catch {
    return NextResponse.json({ error: "pay_init_failed" }, { status: 502 });
  }
}
