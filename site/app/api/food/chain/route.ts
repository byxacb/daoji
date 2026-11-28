import { NextResponse } from "next/server";
import { buildDay } from "@/lib/assistant";
import { getWeather } from "@/lib/weather";

const cache = new Map<string, any>();

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const date = String(body?.date || new Date().toISOString().slice(0, 10));
  const d = new Date(date + "T12:00:00+08:00");
  if (Number.isNaN(d.getTime())) return NextResponse.json({ error: "invalid_date" }, { status: 400 });
  const weather = await getWeather(date);
  const day = buildDay(d, [], "", weather);
  const cached = cache.get(date);
  if (cached) return NextResponse.json(cached);

  const facts = {
    term: day.term.name,
    hou: day.term.hou,
    body: day.profile.body,
    gaps: day.profile.gaps,
    strategy: day.profile.strategy,
    dish: day.primary.name,
    parts: day.primary.parts.map((p: any) => ({ name: p.name, grams: p.grams, matches: p.matches })),
    why: day.primary.why,
  };

  const system = `你是「食光」的节气食养编辑，不是医生。
只根据事实，用 100–140 字按「节气 → 身体 → 缺口 → 食材 → 菜」说清楚为什么吃这道菜。
不得写数字、克数、卡路里、疗效；不得编造事实。
只输出 JSON：{"text":"..."}`;

  const prompt = "事实：" + JSON.stringify(facts);

  try {
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: "openai-fast",
        messages: [{ role: "system", content: system }, { role: "user", content: prompt }],
        temperature: 0.4,
        max_tokens: 500,
      }),
      signal: AbortSignal.timeout(20000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error("llm");
    const raw = (await res.json())?.choices?.[0]?.message?.content ?? "";
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    const parsed = JSON.parse(raw.slice(start, end + 1));
    const out = { ok: true, text: String(parsed.text || "").slice(0, 300) };
    cache.set(date, out);
    return NextResponse.json(out);
  } catch {
    return NextResponse.json({ ok: false, text: day.primary.why.join(" ") });
  }
}
