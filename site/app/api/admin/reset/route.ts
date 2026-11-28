import { NextResponse } from "next/server";
import { resetOrders } from "@/lib/db";

export async function POST(req: Request) {
  const token = req.headers.get("x-admin-token") || new URL(req.url).searchParams.get("token");
  const expected = process.env.ADMIN_TOKEN || "demo";
  if (token !== expected) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  resetOrders();
  return NextResponse.json({ ok: true, note: "已清空订单与认领计数；承诺保留。" });
}
