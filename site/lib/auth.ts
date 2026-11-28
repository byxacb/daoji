import { cookies, headers } from "next/headers";
import { getUserBySession } from "@/lib/db";

export const SESSION_COOKIE = "dj_session";

export async function currentUser() {
  const store = await cookies();
  const sid = store.get(SESSION_COOKIE)?.value;
  if (!sid) return null;
  return getUserBySession(sid);
}

export function baseUrl(req: Request) {
  return process.env.APP_BASE_URL || process.env.NEXT_PUBLIC_BASE_URL || new URL(req.url).origin;
}

export function sessionCookieOptions(req?: Request) {
  const forwarded = req?.headers.get("x-forwarded-proto");
  const proto = forwarded || (req ? new URL(req.url).protocol.replace(":", "") : "");
  const secure = proto === "https" || (process.env.APP_BASE_URL || "").startsWith("https://");
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    secure,
  };
}

export async function requestBase() {
  if (process.env.APP_BASE_URL) return process.env.APP_BASE_URL;
  if (process.env.NEXT_PUBLIC_BASE_URL) return process.env.NEXT_PUBLIC_BASE_URL;
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  const proto = h.get("x-forwarded-proto") || "http";
  return proto + "://" + host;
}

export function safeNext(next: string | null | undefined, fallback = "/console") {
  if (!next) return fallback;
  if (!next.startsWith("/") || next.startsWith("//")) return fallback;
  return next;
}
