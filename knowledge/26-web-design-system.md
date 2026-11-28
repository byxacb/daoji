# 26 · Web 设计系统：把「博物馆级」写成 36 小时能落地的 CSS

> 角色：数字设计教授 + 前端艺术指导。对象：/shiguang、/checkin、/seat、/redeem、/lab（不改 site/ 代码，只给规范）。
> 方法：2026-11-28 用 agent-browser 在 1440×900 的 Chrome 下逐站打开，读 computed style（字号/行高/字距/色值/栏宽/gap/圆角/transition），截图核对构图，可复现。
> 诚实声明：计划中的 Google Arts & Culture、The Met、Awwwards SOTD 在本网络 chrome-error 或超时；汉声 hansheng.com.tw 连接超时、hshg.com.tw 域名无响应；梵几 fanji.com DNS 失败。故最终 8 站如下，**未编造任何未测数据**。【已验证】

## 1 八个参考站点：学什么、不抄什么

| 站点 | 实测（1440） | 学什么 | 不抄什么 |
|---|---|---|---|
| **Rijksmuseum**（《夜巡》页） | 底 #40474F、字 #FFF；正文 RijksText 18.4/25.4（1.38）；文物名 23.3/29.7 w700；元数据 14px；12 栏 gap 40/20；3 栏媒体 848+412；圆角 2px；hairline #EAEAEA；ABOUT/DATA 双 tab | 深底 + 文物满幅；「编号+年代」两行小字；40px 大栏距 | RijksText（商用字体）；cookie 弹窗压图；全站深色（食光要纸白） |
| **Cooper Hewitt** | 正文 18/23.4（1.3）；展示体 40/54 w500；15px 出现 68 次；纯白底黑字；链接 98 处全大写；无圆角 | 字号克制（15/18/20/40 四档）；小标签全大写当导航 | 首页视频墙；没有 h2 的极端极简（密度不够） |
| **故宫数字文物库** | 底 #6B8E77 青绿、深墨绿 #2A514D、米色标题；正文雅黑 14/21；meta 12px；卡片 3px 圆角；4 列文物卡约 256px | 青绿底 + 米字；图/名/编号三行一卡；左侧 240px 白卡筛选 | 14px 正文偏小；1000px 胶囊；雅黑做标题 |
| **Kinfolk**（Issue 61） | 衬线正文 20/30（1.5）；标题 50/52、字距 −0.5px；段落 15/20；30 栏 gap 20；首页仅一张 310×450 封面、上下各留 180px+；辅底 #DBDED5 | 一页一个焦点；标题两行就够；下划线离字 4px | 50px 标题直接用于中文（爆行）；商业字体；30 栏 |
| **IGNANT** | Garamond 16/24；h1 48/57.6；h2 40/48；12px 大写标签 206 处；容器 1600；5 栏 1140 | 12px 大写小标签的「编辑部」语气；宽容器 + 5 栏 | Adobe Fonts 订阅字体；拉丁衬线硬配中文 |
| **读库 duku.cn** | 16/24；h1 30/36 w500；容器 1280；3 栏 gap 32；唯一强调色朱红 #CC0033；胶囊 9999px | 全站只留一个强调色；3 栏 32px 间距 | 电商卡片墙；胶囊按钮 |
| **V&A** | Spiller 15/21（1.4）；13px 元数据 79 处；容器 1200；圆角 2px；墨黑 #1D1E20 | 13px 元数据的密度感；1200 容器 + 2px 圆角 | 15px 正文（中文偏小） |
| **苏州博物馆** | 正文 14px；h1 28；墨蓝 #1D262F；朱红 #D40100；圆角 4px；首屏满幅 1440×760 | 墨蓝 + 朱红的双色秩序；满幅图 + 左下竖排编号 | 印章红当正文（对比 2.78）；3D 渲染主视觉（要用真实食物照片） |

**动效实测**（同一探针统计 transition 属性）：Cooper color 0.15s ease-in-out；故宫 opacity 0.3s ease；IGNANT opacity 0.25s + transform 0.25s；V&A border 0.2s ease；苏博 transform 0.5s ease；Kinfolk opacity 0.4/0.5/1.2s，缓动 cubic-bezier(.25,1,.5,1)。结论：hover 只改 color 0.15–0.2s，显影用 opacity 0.25–0.4s，位移 ≤0.5s；**六站均未见 bounce/spring 曲线**【已验证】。

