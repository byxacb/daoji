import { createServer } from "node:http";
import { randomUUID } from "node:crypto";

const PORT = Number(process.env.MOCK_PORT || 4010);
const intents = new Map();
let n = 0;

function json(res, status, body) {
  res.writeHead(status, { "content-type": "application/json", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve) => {
    let b = "";
    req.on("data", (c) => (b += c));
    req.on("end", () => resolve(b));
  });
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost:" + PORT);
  console.log(req.method, url.pathname + url.search);

  // ---- mock Semi ----
  if (url.pathname === "/oauth/authorize") {
    const redirect = url.searchParams.get("redirect_uri");
    const state = url.searchParams.get("state") || "";
    if (!redirect) return json(res, 400, { error: "missing redirect_uri" });
    const target = new URL(redirect);
    target.searchParams.set("code", "mock_code_" + randomUUID().slice(0, 8));
    target.searchParams.set("state", state);
    res.writeHead(302, { location: target.toString() });
    return res.end();
  }
  if (url.pathname === "/oauth/token" && req.method === "POST") {
    const body = new URLSearchParams(await readBody(req));
    if (body.get("client_secret") !== "mock_secret") return json(res, 401, { error: "invalid_client" });
    if (!body.get("code")) return json(res, 400, { error: "invalid_grant" });
    return json(res, 200, { access_token: "mock_access", token_type: "Bearer", expires_in: 3600, refresh_token: "mock_refresh", scope: "openid profile" });
  }
  if (url.pathname === "/oauth/userinfo") {
    if (req.headers.authorization !== "Bearer mock_access") return json(res, 401, { error: "invalid_token" });
    return json(res, 200, { sub: "semi-mock-1", handle: "mockfarmer", name: "Mock Farmer", scopes_granted: ["openid", "profile"] });
  }

  // ---- mock Rice ----
  if (url.pathname === "/v1/payment-intents" && req.method === "POST") {
    if (req.headers.authorization !== "Bearer mock_key") return json(res, 401, { error: "invalid_app_credential" });
    const body = JSON.parse((await readBody(req)) || "{}");
    if (!/^[1-9][0-9]*$/.test(String(body.amount || ""))) return json(res, 422, { error: "invalid_order" });
    n += 1;
    const id = "pi_mock_" + String(n).padStart(4, "0");
    const intent = {
      id,
      external_order_id: body.external_order_id,
      status: "pending",
      point_id: "pt_test",
      payee_account_id: "acct_test",
      amount: String(body.amount),
      expires_at: new Date(Date.now() + 30 * 60_000).toISOString(),
      checkout_url: "http://localhost:" + PORT + "/point-checkout/" + id,
    };
    intents.set(id, intent);
    return json(res, 201, { data: intent });
  }
  if (url.pathname.startsWith("/v1/payment-intents/") && req.method === "GET") {
    if (req.headers.authorization !== "Bearer mock_key") return json(res, 401, { error: "invalid_app_credential" });
    const id = url.pathname.split("/").pop();
    const intent = intents.get(id);
    if (!intent) return json(res, 404, { error: "not_found" });
    return json(res, 200, { data: intent });
  }
  if (url.pathname.startsWith("/__pay/") && req.method === "POST") {
    const id = url.pathname.split("/").pop();
    const intent = intents.get(id);
    if (!intent) return json(res, 404, { error: "not_found" });
    intent.status = "succeeded";
    intent.transaction_id = "tx_mock_" + id.slice(-4);
    return json(res, 200, { ok: true, data: intent });
  }
  if (url.pathname.startsWith("/__tamper/") && req.method === "POST") {
    const id = url.pathname.split("/").pop();
    const intent = intents.get(id);
    if (!intent) return json(res, 404, { error: "not_found" });
    intent.amount = "1";
    intent.status = "succeeded";
    intent.transaction_id = "tx_tamper_" + id.slice(-4);
    return json(res, 200, { ok: true, data: intent });
  }
  if (url.pathname.startsWith("/point-checkout/")) {
    const id = url.pathname.split("/").pop();
    const intent = intents.get(id);
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    return res.end("<html><body><h1>Mock Rice checkout</h1><p>" + (intent ? intent.amount + " rice for " + intent.external_order_id : "not found") + "</p></body></html>");
  }

  json(res, 404, { error: "not_found" });
}).listen(PORT, () => console.log("mock integrations on http://localhost:" + PORT));
