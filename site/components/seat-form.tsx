"use client";

import { useState } from "react";

const places = ["寂照庵", "慈缘斋", "无相颂", "素方舟", "北门市场", "家里"];

export function SeatForm({ initialPlace, initialDish, initialMode }: { initialPlace?: string; initialDish?: string; initialMode?: string } = {}) {
  const options = initialPlace && !places.includes(initialPlace) ? [initialPlace, ...places] : places;
  const [place, setPlace] = useState(initialPlace || places[0]);
  const [mode, setMode] = useState(initialMode === "liuxi" ? "liuxi" : "hefu");
  const [dish, setDish] = useState(initialDish || "豌豆尖豆腐汤");
  const [at, setAt] = useState("2026-11-30 12:00");
  const [note, setNote] = useState("今天多做了一份，留给你。");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function create() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/seats", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ place, dish, at, note, mode }),
      });
      if (res.status === 401) { window.location.href = "/login?next=/seat/new"; return; }
      const data = await res.json();
      if (!res.ok) throw new Error("留席失败，请重试。");
      window.location.href = "/seat/" + data.code;
    } catch (e) {
      setError(e instanceof Error ? e.message : "留席失败");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card" style={{ padding: 24 }}>
      <div className="grid gap-4 md:grid-cols-2">
        <label style={{ gridColumn: "1 / -1" }}>
          <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>哪一种</div>
          <select className="field" value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="hefu">合符 · 两个人都到场（两半对上才生效）</option>
            <option value="liuxi">留席 · 我不去，把位子留给你</option>
          </select>
        </label>
        <label>
          <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>在哪</div>
          <select className="field" value={place} onChange={(e) => setPlace(e.target.value)}>
            {options.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </label>
        <label>
          <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>什么时候</div>
          <input className="field" value={at} onChange={(e) => setAt(e.target.value)} />
        </label>
        <label style={{ gridColumn: "1 / -1" }}>
          <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>一道菜</div>
          <input className="field" value={dish} onChange={(e) => setDish(e.target.value)} />
        </label>
        <label style={{ gridColumn: "1 / -1" }}>
          <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>留一句话</div>
          <input className="field" value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
      </div>
      <button className="btn btn-primary" style={{ marginTop: 18 }} onClick={create} disabled={busy}>
        {busy ? "正在留席…" : "生成一席卡"}
      </button>
      {error && <p style={{ fontSize: 12, color: "var(--seal)", marginTop: 10 }}>{error}</p>}
    </div>
  );
}