**最值得学的三个**：Rijksmuseum（展签式元数据 + 40px 栏距）、故宫数字文物库（青绿底 + 图/名/编号三行卡）、Kinfolk（一页一物 + 极端留白）。
三条交叉结论【推断】：①顶级站正文集中在 15–20px，中文取 16–17px 最稳；②圆角 0–4px 是共识，胶囊只属于「印章/状态」这类物件；③高级感来自留白比与字号档位少，不来自阴影和动效。

## 2 十条可复用版式规律

1. **一页一物**：首屏只有一个焦点（Kinfolk 一张封面），第二焦点至少下移 1.2 屏。
2. **小字展签**：label:value 两列，label 固定 84px、13px、字距 .06em、色 #5E6B62；value 13px/1.5，数字等宽。
3. **两种字体而非四种**：衬线只给标题与引文，其余一套无衬线，靠 400/600 字重分层（Rijks 同族 700 做标题）。
4. **图满 bleed、字不出血**：图贴视口左缘，正文守 30–36 字/行（640–700px＝34em）。
5. **编号不可变**：食光 SG-2601、符 FU-0007、摊 A-03；11–13px 等宽、字距 .08em，永远在标题上方 8px。
6. **hairline 代替卡片**：1px #E3DED0，禁止投影；只有「符/凭证」允许 inset 9px 的双线内框。
7. **留白即层级**：区块间距 ≥ 2× 内部间距（桌面 128 / 内部 24–40）。
8. **网格 12 栏**：1440 下容器 1280、栏 84.7、缝 24；390 下 4 栏、边距 20、缝 12。
9. **字号档位 ≤ 6**：display / h1 / h2 / body / meta / micro。
10. **动效只留两处**：hover 只改 color 150ms、显影 opacity 300ms、盖章 240ms、两半合符 420ms；不位移不放大。

## 3 Design tokens（CSS 变量 + Tailwind v4 @theme）

**为什么是纸白 + 墨 + 朱 + 青**：三种材质决定三色——宣纸（底）、木刻墨（字）、印章朱（不可逆事件：核销/已合/落章）；青只做季节与地图的水土色。所以**红色不许做链接、不许做标签**，它一出现就意味着「这件事发生了」。

原则：**不动现有品牌色**（ink/ink-soft/jade/cinnabar 四档文字色均过 AA；gold 2.80 只配装饰，改色会连带重做截图与打印样张），只补 4 个缺口：卡面、青瓷、可用作文字的金、实心 hairline。新增 rice #8A6528（4.81）专供文字金。

~~~
@import "tailwindcss";

