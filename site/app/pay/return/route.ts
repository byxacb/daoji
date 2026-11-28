import { NextResponse } from "next/server";
import { getOrder, getOrderByPaymentId, markOrderPaid } from "@/lib/db";
import { getIntent, verifyIntent } from "@/lib/rice";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const paymentId = url.searchParams.get("rice_order_id") || "";
  if (!paymentId) return NextResponse.redirect(new URL("/?error=missing_order", req.url), 303);

  const order = getOrderByPaymentId(paymentId) || (paymentId.startsWith("mock_") ? getOrder(paymentId.slice(5)) : null);
  if (!order) return NextResponse.redirect(new URL("/?error=order", req.url), 303);

  if (order.status === "pending") {
    try {
      if (paymentId.startsWith("mock_")) {
        markOrderPaid(order.id, "mock_tx_" + order.id.slice(4));
      } else {
        const intent = await getIntent(paymentId);
        if (verifyIntent(intent, order)) markOrderPaid(order.id, intent.transaction_id!);
      }
    } catch {
      // 保持 pending，让用户从凭证页重试或后台对账
    }
  }
  const dest = Number(order.qty) > 1 ? "/console?paid=" + order.id : "/claim/" + order.id;
  return NextResponse.redirect(new URL(dest, req.url), 303);
}
