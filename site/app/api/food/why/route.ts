import { NextResponse } from "next/server";
import { whyToday } from "@/lib/why";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const date = url.searchParams.get("date") || "2026-11-28";
  const avoid = (url.searchParams.get("avoid") || "").split(",").map((s) => s.trim()).filter(Boolean);
  const d = new Date(date + "T12:00:00+08:00");
  if (Number.isNaN(d.getTime())) return NextResponse.json({ error: "invalid_date" }, { status: 400 });
  return NextResponse.json(whyToday(d, avoid));
}
