import { NextResponse } from "next/server";
import { saveLoginAttempt } from "@/lib/db";
import { safeNext } from "@/lib/auth";
import { authorizeUrl, makePkce, semiConfigured } from "@/lib/semi";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const next = safeNext(url.searchParams.get("next"));
  if (!semiConfigured()) {
    return NextResponse.redirect(new URL("/login?error=semi_config&next=" + encodeURIComponent(next), req.url), 303);
  }
  const { state, verifier, challenge } = makePkce();
  saveLoginAttempt(state, verifier, next);
  return NextResponse.redirect(authorizeUrl(state, challenge), 303);
}
