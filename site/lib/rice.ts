export const RICE_BASE = process.env.RICE_API_BASE_URL || "https://xjdao.net";
export const RICE_ORIGIN = process.env.RICE_CHECKOUT_ORIGIN || "https://xjdao.net";

export function riceConfigured() {
  return Boolean(process.env.RICE_PAYMENT_KEY && process.env.RICE_POINT_ID);
}

export function riceDemoMode() {
  return process.env.DEMO_MODE === "1" || !riceConfigured();
}

export type Intent = { id: string; checkout_url: string; status: string; amount?: string; transaction_id?: string };

export async function createIntent(orderId: string, amount: number): Promise<Intent> {
  if (riceDemoMode()) {
    return { id: "mock_" + orderId, checkout_url: "/pay/mock/" + orderId, status: "pending" };
  }
  const res = await fetch(new URL("/v1/payment-intents", RICE_BASE), {
    method: "POST",
    headers: {
      authorization: "Bearer " + process.env.RICE_PAYMENT_KEY,
      "content-type": "application/json",
    },
    body: JSON.stringify({ external_order_id: orderId, amount: String(amount) }),
    signal: AbortSignal.timeout(12_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Rice 建单失败：" + res.status);
  const data = (await res.json()).data as Intent;
  const url = new URL(data.checkout_url);
  if (url.origin !== RICE_ORIGIN || !url.pathname.startsWith("/point-checkout/")) {
    throw new Error("Rice 返回了非预期的收银台地址");
  }
  return data;
}

export async function getIntent(id: string): Promise<Intent> {
  if (id.startsWith("mock_")) return { id, checkout_url: "", status: "succeeded" };
  const res = await fetch(new URL("/v1/payment-intents/" + encodeURIComponent(id), RICE_BASE), {
    headers: { authorization: "Bearer " + process.env.RICE_PAYMENT_KEY },
    signal: AbortSignal.timeout(12_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Rice 查单失败：" + res.status);
  return (await res.json()).data as Intent;
}

export function verifyIntent(intent: Intent, order: { id: string; amount: number; rice_payment_id: string | null }) {
  if (intent.id !== order.rice_payment_id) return false;
  if (Number(intent.amount) !== order.amount) return false;
  if (process.env.RICE_POINT_ID && (intent as any).point_id && (intent as any).point_id !== process.env.RICE_POINT_ID) return false;
  if (process.env.RICE_PAYEE_ACCOUNT_ID && (intent as any).payee_account_id && (intent as any).payee_account_id !== process.env.RICE_PAYEE_ACCOUNT_ID) return false;
  return intent.status === "succeeded" && Boolean(intent.transaction_id);
}
