import { NextResponse } from "next/server";
import { createSession, ensureDemoUser } from "@/lib/db";
import { SESSION_COOKIE, safeNext, sessionCookieOptions } from "@/lib/auth";

function login(req: Request, next: string) {
  const user = ensureDemoUser();
  const sid = createSession(user.id);
  const res = NextResponse.redirect(new URL(next, req.url), 303);
  res.cookies.set(SESSION_COOKIE, sid, sessionCookieOptions(req));
  return res;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  return login(req, safeNext(url.searchParams.get("next")));
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  return login(req, safeNext(String(form?.get("next") || "")));
}
