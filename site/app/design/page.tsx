import Link from "next/link";

const paper = "#f5f4ee";
const ink = "#17191a";
const wall = "#e6e4da";
const indigo = "#1e3a50";
const moss = "#2a5341";
const cinnabar = "#a63a2b";
const rice = "#bfa05c";
const mist = "#8e9a96";

const palette = [
  ["纸白", "#f5f4ee", "44%", "底色、卡片"],
  ["展墙灰", "#e6e4da", "16%", "分区、禁用"],
  ["墨", "#17191a", "18%", "正文、深柜"],
  ["灰墨", "#4a4e4b", "8%", "次级文字"],
  ["细线", "#c2c0b5", "4%", "1px 分隔"],
  ["靛", "#1e3a50", "6%", "唯一饱和面"],
  ["苍绿", "#2a5341", "2.5%", "当季/通过"],
  ["朱砂", "#a63a2b", "1.2%", "印章/骑缝"],
  ["稻黄", "#bfa05c", "0.3%", "米数/米粒"],
  ["洱灰", "#8e9a96", "余量", "远山/注释"],
];

const rules = [
  ["朱砂 ≤ 1.5%", "超了就是年货；截图取色可验。"],
  ["展签不写形容词", "只写名称、材质、规格、时地、出处。"],
  ["一屏一藏品", "第二件退到 60% 尺寸或 30% 明度。"],
];

const motion = [
  ["翻页", "380ms", "纸 1 声"],
  ["墨晕", "620ms", "无"],
  ["蒸汽", "2.4s 循环", "无"],
  ["盖章", "140 / 90ms", "木闷响"],
  ["落米", "900ms · ≤6 粒", "米落瓷"],
];

