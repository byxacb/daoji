import { DatabaseSync } from "node:sqlite";
import { promises as seedPromises } from "@/lib/data";
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { randomUUID, generateKeyPairSync, sign, verify, createHash, createPrivateKey, createPublicKey } from "node:crypto";

const DATA_DIR = process.env.DATA_DIR || join(process.cwd(), "data");
if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });

const globalForDb = globalThis as unknown as { __djDb?: DatabaseSync };
const db = globalForDb.__djDb ?? new DatabaseSync(join(DATA_DIR, "app.db"));
globalForDb.__djDb = db;

db.exec("PRAGMA busy_timeout = 15000;");
db.exec(`
PRAGMA journal_mode = WAL;
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY, issuer TEXT NOT NULL, sub TEXT NOT NULL,
  handle TEXT, name TEXT, avatar TEXT, created_at TEXT NOT NULL,
  UNIQUE(issuer, sub)
);
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS login_attempts (
  state TEXT PRIMARY KEY, verifier TEXT NOT NULL, return_to TEXT, expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS promises (
  id TEXT PRIMARY KEY, title TEXT, issuer TEXT, issuer_meta TEXT, mode TEXT, category TEXT,
  image TEXT, story TEXT, unit TEXT, price INTEGER, capacity INTEGER, claimed INTEGER DEFAULT 0,
  deliver_at TEXT, deliver_note TEXT, risk TEXT, signature TEXT, public_key TEXT,
  owner_user_id TEXT, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY, promise_id TEXT NOT NULL, user_id TEXT NOT NULL,
  qty INTEGER NOT NULL, amount INTEGER NOT NULL,
  external_order_id TEXT NOT NULL UNIQUE, rice_payment_id TEXT, checkout_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending', claim_code TEXT UNIQUE,
  transaction_id TEXT UNIQUE, created_at TEXT NOT NULL, paid_at TEXT, fulfilled_at TEXT
);
CREATE TABLE IF NOT EXISTS order_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT, order_id TEXT NOT NULL, type TEXT NOT NULL,
  payload TEXT, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS claim_codes (
  code TEXT PRIMARY KEY, order_id TEXT NOT NULL,
  claimed_by TEXT, claimed_at TEXT, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS checkins (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL, date TEXT NOT NULL,
  dish TEXT, place TEXT, note TEXT, photo TEXT, created_at TEXT NOT NULL,
  UNIQUE(user_id, date)
);
CREATE TABLE IF NOT EXISTS seats (
  code TEXT PRIMARY KEY, giver_id TEXT NOT NULL, place TEXT, dish TEXT,
  at TEXT, note TEXT, claimer_id TEXT, claimed_at TEXT, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS needs (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL, title TEXT NOT NULL,
  detail TEXT, place TEXT, window TEXT, status TEXT NOT NULL DEFAULT 'open',
  helper_id TEXT, created_at TEXT NOT NULL, completed_at TEXT
);
CREATE TABLE IF NOT EXISTS rewards (
  code TEXT PRIMARY KEY, user_id TEXT NOT NULL, source TEXT NOT NULL,
  label TEXT, created_at TEXT NOT NULL, redeemed_at TEXT,
  UNIQUE(user_id, source)
);

`);

for (const col of ["half_a_at", "half_b_at", "table_code", "redeemed_at", "return_gift", "mode"]) {
  try { db.exec("ALTER TABLE seats ADD COLUMN " + col + " TEXT"); } catch {}
}

type User = { id: string; issuer: string; sub: string; handle: string | null; name: string | null; avatar: string | null };
type PromiseRow = Record<string, any>;

export function getUser(id: string): User | null {
  return (db.prepare("SELECT * FROM users WHERE id = ?").get(id) as User) ?? null;
}

export function getUserBySession(sessionId: string): User | null {
  const row = db.prepare(
    "SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.id = ? AND s.expires_at > ?"
  ).get(sessionId, Date.now()) as User | undefined;
  return row ?? null;
}