@theme {
  /* 纸·墨·苍山·朱·稻·青瓷（比值实测于 #F7F4EB） */
  --color-paper: #f7f4eb;      /* 沿用 */
  --color-paper-2: #fcfaf4;    /* 新增：卡面 */
  --color-ink: #1b2a23;        /* 13.62 */
  --color-ink-soft: #5e6b62;   /* 5.08 */
  --color-line: #e3ded0;       /* 1.22 仅 hairline（替代 rgba） */
  --color-jade: #1e5b43;       /* 7.25 */
  --color-jade-deep: #143d2d;  /* 11.00 */
  --color-cinnabar: #b23a2e;   /* 5.40 印章/核销 */
  --color-rice: #8a6528;       /* 4.81 新增：文字金 */
  --color-gold: #b98b3e;       /* 2.80 仅装饰/≥24px */
  --color-celadon: #4f745f;    /* 4.78 新增：借故宫青绿 #6B8E77(3.31) 压深 */

  --font-serif: "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif;
  --font-sans: "Noto Sans SC", "PingFang SC", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  --text-micro: 11px;  --text-micro--line-height: 1.45;  --text-micro--letter-spacing: .08em;
  --text-meta: 13px;   --text-meta--line-height: 1.5;
  --text-body: clamp(16px, 1.2vw, 17px); --text-body--line-height: 1.75;
  --text-h2: clamp(20px, 1.8vw, 28px);   --text-h2--line-height: 1.3;
  --text-h1: clamp(26px, 3.2vw, 44px);   --text-h1--line-height: 1.12;
  --text-display: clamp(34px, 6vw, 84px); --text-display--line-height: .96;

  --radius-card: 2px;
  --radius-field: 4px;

  --duration-hover: 150ms;
  --duration-reveal: 300ms;
  --duration-seal: 240ms;
  --duration-half: 420ms;
  --ease-quiet: cubic-bezier(.2, .7, .2, 1);
  --ease-reveal: cubic-bezier(.16, 1, .3, 1);
  --animate-reveal: reveal var(--duration-reveal) var(--ease-reveal) both;
  @keyframes reveal { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
}

@layer base {
  :root { --page: 1280px; --gutter: 24px; --section: clamp(64px, 9vw, 128px); --measure: 34em; }
  html { background: var(--color-paper); color: var(--color-ink); }
  body { font-family: var(--font-sans); font-size: var(--text-body); line-height: 1.75; }
  h1, h2, .serif { font-family: var(--font-serif); font-weight: 600; letter-spacing: -.01em; }
  .eyebrow { font: 500 11px/1.45 var(--font-mono); letter-spacing: .08em; color: var(--color-ink-soft); }
  .rule { border-top: 1px solid var(--color-line); }
  :focus-visible { outline: 2px solid var(--color-jade); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
  }
}
~~~

两档落点（clamp 实算）：

| token | 1440 | 390 |
|---|---|---|
| display | 84 / 81 | 34 / 34 |
| h1 | 44 / 49 | 26 / 29 |
| h2 | 26 / 34 | 20 / 26 |
| body | 17 / 30 | 16 / 28 |
| meta / micro | 13 / 19.5，11 | 同左 |
| 容器·栏·缝 | 1280·84.7·24 | 350·78.5·12 |
| 区块间距 | 128 | 64 |

用法：class="text-display font-serif"、class="text-meta text-ink-soft"、class="rounded-[var(--radius-card)] border border-line"。**禁用** shadow-*、rounded-full（除印章/圆点）、text-xl 等默认档位。阴影全站为 0，唯一例外是核销弹层 `0 24px 48px -32px rgba(27,42,35,.45)`。迁移映射：.card 20px→2px；.btn 999px→4px；.tag→2px；.seal 保留 50%。组件尺寸：按钮高 44（移动）/40（桌面）、内距 0 20、1px 描边；印章 92px 圆、2px 双圈、rotate(−9deg)、cinnabar 62%；来源角标 [S3] 11px mono、1px 描边、padding 2px 4px；6 位码每格 44×52、gap 8、4px 圆角、24px 等宽。

## 4 五个页面的布局（1440 / 390）

**A 今日展签 /shiguang**：容器 1280（左右各 80）、12 栏 84.7、缝 24。图占 1–7 栏并出血到视口左缘 = 817×1021（4:5）；签占 8–12 栏、宽 519、上距 96，签内 label 84px。
~~~
┌──────────────────────────────┬──────────────┐
│  [SG-2601]  小雪 · 二候       │ 编号 13 mono │
│   豌豆尖豆腐汤 34/1.2 serif   │              │
│  ────────── 1px ──────────── │ 展签表        │
│  主料  豌豆尖 80g / 北豆腐100g│ label 84px   │
│  产地  北门市场 · 11-28 采集  │ value 13     │
│  理由  ①当季 ②钙 ③霜后甜      │ 17/1.75 ×3   │
│  [S3][S7] 来源 · 非医疗建议   │ 11 micro     │
└──────────────────────────────┴──────────────┘
~~~
移动 390：图 390×487 满幅，签 padding 20，节气 34、菜名 26，label 72px，底部按钮 60px + safe-area。展签文案提示词三条硬约束：只从候选白名单选；不得输出数字（数值由 estimate() 注入）；每条理由带 [Sx]，无引用即删。

**B 节气厅**：左 200px sticky 24 节气竖列（当前项 2px 墨线 + serif 28），右 8 栏 845：节气名 84 serif → 三候 3 列各 260（micro 标签）→ 当季食材 chips 32px 高（2px 圆角、1px 描边）→ 满幅图 1280×640 → 72 候刻度尺（1280/72＝17.8px 一格，已过候 jade、未到 line）。移动：顶部 44px 横向节气 rail + 单列，三候竖排。

**C 食材厅**：筛选条 44px sticky（无胶囊，2px 下划线示选中）；桌面 6 列 196.7px、gap 20，图 196.7×246（4:5），名 17 serif + 拉丁名 11 mono + 当季点 6px；移动 2 列 165px。空态只写「未收录」，不给近似食材。

**D 合符 /seat**：桌面符 420×594（A5 竖）居中偏左，右 400px 说明栏（步骤行高 24）；撕线 1px dashed rgba(178,58,46,.32)；骑缝章 64px 圆跨线；编号 13 mono 右上；「方」5 行（菜/时/地/人数/席规），「由」4 行 + 二维码 120px。移动符 350×495，说明折叠。打印 A4 2-up，单张 90×128mm，出血 3mm。

**E 地图 /map**：桌面左 8 栏手绘 SVG 845×634（4:3），右 4 栏清单 411（行高 64、hairline 分隔、素级用文字）；点位 28px 圆 + 1px 圈 + 编号，hover 只换描边。移动：图 390×420 + 可拖底部 sheet 260，点位热区 44×44。

## 5 可访问性（可验收）

- **对比度**：ink 13.62、ink-soft 5.08、jade 7.25、朱 5.40、rice 4.81、celadon 4.78 均 ≥4.5；**gold 2.80 只许 ≥24px 或装饰**；hairline 1.22 不得承载信息。
- **字号**：正文 16–17px（clamp 下限即 16）；展签 ≥13px；micro ≥11px 且不承载唯一信息。
- **状态不靠色**：素级写「纯素/蛋奶/含五辛/含猪油/含骨汤」；售罄加删除线；点位同时有编号。
- **键盘**：首个可聚焦元素是跳转链接；合符 A/B 两半各自入 tab 序，Enter 盖章；6 位码整体一个 label；焦点环 2px jade + offset 2px。
- **减动效**：reduced-motion 下只保留一次 opacity 300ms 淡入，位移与循环动画归零；不做滚动劫持与视差。
- **打印**：A4、14mm 边距、隐藏导航与按钮、黑字白底、合符 2-up、二维码 ≥18mm；@page 已就位，需补 .no-print 白名单。

**上线前 8 条自检**：①1440 正文 17/30、行长 30–36 字 ②390 无横向滚动、热区 ≥44 ③文字对比 ≥4.5 ④图有 alt（菜名+地点+日期）⑤纯键盘走完 5 页主任务 ⑥减动效下无位移 ⑦A4 打印两联对得上骑缝章 ⑧断网不白屏。

## 6 「扒源码」的边界与替代

只取可观测 tokens 与结构（字号、行高、栏宽、色值、间距节奏），写进本文档当参数；不下载图片与字体文件，不复制成段 HTML/CSS/JS，不做像素级复刻。字体替代：Noto Serif SC / Source Han Serif SC（SIL OFL）、Noto Sans SC、IBM Plex Mono、霞鹜文楷（OFL，仅引文，需子集化）。图像替代：Rijksmuseum 与 The Met 的 Public Domain / Open Access 图（单件状态需核【待确认】）、USDA 与 WHO 公共数据自绘图表、现场自拍且取得口头授权的食物照（清单见 19 号）、自绘白描 SVG。故宫数字文物库图像未见开放许可声明，只可参考构图、不可转载【待确认】。白族扎染纹样、寺院照片、师傅肖像：未获授权不使用【待确认】。中文 webfont 全量 5–8MB，标题子集 ≤120 字、正文用系统宋体兜底【推断】。

## 7 半天落地顺序

① 把 §3 贴进 globals.css（不动组件）→ ② 改 .card/.btn/.tag 三个圆角、去掉 .promise-card:hover 位移 → ③ 做 A 页展签（复用 food.json，只加 label/value 表）→ ④ 做 D 页合符排版，先验打印 → ⑤ 再谈 B/C/E。风险：圆角改小会让现有页面「变硬」，须同时把 section 间距 76 提到 96–128 才不显局促【推断】；打印纸与骑缝章位置需实机试一次【待确认】。
