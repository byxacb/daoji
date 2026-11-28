import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { acceptNeed } from "@/lib/db";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const result = acceptNeed(id, user.id);
  if ("error" in result) {
    const status = result.error === "not_found" ? 404 : result.error === "own" ? 400 : 409;
    return NextResponse.json({ error: result.error }, { status });
  }
  return NextResponse.json({ ok: true, need: result.need });
}
