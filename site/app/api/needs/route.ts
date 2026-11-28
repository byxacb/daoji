import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { createNeed, listNeeds } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ needs: listNeeds() });
}

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const title = String(body?.title || "").trim().slice(0, 60);
  const detail = String(body?.detail || "").trim().slice(0, 240);
  const place = String(body?.place || "").trim().slice(0, 40);
  const window = String(body?.window || "").trim().slice(0, 40);
  if (!title) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const need = createNeed({ userId: user.id, title, detail, place, window });
  return NextResponse.json({ ok: true, need });
}
