import { NextResponse } from "next/server";

type Draft = {
  title: string; summary: string; unit: string; price_rice: number;
  capacity: number; deliver_at: string; deliver_note: string; risk: string; share_text: string;
};

const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 6;
}

function fallback(text: string): Draft {
  const nums = text.match(/\d+/g)?.map(Number) ?? [];
  const price = nums.find((n) => n >= 5 && n <= 5000) ?? 30;
  const capacity = nums.find((n) => n >= 2 && n <= 500 && n !== price) ?? 20;
  return {
    title: text.replace(/\s+/g, "").slice(0, 14) || "这一季的收成",
    summary: text.slice(0, 60),
    unit: "1 份",
    price_rice: price,
    capacity,
    deliver_at: "本月内",
    deliver_note: "与发布者约定自提或寄送",
    risk: "受天气与收成影响，可能延期或按比例交付；不以现金退还。",
    share_text: (text.slice(0, 80) + " 用稻米认领，交付有据。").slice(0, 280),
  };
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "慢一点，一分钟后再试。" }, { status: 429 });

  let text = "";
  try {
    const body = await req.json();
    text = String(body?.text || "").slice(0, 1200).trim();
  } catch {
    return NextResponse.json({ error: "请求格式不对。" }, { status: 400 });
  }
  if (text.length < 6) return NextResponse.json({ error: "再多说两句：有什么、多少份、想换多少稻米。" }, { status: 400 });

  const prompt = `把农人的口述整理成一份"稻米可兑承诺"。只输出 JSON，不要解释，不要代码块。
字段：title（<=14字）、summary（一句话）、unit（份量单位）、price_rice（整数，10稻米≈1元）、capacity（整数份数）、deliver_at（交付窗口）、deliver_note（怎么交付）、risk（一句风险条款，必须包含"减产按比例"或"延期"）、share_text（<=200字，含标题、卖点、交付方式，不要编造网址）。
口述：${text}`;

  try {
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: "openai",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.4,
        max_tokens: 500,
      }),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error("llm " + res.status);
    const data = await res.json();
    let raw: string = data?.choices?.[0]?.message?.content ?? "";
    raw = raw.replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start < 0 || end < 0) throw new Error("no json");
    const obj = JSON.parse(raw.slice(start, end + 1));
    const draft: Draft = {
      title: String(obj.title || "").slice(0, 18),
      summary: String(obj.summary || "").slice(0, 120),
      unit: String(obj.unit || "1 份").slice(0, 20),
      price_rice: Math.max(1, Math.min(99999, Math.round(Number(obj.price_rice) || 30))),
      capacity: Math.max(1, Math.min(9999, Math.round(Number(obj.capacity) || 20))),
      deliver_at: String(obj.deliver_at || "本月内").slice(0, 40),
      deliver_note: String(obj.deliver_note || "与发布者约定").slice(0, 60),
      risk: String(obj.risk || "").slice(0, 160),
      share_text: String(obj.share_text || "").slice(0, 280),
    };
    return NextResponse.json({ draft, fallback: false });
  } catch {
    return NextResponse.json({ draft: fallback(text), fallback: true });
  }
}
