import { createHash, randomBytes } from "node:crypto";

export const SEMI_FRONTEND_URL = process.env.SEMI_FRONTEND_URL || "https://www.semi.im";
export const SEMI_ISSUER = process.env.SEMI_ISSUER || "https://api.semi.im";

export function semiConfigured() {
  return Boolean(process.env.SEMI_CLIENT_ID && process.env.SEMI_CLIENT_SECRET && process.env.SEMI_REDIRECT_URI);
}

export function makePkce() {
  const state = randomBytes(32).toString("base64url");
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  return { state, verifier, challenge };
}

export function authorizeUrl(state: string, challenge: string) {
  const url = new URL("/oauth/authorize", SEMI_FRONTEND_URL);
  url.search = new URLSearchParams({
    client_id: process.env.SEMI_CLIENT_ID!,
    redirect_uri: process.env.SEMI_REDIRECT_URI!,
    response_type: "code",
    scope: "openid profile",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
  }).toString();
  return url.toString();
}

export async function exchangeCode(code: string, verifier: string) {
  const res = await fetch(new URL("/oauth/token", SEMI_ISSUER), {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: process.env.SEMI_CLIENT_ID!,
      client_secret: process.env.SEMI_CLIENT_SECRET!,
      code,
      redirect_uri: process.env.SEMI_REDIRECT_URI!,
      code_verifier: verifier,
    }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Semi 换码失败：" + res.status);
  const token = await res.json();
  if (token.token_type !== "Bearer" || !token.access_token) throw new Error("Semi token 响应无效");
  return token as { access_token: string; expires_in?: number; scope?: string };
}

export async function fetchUserinfo(accessToken: string) {
  const res = await fetch(new URL("/oauth/userinfo", SEMI_ISSUER), {
    headers: { authorization: "Bearer " + accessToken },
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Semi UserInfo 失败：" + res.status);
  const u = await res.json();
  const sub = typeof u.sub === "string" ? u.sub : String(u.sub ?? "");
  if (!sub) throw new Error("Semi UserInfo 缺少 sub");
  return u as { sub: string; handle?: string; name?: string; email?: string; scopes_granted?: string[] };
}
