import { NextResponse } from "next/server";
import { listPromises } from "@/lib/db";
import { riceDemoMode } from "@/lib/rice";
import { semiConfigured } from "@/lib/semi";
import { requestBase } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({
    ok: true,
    base: await requestBase(),
    time: new Date().toISOString(),
    mode: { semi: semiConfigured() ? "live" : "demo", rice: riceDemoMode() ? "demo" : "live" },
    promises: listPromises().length,
  });
}
