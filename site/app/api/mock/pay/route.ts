import { NextResponse } from "next/server";
import { getOrder, markOrderPaid } from "@/lib/db";
import { riceDemoMode } from "@/lib/rice";

export async function POST(req: Request) {
  if (!riceDemoMode()) return NextResponse.redirect(new URL("/", req.url), 303);
  const form = await req.formData().catch(() => null);
  const orderId = String(form?.get("orderId") || "");
  const order = getOrder(orderId);
  if (!order) return NextResponse.redirect(new URL("/?error=order", req.url), 303);
  if (order.status === "pending") {
    markOrderPaid(order.id, "mock_tx_" + order.id.slice(4));
  }
  return NextResponse.redirect(new URL("/pay/return?rice_order_id=mock_" + order.id, req.url), 303);
}