export default function DesignPage() {
  return (
    <div style={{ background: paper, color: ink }}>
      <section className="container" style={{ paddingTop: 54, paddingBottom: 30 }}>
        <div className="eyebrow" style={{ color: cinnabar }}>设计规范 · 一座关于节气与一餐的私人博物馆</div>
        <h1 className="h-display" style={{ fontSize: "clamp(42px,6.2vw,72px)", margin: "14px 0 16px" }}>
          六个展柜，<br />一屏一件。
        </h1>
        <p style={{ fontSize: 15, lineHeight: 2, color: "rgba(23,25,26,.66)", maxWidth: 620 }}>
          不做「中国风」，做「藏品感」。中国风是装饰，藏品感是制度：编号、出处、尺寸、留白、不许触摸。
          这一页不是灵感板，是验收标准。
        </p>
      </section>

      <section className="container" style={{ paddingBottom: 44 }}>
        <div className="grid gap-4 md:grid-cols-3">
          {rules.map(([t, d], i) => (
            <div key={t} style={{ borderTop: "1px solid rgba(23,25,26,.18)", paddingTop: 14 }}>
              <div className="mono" style={{ fontSize: 9, color: cinnabar }}>0{i + 1}</div>
              <div className="serif" style={{ fontSize: 21, margin: "6px 0 4px" }}>{t}</div>
              <p style={{ fontSize: 11, lineHeight: 1.9, color: "rgba(23,25,26,.6)", margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: wall, padding: "44px 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: cinnabar }}>色板 · 60 / 30 / 10</div>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))", marginTop: 16 }}>
            {palette.map(([name, hex, area, use]) => (
              <div key={name} style={{ background: "#fbfaf6", border: "1px solid rgba(23,25,26,.12)" }}>
                <div style={{ height: 64, background: hex, borderBottom: "1px solid rgba(23,25,26,.12)" }} />
                <div style={{ padding: "10px 12px" }}>
                  <div className="serif" style={{ fontSize: 14 }}>{name}</div>
                  <div className="mono" style={{ fontSize: 9, color: "rgba(23,25,26,.55)", marginTop: 2 }}>{hex} · {area}</div>
                  <div style={{ fontSize: 9, color: "rgba(23,25,26,.5)", marginTop: 2 }}>{use}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "48px 24px" }}>
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <div className="eyebrow" style={{ color: cinnabar }}>今日展签 · 90 × 54mm</div>
            <div style={{ marginTop: 14, width: "100%", maxWidth: 430, background: "#fbfaf6", border: "1px solid rgba(23,25,26,.18)", padding: "24px 24px 20px" }}>
              <div className="mono" style={{ fontSize: 9, color: "rgba(23,25,26,.5)", letterSpacing: ".14em" }}>20 · 小雪 · 07</div>
              <div style={{ fontSize: 11, color: cinnabar, marginTop: 6 }}>小雪 二候</div>
              <div className="serif" style={{ fontSize: 28, lineHeight: 1.25, marginTop: 4 }}>豌豆尖素面</div>
              <div style={{ fontSize: 11, color: "rgba(23,25,26,.6)", marginTop: 8, lineHeight: 1.7 }}>
                材质 / 豌豆尖 80g · 北豆腐 100g · 手工面<br />
                规格 / 一人份 · 约 620 kcal ±15%<br />
                时地 / 11/30 12:00 · 寂照庵斋堂
              </div>
              <div style={{ fontSize: 12, lineHeight: 1.8, marginTop: 10 }}>
                霜打过的尖才甜；一碗热汤，把当季与钙一起端上来。
              </div>
              <div className="mono" style={{ fontSize: 9, color: mist, marginTop: 10 }}>
                出处 / 成分表 6 版 · 膳食指南 2022
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 14 }}>
                <div className="seal" style={{ width: 48, height: 48, fontSize: 8 }}>小雪<br />二候</div>
                <div style={{ width: 56, height: 56, border: "1px solid rgba(23,25,26,.35)", display: "grid", placeItems: "center", fontFamily: "var(--mono)", fontSize: 8, color: "rgba(23,25,26,.5)" }}>QR 18</div>
              </div>
            </div>
            <p style={{ fontSize: 10, color: "rgba(23,25,26,.55)", marginTop: 12, lineHeight: 1.8 }}>
              字段顺序不可变：编号先于名字。名字最大，出处最小，但必须在。
            </p>
          </div>

          <div>
            <div className="eyebrow" style={{ color: cinnabar }}>字体 · 三种各管一件事</div>
            <div style={{ marginTop: 14, borderTop: "1px solid rgba(23,25,26,.18)" }}>
              {[
                ["标题", "思源宋体 600", "44–72 / 1.15 / -0.005em"],
                ["正文", "思源宋体 400", "15 / 1.85 / 0.01em"],
                ["引文", "仿宋", "15 / 2.0 / 缩进 1.5em"],
                ["展签·名", "思源宋体 600", "20 / 1.3"],
                ["展签·字段", "思源黑体 400", "11 / 1.5 / 0.06em"],
                ["编号·码", "IBM Plex Mono", "10 / 1.4 / 0.14em"],
              ].map(([k, f, s]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr", gap: 10, padding: "10px 0", borderBottom: "1px solid rgba(23,25,26,.1)", fontSize: 11 }}>
                  <span style={{ color: "rgba(23,25,26,.5)" }}>{k}</span>
                  <span className="serif">{f}</span>
                  <span className="mono" style={{ fontSize: 9, color: "rgba(23,25,26,.55)" }}>{s}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: cinnabar, marginTop: 10, lineHeight: 1.8 }}>
              屏幕不用方正宋刻本秀楷（商用需授权）；宋楷只印在合符与集章册扉页。
            </p>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "8px 24px 48px" }}>
        <div className="eyebrow" style={{ color: cinnabar }}>参考 · 实测 8 站，只学结构</div>
        <div className="grid gap-4 md:grid-cols-3" style={{ marginTop: 14 }}>
          {[{"name":"Rijksmuseum","nums":"底 #40474F · 正文 18.4/25.4 · 文物名 23.3/29.7 w700 · 12 栏 / 缝 40","learn":"编号+年代两行小字、40px 大栏距、满幅图","avoid":"商用字体 RijksText、全站深色"},{"name":"故宫数字文物库","nums":"青绿 #6B8E77（对比 3.31）· 卡片 3px · 4 列 256 · 正文 14","learn":"图/名/编号·年代三行一卡；青绿气质压深到 #4F745F（4.78）","avoid":"14px 正文（我们提到 16–17）"},{"name":"Kinfolk","nums":"衬线 20/30 · 标题 50/52 · 30 栏 / 缝 20 · 封面 310×450 上下留 180","learn":"一页一物、极端留白、下划线 offset 4px","avoid":"50px 标题直接给中文"}].map((r) => (
            <div key={r.name} style={{ borderTop: "1px solid rgba(23,25,26,.18)", paddingTop: 12 }}>
              <div className="serif" style={{ fontSize: 18 }}>{r.name}</div>
              <div className="mono" style={{ fontSize: 9, color: "rgba(23,25,26,.55)", lineHeight: 1.8, marginTop: 6 }}>{r.nums}</div>
              <div style={{ fontSize: 11, lineHeight: 1.8, marginTop: 8 }}>学：{r.learn}</div>
              <div style={{ fontSize: 11, lineHeight: 1.8, color: "rgba(23,25,26,.55)" }}>不抄：{r.avoid}</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 10, color: "rgba(23,25,26,.5)", marginTop: 12, lineHeight: 1.8 }}>
          2026-11-28 · 1440×900 · computed style 实测。Google Arts & Culture、The Met、Awwwards SOTD、汉声、梵几不可达，未编造；
          动效六站均无 bounce/spring，hover 只改色。
        </p>
      </section>

      <section style={{ background: indigo, color: paper, padding: "48px 0" }}>
        <div className="container grid gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="eyebrow" style={{ color: "rgba(245,244,238,.55)" }}>合符 · 190 × 88mm</div>
            <h2 className="serif" style={{ fontSize: 30, lineHeight: 1.45, margin: "10px 0 14px" }}>
              「方」在甲，「由」在乙。<br />单看一半，句子不成立。
            </h2>
            <p style={{ fontSize: 12, lineHeight: 1.95, color: "rgba(245,244,238,.72)" }}>
              230g 本色棉纸、单黑 K100 + PANTONE 1805C、0.3mm 压痕 + 半圆缺口手撕、Ø22 骑缝章跨线、QR 18×18 距撕线 8mm。
              破折号骑在撕线上，撕开成两截；合上才读得通——这是虎符「合符后文字才可通读」的现代用法。
            </p>
          </div>
          <div style={{ background: "#efeade", color: ink, display: "grid", gridTemplateColumns: "1fr 1fr", border: "1px solid rgba(245,244,238,.3)" }}>
            <div style={{ padding: 18, borderRight: "1px dashed rgba(23,25,26,.45)" }}>
              <div className="mono" style={{ fontSize: 8, color: "rgba(23,25,26,.5)" }}>符 261130-017 甲 · 方</div>
              <div className="serif" style={{ fontSize: 18, marginTop: 8 }}>寂照庵</div>
              <div style={{ fontSize: 10 }}>豌豆尖素面 · 12:00</div>
              <div style={{ marginTop: 18, textAlign: "right", fontSize: 12 }}>小雪 二候 ——</div>
            </div>
            <div style={{ padding: 18 }}>
              <div className="mono" style={{ fontSize: 8, color: "rgba(23,25,26,.5)" }}>乙 · 由 · 017</div>
              <div style={{ marginTop: 8, fontSize: 12, lineHeight: 1.8 }}>—— 因为霜打过的尖，才甜。</div>
              <div style={{ fontSize: 9, color: "rgba(23,25,26,.55)", marginTop: 4 }}>《随息居饮食谱》</div>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "48px 24px" }}>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="eyebrow" style={{ color: cinnabar }}>二十四节气印 · 28 × 28mm</div>
            <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(8, 1fr)", marginTop: 14 }}>
              {["立春","雨水","惊蛰","春分","清明","谷雨","立夏","小满","芒种","夏至","小暑","大暑","立秋","处暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至","小寒","大寒"].map((s) => (
                <div key={s} style={{ aspectRatio: "1", border: "1px solid " + (["小雪","立冬","霜降"].includes(s) ? "rgba(166,58,43,.6)" : "rgba(23,25,26,.16)"), display: "grid", placeItems: "center", fontFamily: "var(--serif)", fontSize: 9, color: ["小雪","立冬","霜降"].includes(s) ? cinnabar : "rgba(23,25,26,.35)", background: ["小雪","立冬","霜降"].includes(s) ? "rgba(166,58,43,.05)" : "transparent" }}>{s}</div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: "rgba(23,25,26,.55)", marginTop: 10, lineHeight: 1.8 }}>
              白文、2mm 粗边、三行边款；朱砂印泥（非朱磦）；垫毛毡、轻拍三次、落章停两秒。
            </p>
          </div>
          <div>
            <div className="eyebrow" style={{ color: cinnabar }}>动态 · 五种，其余关掉</div>
            <div style={{ marginTop: 14, borderTop: "1px solid rgba(23,25,26,.18)" }}>
              {motion.map(([k, t, s]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr", gap: 10, padding: "10px 0", borderBottom: "1px solid rgba(23,25,26,.1)", fontSize: 11 }}>
                  <span style={{ color: "rgba(23,25,26,.5)" }}>{k}</span>
                  <span className="mono" style={{ fontSize: 9 }}>{t}</span>
                  <span style={{ fontSize: 9, color: "rgba(23,25,26,.55)" }}>{s}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: cinnabar, marginTop: 10, lineHeight: 1.8 }}>
              必须关：视差、轮播、漂浮、光晕、粒子、噪点、hover 3D、loading &gt; 600ms、自动播放声音。
            </p>
          </div>
        </div>
      </section>

      <section style={{ background: wall, padding: "40px 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: cinnabar }}>十不要</div>
          <div className="grid gap-x-8 gap-y-2 md:grid-cols-2" style={{ marginTop: 12, fontSize: 11, lineHeight: 1.9, color: "rgba(23,25,26,.7)" }}>
            {[
              "米黄底 + 烫金边", "祥云/回纹铺满", "AI 毛笔飞白做标题", "满屏盖朱红圆章", "正文竖排",
              "金色渐变按钮", "古琴 BGM + 落花粒子", "卷轴边框 + 宣纸贴图", "低对比莫兰迪灰字", "拿寺院和师父当背景板",
            ].map((x, i) => (
              <div key={x} style={{ display: "flex", gap: 10, borderTop: "1px solid rgba(23,25,26,.12)", paddingTop: 6 }}>
                <span className="mono" style={{ fontSize: 9, color: cinnabar }}>{String(i + 1).padStart(2, "0")}</span>
                <span>{x}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: "34px 24px 70px" }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/shiguang" className="btn btn-primary">回食光</Link>
          <Link href="/seat/new" className="btn">留一席</Link>
          <Link href="/lab" className="btn btn-ghost">赛道实验室</Link>
        </div>
      </section>
    </div>
  );
}
