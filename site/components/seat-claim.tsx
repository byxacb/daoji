"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function SeatClaim({ code }: { code: string }) {
  const router = useRouter();
  const [phase, setPhase] = useState<"idle" | "falling" | "done">("idle");
  const [error, setError] = useState("");

  async function claim() {
    setError("");
    setPhase("falling");
    setTimeout(async () => {
      try {
        const res = await fetch("/api/seats/" + code + "/claim", { method: "POST" });
        if (res.status === 401) { window.location.href = "/login?next=/seat/" + code; return; }
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error === "claimed" ? "这一席已经被别人领走了。" : "领取失败，请重试。");
        setPhase("done");
        router.refresh();
      } catch (e) {
        setPhase("idle");
        setError(e instanceof Error ? e.message : "领取失败");
      }
    }, 1200);
  }

  return (
    <>
      <button className="btn btn-primary" style={{ width: "100%" }} onClick={claim} disabled={phase !== "idle"}>
        {phase === "done" ? "已领取" : "收下这一席"}
      </button>
      {error && <p style={{ fontSize: 12, color: "var(--seal)", margin: "10px 0 0" }}>{error}</p>}

      {phase === "falling" && (
        <div className="rice-stage" aria-live="polite">
          <div style={{ textAlign: "center" }}>
            <div className="rice-bowl">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="rice-grain"
                  style={{
                    left: `${10 + Math.random() * 80}%`,
                    ["--dx" as string]: `${(Math.random() - 0.5) * 60}px`,
                    animationDelay: `${Math.random() * 0.35}s`,
                  }}
                />
              ))}
            </div>
            <div className="serif" style={{ color: "#f6f1e4", marginTop: 18, fontSize: 16 }}>米粒落进碗里…</div>
          </div>
        </div>
      )}
    </>
  );
}
