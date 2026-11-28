import React from "react";

const ink = "#17191a";

const accents: Record<string, string> = {
  pea: "#2a5341",
  radish: "#6b4a6e",
  bean: "#6e7f4b",
  ercai: "#6e7f4b",
  lotus: "#bfa05c",
  yam: "#bfa05c",
  mushroom: "#8e6b4a",
  tofu: "#bfa05c",
  walnut: "#8a5a1e",
  rice: "#bfa05c",
};

export function IngredientIcon({ kind, size = 64 }: { kind: string; size?: number }) {
  const a = accents[kind] ?? "#2a5341";
  const s = { fill: "none", stroke: ink, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      {kind === "pea" && (
        <>
          <path d="M32 58 C32 42 31 28 35 15" {...s} />
          <ellipse cx="23" cy="30" rx="9" ry="5" transform="rotate(-35 23 30)" fill={a} fillOpacity=".18" stroke={ink} strokeWidth="1.8" />
          <ellipse cx="42" cy="37" rx="9" ry="5" transform="rotate(25 42 37)" fill={a} fillOpacity=".18" stroke={ink} strokeWidth="1.8" />
          <ellipse cx="23" cy="45" rx="8" ry="4.5" transform="rotate(18 23 45)" fill={a} fillOpacity=".18" stroke={ink} strokeWidth="1.8" />
          <path d="M35 15 C40 9 45 11 46 17" {...s} />
        </>
      )}
      {kind === "radish" && (
        <>
          <path d="M32 52 C21 44 19 30 32 20 C45 30 43 44 32 52Z" fill={a} fillOpacity=".2" stroke={ink} strokeWidth="1.8" />
          <path d="M32 20 C28 12 22 10 18 12 M32 20 C32 10 36 6 42 8 M32 20 C38 14 44 14 48 18" {...s} />
        </>
      )}
      {kind === "bean" && (
        <>
          <path d="M10 40 C20 18 44 16 54 30 C46 50 20 54 10 40Z" fill={a} fillOpacity=".15" stroke={ink} strokeWidth="1.8" />
          <circle cx="22" cy="34" r="4" fill={a} fillOpacity=".35" stroke={ink} />
          <circle cx="33" cy="30" r="4" fill={a} fillOpacity=".35" stroke={ink} />
          <circle cx="44" cy="32" r="4" fill={a} fillOpacity=".35" stroke={ink} />
        </>
      )}
      {kind === "ercai" && (
        <>
          <path d="M32 56 L32 34" {...s} />
          <circle cx="32" cy="24" r="9" fill={a} fillOpacity=".16" stroke={ink} strokeWidth="1.8" />
          <circle cx="21" cy="31" r="6" fill={a} fillOpacity=".16" stroke={ink} strokeWidth="1.8" />
          <circle cx="43" cy="31" r="6" fill={a} fillOpacity=".16" stroke={ink} strokeWidth="1.8" />
          <circle cx="25" cy="40" r="5" fill={a} fillOpacity=".16" stroke={ink} strokeWidth="1.8" />
          <circle cx="39" cy="40" r="5" fill={a} fillOpacity=".16" stroke={ink} strokeWidth="1.8" />
        </>
      )}
      {kind === "lotus" && (
        <>
          <circle cx="32" cy="32" r="18" fill={a} fillOpacity=".14" stroke={ink} strokeWidth="1.8" />
          {[[26,26],[38,26],[24,34],[32,30],[40,34],[27,41],[37,41]].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r="2.6" fill="none" stroke={ink} />
          ))}
        </>
      )}
      {kind === "yam" && (
        <>
          <rect x="22" y="8" width="20" height="48" rx="10" transform="rotate(18 32 32)" fill={a} fillOpacity=".15" stroke={ink} strokeWidth="1.8" />
          <path d="M25 22 L39 20 M23 32 L41 30 M25 42 L39 40" {...s} />
        </>
      )}
      {kind === "mushroom" && (
        <>
          <path d="M12 32 C12 16 52 16 52 32 Z" fill={a} fillOpacity=".2" stroke={ink} strokeWidth="1.8" />
          <path d="M26 32 L26 48 C26 52 38 52 38 48 L38 32" {...s} />
          <path d="M22 26 L28 22 M36 24 L42 28" {...s} />
        </>
      )}
      {kind === "tofu" && (
        <>
          <path d="M18 26 L32 18 L46 26 L46 42 L32 50 L18 42 Z" fill={a} fillOpacity=".15" stroke={ink} strokeWidth="1.8" />
          <path d="M18 26 L32 34 L46 26 M32 34 L32 50" {...s} />
        </>
      )}
      {kind === "walnut" && (
        <>
          <circle cx="32" cy="32" r="17" fill={a} fillOpacity=".15" stroke={ink} strokeWidth="1.8" />
          <path d="M32 16 C24 24 24 40 32 48 M32 16 C40 24 40 40 32 48" {...s} />
        </>
      )}
      {kind === "rice" && (
        <>
          <path d="M14 34 C16 48 48 48 50 34 Z" fill={a} fillOpacity=".15" stroke={ink} strokeWidth="1.8" />
          <path d="M12 34 L52 34" {...s} />
          <path d="M26 28 C26 22 30 20 30 16 M36 28 C36 22 32 20 32 16" {...s} />
        </>
      )}
    </svg>
  );
}

export const TERMS = ["立春","雨水","惊蛰","春分","清明","谷雨","立夏","小满","芒种","夏至","小暑","大暑","立秋","处暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至","小寒","大寒"];

