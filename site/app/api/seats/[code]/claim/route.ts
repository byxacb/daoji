import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { claimSeat } from "@/lib/db";

export async function POST(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });
  const { code } = await params;
  const result = claimSeat(code, user.id);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.error === "not_found" ? 404 : 409 });
  }
  return NextResponse.json({ ok: true });
}
