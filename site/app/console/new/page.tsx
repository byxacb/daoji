"use client";

import { useState } from "react";
import Link from "next/link";

type Draft = {
  title: string; summary: string; unit: string; price_rice: number;
  capacity: number; deliver_at: string; deliver_note: string; risk: string; share_text: string;
};

const examples = [
  "我是银桥的阿鹏，两亩番茄这周熟了两百斤，一份五斤换三十稻米，周末来地里自己摘，怕下雨烂在地里。",
  "合作社有五十四个社员，想预售明年十月的生态稻，一份二十斤米加十斤豆，换三百稻米，减产按比例分。",
  "农场有一垄二十米的菜地，二十周应季菜，八百稻米一份，每周六宅配，天气不好顺延。",
];

const empty: Draft = { title: "", summary: "", unit: "1 份", price_rice: 30, capacity: 20, deliver_at: "", deliver_note: "", risk: "", share_text: "" };

export default function NewPromise() {
  const [text, setText] = useState("");
  const [draft, setDraft] = useState<Draft>(empty);
  const [loading, setLoading] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [error, setError] = useState("");
  const [published, setPublished] = useState(false);

  async function generate() {
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/ai/draft", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "生成失败");
      setDraft({ ...empty, ...data.draft });
      setFallback(Boolean(data.fallback));
    } catch (e) {
      setError(e instanceof Error ? e.message : "生成失败，请重试");
    } finally {
      setLoading(false);
    }
  }

  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDraft({ ...draft, [k]: e.target.value });

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 80 }}>
      <div className="eyebrow">发布者台 · 新建承诺</div>
      <h1 className="h-display" style={{ fontSize: 38, margin: "10px 0 8px" }}>说 30 秒，剩下的交给 AI。</h1>
      <p className="muted" style={{ fontSize: 14, lineHeight: 1.9, maxWidth: 620 }}>
        你只需要说清楚：有什么、多少份、想换多少稻米、什么时候交付。AI 会写成一份可认领的承诺，你再改。
      </p>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr]" style={{ marginTop: 34 }}>
        <div>
          <div className="card" style={{ padding: 22 }}>
            <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10 }}>口述 / 打字</div>
            <textarea
              className="field"
              rows={5}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="例：我是银桥的阿鹏，两亩番茄这周熟了两百斤……"
              style={{ resize: "vertical", lineHeight: 1.8 }}
            />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              {examples.map((ex, i) => (
                <button key={i} className="btn btn-sm btn-ghost" style={{ border: "1px solid var(--line)" }} onClick={() => setText(ex)}>
                  示例 {i + 1}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16 }}>
              <button className="btn btn-primary" onClick={generate} disabled={loading || text.trim().length < 6}>
                {loading ? "AI 正在写…" : "让 AI 写成承诺"}
              </button>
              <span style={{ fontSize: 11, color: "var(--muted)" }}>AI 草稿，可逐项修改；不会自动发布。</span>
            </div>
            {fallback && <p style={{ fontSize: 11, color: "var(--seal)", marginTop: 10 }}>模型超时，已用模板兜底；请检查并修改。</p>}
            {error && <p style={{ fontSize: 12, color: "var(--seal)", marginTop: 10 }}>{error}</p>}
          </div>

          <div className="card" style={{ padding: 22, marginTop: 18 }}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>承诺条款（可改）</div>
            <div className="grid gap-4 md:grid-cols-2">
              <label style={{ gridColumn: "1 / -1" }}>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>标题</div>
                <input className="field" value={draft.title} onChange={set("title")} />
              </label>
              <label style={{ gridColumn: "1 / -1" }}>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>一句话故事</div>
                <textarea className="field" rows={2} value={draft.summary} onChange={set("summary")} />
              </label>
              <label>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>份量 / 单位</div>
                <input className="field" value={draft.unit} onChange={set("unit")} />
              </label>
              <label>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>稻米 / 份</div>
                <input className="field" type="number" value={draft.price_rice} onChange={set("price_rice")} />
              </label>
              <label>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>总份数</div>
                <input className="field" type="number" value={draft.capacity} onChange={set("capacity")} />
              </label>
              <label>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>交付窗口</div>
                <input className="field" value={draft.deliver_at} onChange={set("deliver_at")} />
              </label>
              <label style={{ gridColumn: "1 / -1" }}>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>怎么交付</div>
                <input className="field" value={draft.deliver_note} onChange={set("deliver_note")} />
              </label>
              <label style={{ gridColumn: "1 / -1" }}>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>风险条款</div>
                <textarea className="field" rows={2} value={draft.risk} onChange={set("risk")} />
              </label>
            </div>
            <button
              className="btn btn-primary"
              style={{ marginTop: 20 }}
              disabled={!draft.title || published}
              onClick={() => setPublished(true)}
            >
              {published ? "已发布（演示）" : "发布这份承诺"}
            </button>
            {published && (
              <div style={{ marginTop: 14, fontSize: 13, lineHeight: 1.9 }}>
                已生成演示承诺。去 <Link href="/p/tomato-apeng" style={{ textDecoration: "underline" }}>承诺页</Link> 看看买家会看到什么，或
                <Link href="/claim/demo" style={{ textDecoration: "underline" }}> 打开一张凭证</Link>。
              </div>
            )}
          </div>
        </div>

        <aside>
          <div style={{ position: "sticky", top: 88 }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>买家会看到</div>
            <div className="card" style={{ overflow: "hidden" }}>
              <div style={{ aspectRatio: "4/3", background: "linear-gradient(135deg,#dfe6d5,#c9d3bd)", display: "grid", placeItems: "center" }}>
                <span className="serif" style={{ fontSize: 40, color: "rgba(27,42,35,.25)" }}>稻</span>
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>{draft.deliver_at || "交付窗口待定"}</div>
                <h3 className="serif" style={{ fontSize: 20, margin: "8px 0", lineHeight: 1.35 }}>{draft.title || "你的承诺标题"}</h3>
                <p className="muted" style={{ fontSize: 12, lineHeight: 1.8, margin: 0 }}>{draft.summary || "一句话说清：这一季，你能交付什么。"}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 18 }}>
                  <div><span className="serif" style={{ fontSize: 26 }}>{draft.price_rice}</span><span style={{ fontSize: 11, color: "var(--muted)", marginLeft: 5 }}>稻米 / {draft.unit}</span></div>
                  <span style={{ fontSize: 11, color: "var(--muted)" }}>共 {draft.capacity} 份</span>
                </div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.9, marginTop: 14 }}>
              发布后：买家登录 → 付稻米 → 得到凭证；你只需在交付时核销。
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
