import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { claimSevenDayReward } from "@/lib/db";

export async function POST() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const result = claimSevenDayReward(user.id);
  if ("error" in result) {
    return NextResponse.json({ error: result.error, count: result.count }, { status: 400 });
  }
  return NextResponse.json({ ok: true, code: result.reward.code, label: result.reward.label, already: result.already });
}