export function upsertSemiUser(issuer: string, sub: string, handle?: string | null, name?: string | null) {
  const existing = db.prepare("SELECT * FROM users WHERE issuer = ? AND sub = ?").get(issuer, sub) as User | undefined;
  if (existing) return existing;
  const id = "u_" + randomUUID().replace(/-/g, "").slice(0, 16);
  db.prepare("INSERT INTO users (id, issuer, sub, handle, name, avatar, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(id, issuer, sub, handle ?? null, name ?? null, null, new Date().toISOString());
  return getUser(id)!;
}

export function ensureDemoUser(kind: "demo" | "helper" = "demo") {
  const sub = kind === "helper" ? "demo-helper" : "demo";
  const id = kind === "helper" ? "u_helper" : "u_demo";
  const handle = kind === "helper" ? "helper" : "demo";
  const name = kind === "helper" ? "协助者" : "演示用户";
  const existing = db.prepare("SELECT * FROM users WHERE issuer = 'demo' AND sub = ?").get(sub) as User | undefined;
  if (existing) return existing;
  db.prepare("INSERT INTO users (id, issuer, sub, handle, name, avatar, created_at) VALUES (?, 'demo', ?, ?, ?, NULL, ?)")
    .run(id, sub, handle, name, new Date().toISOString());
  return getUser(id)!;
}

export function createSession(userId: string) {
  const id = randomUUID().replace(/-/g, "") + randomUUID().replace(/-/g, "");
  const expires = Date.now() + 1000 * 60 * 60 * 24 * 30;
  db.prepare("INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)").run(id, userId, expires);
  return id;
}

export function saveLoginAttempt(state: string, verifier: string, returnTo: string) {
  db.prepare("INSERT INTO login_attempts (state, verifier, return_to, expires_at) VALUES (?, ?, ?, ?)")
    .run(state, verifier, returnTo, Date.now() + 10 * 60 * 1000);
}

export function takeLoginAttempt(state: string) {
  const row = db.prepare("SELECT * FROM login_attempts WHERE state = ? AND expires_at > ?").get(state, Date.now()) as any;
  if (!row) return null;
  db.prepare("DELETE FROM login_attempts WHERE state = ?").run(state);
  return row;
}

export function listPromises(): PromiseRow[] {
  return db.prepare("SELECT * FROM promises ORDER BY created_at ASC").all() as PromiseRow[];
}

export function getPromiseById(id: string): PromiseRow | null {
  return (db.prepare("SELECT * FROM promises WHERE id = ?").get(id) as PromiseRow) ?? null;
}

export function createPromise(p: PromiseRow) {
  db.prepare(`INSERT INTO promises
    (id, title, issuer, issuer_meta, mode, category, image, story, unit, price, capacity, claimed,
     deliver_at, deliver_note, risk, signature, public_key, owner_user_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?)`)
    .run(p.id, p.title, p.issuer, p.issuer_meta, p.mode, p.category, p.image, p.story, p.unit,
      p.price, p.capacity, p.deliver_at, p.deliver_note, p.risk, p.signature, p.public_key, p.owner_user_id, new Date().toISOString());
}

export function createOrder(input: { promiseId: string; userId: string; qty: number; amount: number }) {
  const id = "ord_" + randomUUID().replace(/-/g, "").slice(0, 18);
  const claimCode = "DJ-" + new Date().getFullYear() + "-" + String(Math.floor(Math.random() * 9000) + 1000);
  db.prepare(`INSERT INTO orders (id, promise_id, user_id, qty, amount, external_order_id, status, claim_code, created_at)
    VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?)`)
    .run(id, input.promiseId, input.userId, input.qty, input.amount, id, claimCode, new Date().toISOString());
  return getOrder(id)!;
}

export function getOrder(id: string) {
  return (db.prepare("SELECT * FROM orders WHERE id = ?").get(id) as any) ?? null;
}

export function getOrderByPaymentId(paymentId: string) {
  return (db.prepare("SELECT * FROM orders WHERE rice_payment_id = ?").get(paymentId) as any) ?? null;
}

export function setOrderPayment(id: string, paymentId: string, checkoutUrl: string) {
  db.prepare("UPDATE orders SET rice_payment_id = ?, checkout_url = ? WHERE id = ?").run(paymentId, checkoutUrl, id);
}

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeCode() {
  let s = "";
  for (let i = 0; i < 8; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return "DJ-" + s.slice(0, 4) + "-" + s.slice(4);
}

export function ensureClaimCodes(orderId: string) {
  const order = getOrder(orderId);
  if (!order) return;
  const existing = db.prepare("SELECT COUNT(*) AS n FROM claim_codes WHERE order_id = ?").get(orderId) as any;
  const need = Number(order.qty) - Number(existing.n);
  for (let i = 0; i < need; i++) {
    for (let tries = 0; tries < 5; tries++) {
      const code = makeCode();
      const res = db.prepare("INSERT OR IGNORE INTO claim_codes (code, order_id, created_at) VALUES (?, ?, ?)")
        .run(code, orderId, new Date().toISOString());
      if (res.changes) break;
    }
  }
}

export function listClaimCodes(orderId: string) {
  return db.prepare(`SELECT c.*, u.handle FROM claim_codes c
    LEFT JOIN users u ON u.id = c.claimed_by
    WHERE c.order_id = ? ORDER BY c.created_at ASC`).all(orderId) as any[];
}

export function getClaimCode(code: string) {
  return (db.prepare("SELECT * FROM claim_codes WHERE code = ?").get(code) as any) ?? null;
}

export function takeClaimCode(code: string, userId: string) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const row = getClaimCode(code);
    if (!row) { db.exec("ROLLBACK"); return { error: "not_found" as const }; }
    if (row.claimed_by && row.claimed_by !== userId) { db.exec("ROLLBACK"); return { error: "claimed" as const }; }
    db.prepare("UPDATE claim_codes SET claimed_by = COALESCE(claimed_by, ?), claimed_at = COALESCE(claimed_at, ?) WHERE code = ?")
      .run(userId, new Date().toISOString(), code);
    db.exec("COMMIT");
    return { ok: true as const, row: getClaimCode(code) };
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

export function createCheckin(input: { userId: string; date: string; dish: string; place?: string; note?: string; photo?: string }) {
  const id = "ck_" + randomUUID().replace(/-/g, "").slice(0, 14);
  try {
    db.prepare("INSERT INTO checkins (id, user_id, date, dish, place, note, photo, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .run(id, input.userId, input.date, input.dish, input.place ?? null, input.note ?? null, input.photo ?? null, new Date().toISOString());
  } catch {
    return { duplicated: true as const };
  }
  return { ok: true as const, id };
}

export function listCheckins(userId: string, limit = 30) {
  return db.prepare("SELECT * FROM checkins WHERE user_id = ? ORDER BY date DESC LIMIT ?").all(userId, limit) as any[];
}

export function checkinCount(userId: string, sinceDate: string) {
  const row = db.prepare("SELECT COUNT(*) AS n FROM checkins WHERE user_id = ? AND date >= ?").get(userId, sinceDate) as any;
  return Number(row?.n ?? 0);
}

export function createSeat(input: { giverId: string; place: string; dish: string; at?: string; note?: string; mode?: string }) {
  const code = "YX-" + makeCode().split("-")[1];
  db.prepare("INSERT INTO seats (code, giver_id, place, dish, at, note, mode, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run(code, input.giverId, input.place, input.dish, input.at ?? null, input.note ?? null, input.mode ?? "hefu", new Date().toISOString());
  return getSeat(code)!;
}

export function getSeat(code: string) {
  return (db.prepare("SELECT * FROM seats WHERE code = ?").get(code) as any) ?? null;
}

export function openHalf(code: string, half: "a" | "b") {
  const col = half === "a" ? "half_a_at" : "half_b_at";
  db.prepare("UPDATE seats SET " + col + " = COALESCE(" + col + ", ?) WHERE code = ?").run(new Date().toISOString(), code);
  const seat = getSeat(code);
  if (seat?.half_a_at && seat?.half_b_at && !seat.table_code) {
    const tableCode = "T-" + makeCode().split("-")[1];
    db.prepare("UPDATE seats SET table_code = COALESCE(table_code, ?) WHERE code = ?").run(tableCode, code);
  }
  return getSeat(code);
}

export function getSeatByTableCode(tableCode: string) {
  return (db.prepare("SELECT * FROM seats WHERE table_code = ?").get(tableCode) as any) ?? null;
}

export function redeemSeat(tableCode: string) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const seat = getSeatByTableCode(tableCode);
    if (!seat) { db.exec("ROLLBACK"); return { error: "not_found" as const }; }
    if (seat.redeemed_at) { db.exec("ROLLBACK"); return { error: "already" as const }; }
    db.prepare("UPDATE seats SET redeemed_at = ? WHERE table_code = ?").run(new Date().toISOString(), tableCode);
    db.exec("COMMIT");
    return { ok: true as const, seat: getSeat(seat.code) };
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

export function setReturnGift(code: string, gift: string) {
  db.prepare("UPDATE seats SET return_gift = ? WHERE code = ?").run(gift, code);
  return getSeat(code);
}

export function createNeed(input: { userId: string; title: string; detail?: string; place?: string; window?: string }) {
  const id = "nd_" + randomUUID().slice(0, 8);
  db.prepare("INSERT INTO needs (id, user_id, title, detail, place, window, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(id, input.userId, input.title, input.detail ?? null, input.place ?? null, input.window ?? null, new Date().toISOString());
  return getNeed(id)!;
}

export function getNeed(id: string) {
  return (db.prepare("SELECT * FROM needs WHERE id = ?").get(id) as any) ?? null;
}

export function listNeeds(limit = 50) {
  return (db.prepare("SELECT * FROM needs ORDER BY created_at DESC LIMIT ?").all(limit) as any[]).map((r) => ({ ...r }));
}

export function acceptNeed(id: string, userId: string) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const need = getNeed(id);
    if (!need) { db.exec("ROLLBACK"); return { error: "not_found" as const }; }
    if (need.status !== "open") { db.exec("ROLLBACK"); return { error: "taken" as const }; }
    if (need.user_id === userId) { db.exec("ROLLBACK"); return { error: "own" as const }; }
    const res = db.prepare("UPDATE needs SET status = 'accepted', helper_id = ? WHERE id = ? AND status = 'open'").run(userId, id);
    if (!res.changes) { db.exec("ROLLBACK"); return { error: "taken" as const }; }
    db.exec("COMMIT");
    return { ok: true as const, need: getNeed(id) };
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

export function getRewardForUser(userId: string, source = "seven-day") {
  return (db.prepare("SELECT * FROM rewards WHERE user_id = ? AND source = ?").get(userId, source) as any) ?? null;
}

export function claimSevenDayReward(userId: string) {
  const since = new Date(Date.now() - 6 * 86400_000).toISOString().slice(0, 10);
  const count = checkinCount(userId, since);
  if (count < 7) return { error: "not_enough" as const, count };
  const existing = getRewardForUser(userId);
  if (existing) return { ok: true as const, reward: existing, already: true };
  const code = "SG-" + makeCode().split("-")[1];
  db.prepare("INSERT INTO rewards (code, user_id, source, label, created_at) VALUES (?, ?, 'seven-day', ?, ?)")
    .run(code, userId, "七日素光 · 节点菜盒/一份当季菜", new Date().toISOString());
  return { ok: true as const, reward: getRewardForUser(userId), already: false };
}

export function completeNeed(id: string, userId: string) {
  const need = getNeed(id);
  if (!need) return { error: "not_found" as const };
  if (need.status !== "accepted") return { error: "not_accepted" as const };
  if (need.user_id !== userId && need.helper_id !== userId) return { error: "forbidden" as const };
  db.prepare("UPDATE needs SET status = 'done', completed_at = ? WHERE id = ? AND status = 'accepted'")
    .run(new Date().toISOString(), id);
  return { ok: true as const, need: getNeed(id) };
}

export function seatMatched(seat: any) {
  return Boolean(seat?.half_a_at && seat?.half_b_at);
}

export function claimSeat(code: string, userId: string) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const seat = getSeat(code);
    if (!seat) { db.exec("ROLLBACK"); return { error: "not_found" as const }; }
    if (seat.claimer_id && seat.claimer_id !== userId) { db.exec("ROLLBACK"); return { error: "claimed" as const }; }
    db.prepare("UPDATE seats SET claimer_id = COALESCE(claimer_id, ?), claimed_at = COALESCE(claimed_at, ?) WHERE code = ?")
      .run(userId, new Date().toISOString(), code);
    db.exec("COMMIT");
    return { ok: true as const, seat: getSeat(code) };
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

export function markOrderPaid(id: string, transactionId: string) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const order = getOrder(id);
    if (!order) throw new Error("order not found");
    if (order.status === "pending") {
      db.prepare("UPDATE orders SET status = 'paid', transaction_id = ?, paid_at = ? WHERE id = ? AND status = 'pending'")
        .run(transactionId, new Date().toISOString(), id);
      db.prepare("UPDATE promises SET claimed = MIN(capacity, claimed + ?) WHERE id = ?").run(order.qty, order.promise_id);
      db.prepare("INSERT INTO order_events (order_id, type, payload, created_at) VALUES (?, 'paid', ?, ?)")
        .run(id, JSON.stringify({ transactionId }), new Date().toISOString());
      ensureClaimCodes(id);
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
  return getOrder(id);
}

export function fulfillOrder(id: string) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const order = getOrder(id);
    if (!order) throw new Error("order not found");
    if (order.status === "paid") {
      db.prepare("UPDATE orders SET status = 'fulfilled', fulfilled_at = ? WHERE id = ? AND status = 'paid'")
        .run(new Date().toISOString(), id);
      db.prepare("INSERT INTO order_events (order_id, type, payload, created_at) VALUES (?, 'fulfilled', NULL, ?)")
        .run(id, new Date().toISOString());
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
  return getOrder(id);
}

export function listOrdersForPromise(promiseId: string) {
  return db.prepare("SELECT * FROM orders WHERE promise_id = ? ORDER BY created_at DESC").all(promiseId) as any[];
}

export function resetOrders() {
  db.exec("BEGIN IMMEDIATE");
  try {
    db.prepare("DELETE FROM order_events").run();
    db.prepare("DELETE FROM claim_codes").run();
    db.prepare("DELETE FROM orders").run();
    db.prepare("UPDATE promises SET claimed = 0").run();
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

export function listOrdersWithBuyer(promiseId: string) {
  return db.prepare(`SELECT o.*, u.handle, u.name FROM orders o
    LEFT JOIN users u ON u.id = o.user_id
    WHERE o.promise_id = ? ORDER BY o.created_at DESC`).all(promiseId) as any[];
}

export function orderStats(promiseId: string) {
  const row = db.prepare(`SELECT
      COALESCE(SUM(CASE WHEN status IN ('paid','fulfilled') THEN amount ELSE 0 END), 0) AS rice,
      COALESCE(SUM(CASE WHEN status = 'fulfilled' THEN 1 ELSE 0 END), 0) AS fulfilled,
      COALESCE(SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END), 0) AS pending,
      COUNT(*) AS total
    FROM orders WHERE promise_id = ?`).get(promiseId) as any;
  return row;
}

// ---------- keys & signatures ----------
function loadKeypair() {
  const file = join(DATA_DIR, "promise-key.json");
  if (existsSync(file)) {
    const k = JSON.parse(readFileSync(file, "utf8"));
    return { privateKey: k.privateKey, publicKey: k.publicKey };
  }
  const { privateKey, publicKey } = generateKeyPairSync("ed25519");
  const k = {
    privateKey: privateKey.export({ type: "pkcs8", format: "der" }).toString("base64"),
    publicKey: publicKey.export({ type: "spki", format: "der" }).toString("base64"),
  };
  writeFileSync(file, JSON.stringify(k), { mode: 0o600 });
  return k;
}
const keypair = loadKeypair();

export function canonical(obj: Record<string, unknown>) {
  const sort = (v: any): any => {
    if (Array.isArray(v)) return v.map(sort);
    if (v && typeof v === "object") {
      return Object.keys(v).sort().reduce((acc: any, k) => { acc[k] = sort(v[k]); return acc; }, {});
    }
    return v;
  };
  return JSON.stringify(sort(obj));
}

export function signPromise(fields: Record<string, unknown>) {
  const payload = canonical(fields);
  const key = createPrivateKey({ key: Buffer.from(keypair.privateKey, "base64"), format: "der", type: "pkcs8" });
  const sig = sign(null, Buffer.from(payload), key).toString("base64");
  return { signature: sig, publicKey: keypair.publicKey };
}

export function verifyPromise(fields: Record<string, unknown>, signature: string, pub: string) {
  try {
    const key = createPublicKey({ key: Buffer.from(pub, "base64"), format: "der", type: "spki" });
    return verify(null, Buffer.from(canonical(fields)), key, Buffer.from(signature, "base64"));
  } catch {
    return false;
  }
}

export function publicKey() {
  return keypair.publicKey;
}

export function fingerprint() {
  return createHash("sha256").update(keypair.publicKey).digest("hex").slice(0, 16);
}

// ---------- seed ----------
export function seed() {
  const count = (db.prepare("SELECT COUNT(*) AS n FROM promises").get() as any).n;
  if (count > 0) return;
  const demo = ensureDemoUser();
  for (const p of seedPromises) {
    const sig = signPromise({ id: p.id, price: p.price, capacity: p.capacity, deliver_at: p.deliverAt });
    createPromise({
      id: p.id, title: p.title, issuer: p.issuer, issuer_meta: p.issuerMeta, mode: p.mode, category: p.category,
      image: p.image, story: p.story, unit: p.unit, price: p.price, capacity: p.capacity,
      deliver_at: p.deliverAt, deliver_note: p.deliverNote, risk: p.risk,
      signature: sig.signature, public_key: sig.publicKey,
      owner_user_id: p.id === "tomato-apeng" ? demo.id : null,
    });
  }
}

seed();
