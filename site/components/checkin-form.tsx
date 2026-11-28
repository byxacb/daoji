"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CheckinForm({ dishes, date, initialDish, initialPlace }: { dishes: string[]; date: string; initialDish?: string; initialPlace?: string }) {
  const router = useRouter();
  const [dish, setDish] = useState(initialDish || dishes[0] || "");
  const [place, setPlace] = useState(initialPlace || "");
  const [note, setNote] = useState("");
  const [photo, setPhoto] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function compress(file: File) {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 900 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")?.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.72);
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    try { setPhoto(await compress(f)); } catch { setMsg("这张图读不出来，换一张试试。"); }
  }

  async function submit() {
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch("/api/checkins", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ date, dish, place, note, photo }),
      });
      if (res.status === 401) { window.location.href = "/login?next=/checkin"; return; }
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error === "photo_too_large" ? "图片太大，换一张。" : "打卡失败，请重试。");
      setMsg(data.duplicated ? "今天已经盖过章了。" : `盖到第 ${data.count} 个章。`);
      router.refresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "打卡失败");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card" style={{ padding: 24 }}>
      <div style={{ fontSize: 11, color: "var(--muted)" }}>今天吃了什么</div>
      <select className="field" value={dish} onChange={(e) => setDish(e.target.value)} style={{ marginTop: 8 }}>
        {initialDish && !dishes.includes(initialDish) && <option value={initialDish}>{initialDish}</option>}
        {dishes.map((d) => <option key={d} value={d}>{d}</option>)}
        <option value="自己做的">自己做的</option>
      </select>

      <div className="grid gap-4 md:grid-cols-2" style={{ marginTop: 14 }}>
        <label>
          <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>在哪</div>
          <input className="field" value={place} onChange={(e) => setPlace(e.target.value)} placeholder="寂照庵 / 慈缘斋 / 家里" />
        </label>
        <label>
          <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>和谁</div>
          <input className="field" value={note} onChange={(e) => setNote(e.target.value)} placeholder="一个人 / 阿鹏 / 同桌的陌生人" />
        </label>
      </div>

      <div style={{ marginTop: 14, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <label className="btn btn-sm" style={{ cursor: "pointer" }}>
          拍照 / 选一张
          <input type="file" accept="image/*" capture="environment" onChange={onFile} style={{ display: "none" }} />
        </label>
        {photo && <img src={photo} alt="打卡" style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8, border: "1px solid var(--line)" }} />}
        <button className="btn btn-primary" onClick={submit} disabled={busy || !dish} style={{ marginLeft: "auto" }}>
          {busy ? "盖章中…" : "盖一个章"}
        </button>
      </div>
      {msg && <p style={{ fontSize: 12, color: msg.includes("失败") ? "var(--seal)" : "var(--green)", margin: "12px 0 0" }}>{msg}</p>}
    </div>
  );
}