export function TermRing({ active = "小雪", size = 280 }: { active?: string; size?: number }) {
  const idx = Math.max(0, TERMS.indexOf(active));
  return (
    <svg viewBox="0 0 280 280" width={size} height={size} role="img" aria-label={"二十四节气，当前 " + active}>
      <circle cx="140" cy="140" r="104" fill="none" stroke="rgba(23,25,26,.16)" />
      <circle cx="140" cy="140" r="70" fill="none" stroke="rgba(23,25,26,.1)" strokeDasharray="1 5" />
      {TERMS.map((t, i) => {
        const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
        const r1 = 108;
        const r2 = i % 6 === 0 ? 124 : 116;
        const x1 = 140 + Math.cos(a) * r1;
        const y1 = 140 + Math.sin(a) * r1;
        const x2 = 140 + Math.cos(a) * r2;
        const y2 = 140 + Math.sin(a) * r2;
        const on = i === idx;
        return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? "#a63a2b" : "rgba(23,25,26,.32)"} strokeWidth={on ? 3 : 1} />;
      })}
      <text x="140" y="136" textAnchor="middle" fontFamily="var(--serif)" fontSize="24" fill={ink}>{active}</text>
      <text x="140" y="158" textAnchor="middle" fontFamily="var(--mono)" fontSize="8" fill="#8e9a96">{String(idx + 1).padStart(2, "0")} / 24</text>
      {["春","夏","秋","冬"].map((s, i) => {
        const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
        const x = 140 + Math.cos(a) * 140;
        const y = 140 + Math.sin(a) * 140;
        return <text key={s} x={x} y={y + 4} textAnchor="middle" fontFamily="var(--serif)" fontSize="10" fill="rgba(23,25,26,.42)">{s}</text>;
      })}
    </svg>
  );
}

export function DaliMap() {
  const dot = (x: number, y: number, label: string, anchor: "start" | "end" | "middle" = "start") => (
    <g key={label}>
      <circle cx={x} cy={y} r="3.2" fill="#a63a2b" />
      <text x={x + (anchor === "end" ? -8 : anchor === "middle" ? 0 : 8)} y={y + 12} textAnchor={anchor} fontFamily="var(--serif)" fontSize="11" fill="#17191a">{label}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 800 540" width="100%" role="img" aria-label="苍洱席图：三条步行路线">
      <rect width="800" height="540" fill="#f5f4ee" />
      <path d="M20 250 L60 185 L95 232 L130 168 L165 225 L200 160 L235 220 L270 175 L305 230 L340 190 L370 245" fill="none" stroke="#17191a" strokeWidth="1.4" />
      <path d="M20 250 L370 245" fill="none" stroke="#17191a" strokeWidth=".8" opacity=".35" />
      <path d="M500 110 C590 70 715 130 700 245 C690 345 610 440 525 415 C470 400 458 320 480 255 C492 205 480 145 500 110Z" fill="#e7edef" stroke="#1e3a50" strokeWidth="1.6" />
      {[190, 230, 270, 310, 350].map((y, i) => (
        <path key={y} d={"M520 " + y + " Q560 " + (y - 8) + " 600 " + y + " T690 " + y} fill="none" stroke="#1e3a50" strokeWidth=".6" opacity=".45" />
      ))}
      <path d="M390 330 C360 300 330 270 300 240 C280 220 265 200 250 185" fill="none" stroke="#a63a2b" strokeWidth="1.3" strokeDasharray="4 4" />
      <path d="M390 330 C420 290 450 250 480 220 C500 200 515 185 525 175" fill="none" stroke="#2a5341" strokeWidth="1.3" />
      <path d="M390 330 C400 360 420 380 445 395" fill="none" stroke="#1e3a50" strokeWidth="1.3" strokeDasharray="1 4" />
      {dot(390, 330, "古城", "middle")}
      {dot(250, 185, "寂照庵", "end")}
      {dot(300, 240, "感通寺", "end")}
      {dot(525, 175, "喜洲")}
      {dot(575, 145, "周城")}
      {dot(445, 395, "素方舟")}
      {dot(340, 290, "北门市场", "end")}
      <g transform="translate(40 480)">
        <line x1="0" y1="0" x2="64" y2="0" stroke="#17191a" strokeWidth="1" />
        <line x1="0" y1="-4" x2="0" y2="4" stroke="#17191a" />
        <line x1="64" y1="-4" x2="64" y2="4" stroke="#17191a" />
        <text x="0" y="16" fontFamily="var(--mono)" fontSize="8" fill="#8e9a96">步行 10 分钟</text>
      </g>
      <text x="760" y="510" textAnchor="end" fontFamily="var(--mono)" fontSize="8" fill="#8e9a96">测绘 2026-11-28 · 手绘</text>
    </svg>
  );
}

export function PatternBand({ dark = false }: { dark?: boolean }) {
  return (
    <svg viewBox="0 0 1200 16" width="100%" height="16" preserveAspectRatio="none" aria-hidden="true">
      <rect width="1200" height="16" fill={dark ? "#1e3a50" : "transparent"} />
      {Array.from({ length: 60 }).map((_, i) => (
        <path key={i} d={"M" + i * 20 + " 8 q5 -5 10 0 t10 0"} fill="none" stroke={dark ? "rgba(245,244,238,.25)" : "rgba(23,25,26,.22)"} strokeWidth=".8" />
      ))}
    </svg>
  );
}
