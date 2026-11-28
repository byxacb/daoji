import { NextResponse } from "next/server";
import { createSession, takeLoginAttempt, upsertSemiUser } from "@/lib/db";
import { SESSION_COOKIE, safeNext, sessionCookieOptions } from "@/lib/auth";
import { exchangeCode, fetchUserinfo, SEMI_ISSUER, semiConfigured } from "@/lib/semi";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const state = url.searchParams.get("state") || "";
  const code = url.searchParams.get("code") || "";
  const denied = url.searchParams.get("error");
  const fail = (reason: string) => NextResponse.redirect(new URL("/login?error=" + reason, req.url), 303);

  if (!semiConfigured()) return fail("semi_config");
  if (denied) return fail("denied");
  if (!state || !code) return fail("state");

  const attempt = takeLoginAttempt(state);
  if (!attempt) return fail("state_expired");

  try {
    const token = await exchangeCode(code, attempt.verifier);
    const info = await fetchUserinfo(token.access_token);
    const user = upsertSemiUser(SEMI_ISSUER, info.sub, info.handle ?? info.name ?? null, info.name ?? null);
    const sid = createSession(user.id);
    const res = NextResponse.redirect(new URL(safeNext(attempt.return_to), req.url), 303);
    res.cookies.set(SESSION_COOKIE, sid, sessionCookieOptions(req));
    return res;
  } catch {
    return fail("semi_failed");
  }
}
