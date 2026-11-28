import { NextResponse } from "next/server";
import { whyToday } from "@/lib/why";
import { getWeather } from "@/lib/weather";

const cache = new Map<string, any>();

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const date = String(body?.date || "2026-11-28");
  const avoid = Array.isArray(body?.avoid) ? body.avoid.map(String).slice(0, 6) : [];
  const goal = ["calcium", "iron", "fiber", "protein", "lowfat"].includes(body?.goal) ? body.goal : "";
  const d = new Date(date + "T12:00:00+08:00");
  if (Number.isNaN(d.getTime())) return NextResponse.json({ error: "invalid_date" }, { status: 400 });
  const weather = await getWeather(date);
  const base = whyToday(d, avoid, weather, goal);
  const key = date + "|" + avoid.join(",") + "|" + goal;
  if (cache.has(key)) return NextResponse.json(cache.get(key));

  const facts = {
    term: base.term.name,
    hou: base.term.hou,
    line: base.term.line,
    weather: base.weather,
    steps: base.steps.map((s) => ({ k: s.k, t: s.t, d: s.d })),
    dishes: base.dishes.map((x) => ({ id: x.id, name: x.name, items: x.items.map((i) => i.name), blurb: x.blurb })),
  };

  const prompt = `你是一位懂中国节气与营养学的编辑。根据下面的事实，写一段"今天为什么吃这个"的说明。
要求：
1) 只输出 JSON：{"note":"...","dishes":[{"id":"...","why":"..."}]}
2) note 60–90 字，说清"节气 + 气候 + 当季 + 缺口"，不要写任何数字、克数、卡路里。
3) 每道菜的 why 30–45 字，只写"为什么是它"，不要写功效、治疗、体质、排毒、进补。
4) 不要编造事实；只能用给定事实。
事实：${JSON.stringify(facts)}`;

  async function run(model: string, ms: number) {
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.4,
        max_tokens: 500,
      }),
      signal: AbortSignal.timeout(ms),
      cache: "no-store",
    });
    if (!res.ok) throw new Error("llm");
    const raw = (await res.json())?.choices?.[0]?.message?.content ?? "";
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    return JSON.parse(raw.slice(start, end + 1));
  }

  try {
    let parsed: any;
    try { parsed = await run("openai", 20000); }
    catch { parsed = await run("openai-fast", 15000); }
    const out = {
      ok: true,
      note: String(parsed.note || "").slice(0, 220),
      dishes: Array.isArray(parsed.dishes)
        ? parsed.dishes.map((x: any) => ({ id: String(x.id || ""), why: String(x.why || "").slice(0, 140) }))
        : [],
      facts: { term: base.term.name, weather: base.weather, refs: ["中国食物成分表（第6版）", "中国居民膳食指南 2022"] },
    };
    cache.set(key, out);
    return NextResponse.json(out);
  } catch {
    return NextResponse.json({
      ok: false,
      note: base.steps.map((s) => s.d).join(" "),
      dishes: base.dishes.map((x) => ({ id: x.id, why: x.why.join(" ") })),
      facts: { term: base.term.name, weather: base.weather, refs: ["中国食物成分表（第6版）", "中国居民膳食指南 2022"] },
    });
  }
}
