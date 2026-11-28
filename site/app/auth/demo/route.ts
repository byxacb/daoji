import { NextResponse } from "next/server";
import { createSession, ensureDemoUser } from "@/lib/db";
import { SESSION_COOKIE, safeNext, sessionCookieOptions } from "@/lib/auth";

function login(req: Request, next: string, as: string | null) {
  const user = ensureDemoUser(as === "helper" ? "helper" : "demo");
  const sid = createSession(user.id);
  const res = NextResponse.redirect(new URL(next, req.url), 303);
  res.cookies.set(SESSION_COOKIE, sid, sessionCookieOptions(req));
  return res;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  return login(req, safeNext(url.searchParams.get("next")), url.searchParams.get("as"));
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const as = String(form?.get("as") || "") || new URL(req.url).searchParams.get("as");
  return login(req, safeNext(String(form?.get("next") || "")), as);
}
