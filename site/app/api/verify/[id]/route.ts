import { NextResponse } from "next/server";
import { canonical, fingerprint, getPromiseById, verifyPromise } from "@/lib/db";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getPromiseById(id);
  if (!p) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const fields = { id: p.id, price: p.price, capacity: p.capacity, deliver_at: p.deliver_at };
  const ok = verifyPromise(fields, p.signature, p.public_key);
  return NextResponse.json({
    ok,
    algorithm: "Ed25519",
    canonical: canonical(fields),
    signature: p.signature,
    publicKey: p.public_key,
    fingerprint: fingerprint(),
    note: "签名覆盖 id / price / capacity / deliver_at；容量与状态变化不重签。",
  });
}
