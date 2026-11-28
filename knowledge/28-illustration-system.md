# 28 · 插画系统：一页本草，半张符

> 角色：插画导演＋视觉资产工程师｜2026-11-28｜配套 18–24
> 主张：**「食光」的图不是配图，是能撕、能盖、能印的物件。** 全套四色——纸、墨、朱、靛；一切从「一页本草 + 半张符」长出来。
> 与页面同源：`/shiguang` 已用纸 #F6F1E4、墨 #2B2118、赭 #A34A2A、苔绿 #4F6B3A、金 #C9A24A【已验证·site/app/shiguang/page.tsx】。本系统只做减法：金退为点缀，绿退为汁绿，**靛进场**。

**三条禁令**：① 不画背景（无远山、无云）② 不用渐变（渐变是塑料感第一来源）③ 不请模型写汉字（字全后期排）。

## 1 插画风格

### 1.1 五个来源，各只取一样

| 来源 | 取 | 不取 |
|---|---|---|
| 宋人小品（《果熟来禽图》26.9×27.2cm，林椿，南宋，故宫）【已验证】 | 折枝、大片空、物理光不画影 | 工笔的密与艳 |
| 本草图谱（《植物名实图考》1848 刻本）【已验证·公有领域】 | 标本式全株：根茎叶花果同框、引线标注 | 博物画的写实渲染 |
| 民间木刻（大理甲马/纸马）【已验证·存在，名录级别待确认】 | 刀：方折、粗线、套色错位、榜题框 | 神像、符咒、宗教图像 |
| 白族扎染（周城，国家级非遗「绞缬」）【已验证·中国非遗网】 | 靛的两级 + 防染白晕 | 蝴蝶/梅花纹样的直接搬运 |
| 鱼符/虎符（杜虎符：右在君，左在杜）【已验证】 | 咬合：凸凹、子母口、骑缝 | 鱼形虎形的具象外壳 |

### 1.2 交付参数

| 项 | 规格 |
|---|---|
| 线 | 主 0.35mm、次 0.20mm；断笔处留 0.5mm 缺口；钉头鼠尾，**不等宽** |
| 白 | 留白 ≥45%；主体占 38–55%；偏左或偏上，至少一角出画 |
| 色 | 墨 #2B2118｜朱 #A34A2A｜靛 #2F4858｜汁绿 #6E7F4B｜纸 #F6F1E4（每图 ≤3 色） |
| 套色 | 色块离线稿 0.5–1.0mm（**故意错版**）；或形内缩 0.3mm（漏白） |
| 纸 | 纤维噪点 6–10%，单层，只压纸色不压墨 |
| 字 | 思源宋体 SemiBold（SIL OFL 可商用），竖排，字距 +0.08em；数字 IBM Plex Mono |
| 底线 | 线 ≥0.15mm；反白字 ≥6pt；章内笔画 ≥0.3mm；CMYK + 1 专色朱 |

### 1.3 五个「像」

1. 像《植物名实图考》撕下的一页：单株偏左，右下落款，页脚一行小字。
2. 像宋人册页的一枝：从画边斜切，三片叶、一个果。
3. 像一张印坏的甲马：墨粗、朱偏半毫米、纸边起毛。
4. 像扎染晾在竹竿上的背面：靛分两级，边上留一圈白。
5. 像盖在户口本上的章：朱不匀、有飞白、缺一角。

### 1.4 五个「不像」

1. 不像国潮：红金渐变、祥云、烫金、书法大字。
2. 不像 Midjourney：体积光、粒子、雾、超细节。
3. 不像景区地图：等距视角、圆角、每栋房都画窗。
4. 不像工笔重彩：石青石绿、金线、满构图。
5. 不像扁平图标：等宽描边、圆头端点、纯色块。

**验收三条**：缩到 24mm 还认得出；放大到 A3 线不虚；黑白打印仍能读。

## 2 24 节气印章

### 2.1 规则

- **印面 24×24mm**（章体 30×30 木柄），内缩 1.2mm 起框。
- **边框·边款**：印面边框按季——春＝双细线（0.25+0.25，间距 0.8）｜夏＝单粗线 1.4｜秋＝断线（2 实 1 断）｜冬＝只留四角 L（每边 4mm），四季可分，**不改色**；章体右侧竖刻边款「食光·小雪·丙午」，2mm 楷体，深 0.4mm，不刻个人名。
- **字**：节气两字，竖排，字高 7mm，靠右，距边 4mm；宋体，不用篆隶。
- **纹样**：一条不断笔的线，占左下 12×10mm，≤3 个转折，线宽 0.6mm；取三候之一，画物候不画神。
- **朱**：#A34A2A；叠印两次至 #8E3A22；边缘 0.2mm 缺 + 10% 噪点（印泥不匀）。
- **盖章位**：卡右下，距边 8mm，旋转 −3°~+2°（固定 seed）；不压正文；骑缝章圆心落在撕线上；打卡 24 宫格每格 20×20mm。

### 2.2 三例

- **小雪**（冬框·四角 L）：右列「小雪」；左下一条自 (5,19) 向左上弯到 (9,14) 的线，末端 2mm 分叉——被雪压住的豌豆尖；下边框中点留 1mm 缺口。
- **冬至**（冬框）：白文，「冬至」反白居中偏右；纹样 Ø8mm 圆（日）＋其下 2mm 一条 12mm 横线（全年最短的影）；线下三条 3mm 短竖＝数九第一画，每九天添一笔。
- **立春**（春框·双线）：右列「立春」；左下一条 45° 斜线（破冰）＋一尾三折线小鱼（三候「鱼陟负冰」），鱼不点睛。

## 3 十二个当季食材

**公式**：主体＋构图＋一个色＋锁死尾部。尾部不动才成套。每条可直接粘进 Pollinations / Gemini；`--no` 段仅供本地 SD。

1. **豌豆尖**｜两根叶一根卷须，从画左切入。
`pea-shoot sprig with two leaves and one curling tendril, entering from the left edge, fine 0.3mm ink outline, one flat jade wash (#6E7F4B) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, clutter`

2. **紫萝卜**｜整根斜放，断口露紫心，旁边一枚切片。
`whole purple carrot laid diagonally from the top right, root tip snapped to show the violet core, one cut coin beside it, fine 0.3mm ink outline, one flat muted plum wash (#6B3B5A) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, soil`

3. **青蚕豆**｜剖开的荚，三粒豆，内壁带绒。
`one opened fava pod with three beans and pale velvet inside, lying at the lower third, fine 0.3mm ink outline, one flat celadon wash (#7C8F6E) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, pot`

4. **儿菜**｜母茎抱八个儿，立在中偏左。
`one mustard mother-stem holding eight baby heads, standing just left of center, fine 0.3mm ink outline, one flat celadon wash (#7C8F6E) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, basket`

5. **莲藕**｜一节藕，七孔，拉出三厘米藕丝。
`one cut lotus-root segment with seven holes, a three-centimetre silk thread drawn from it, fine 0.3mm ink outline, one flat off-white wash with pale ochre (#C8B48A) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, water`

6. **山药**｜纵置，皮剥一半，断面挂一滴黏。
`one Chinese yam standing vertical, bark half peeled, a single drop of mucilage at the broken end, fine 0.3mm ink outline, one flat raw-umber wash (#8A6A4B) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, soil`

7. **苦荞**｜一枝，三角籽三朵小花，向右倾。
`tartary buckwheat sprig leaning right, triangular seeds and three small flowers, fine 0.3mm ink outline, one flat rust wash (#9B5A3C) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, field`

8. **核桃**｜一整一半，半个露出仁。
`one whole walnut and one cracked half showing the kernel, side by side low in frame, fine 0.3mm ink outline, one flat warm ochre wash (#A9834F) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, scattered shells`

9. **木耳**｜三片，皱边，一片撕开，聚在左上。
`three wood-ear mushrooms with ruffled edges, one torn, clustered at the upper left, fine 0.3mm ink outline, one flat deep-umber wash (#4A3A30) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, tree`

10. **白菜**｜半棵，切面见筋，立在中偏右。
`half a napa cabbage standing center-right, cut face showing veins, fine 0.3mm ink outline, one flat pale-jade wash (#8FA07A) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, basket`

11. **豆腐**｜一方，缺一角，脚下一线水。
`one tofu cube with a broken corner and a thin water line at its base, centered low, fine 0.3mm ink outline, one flat warm-grey plane (#B7B0A2) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, bowl`

12. **香菇**｜一朵，伞面开纹，见菌褶，斜十五度。
`one shiitake tilted fifteen degrees, cracked cap and visible gills, fine 0.3mm ink outline, one flat sepia wash (#7A5B42) offset 1mm, warm #F6F1E4 paper, north light, no shadow, Song album leaf, Qing woodblock plate, flat matte print --no gradient, gloss, 3d, shadow, text, watermark, forest`

## 4 合符纹样

**成品 148×70mm**，中缝撕线，两联各 74×70；出血 3mm；250g 棉纸或牛皮；墨＋专色朱。

- **正面·方**：A 联右起竖排「小雪·豌豆尖素面／十一月三十日 午／寂照庵·苍山下／第 3 席」；B 联同版式，只留编号末三位与一片空——留给对方写。中缝 2mm 甲马式断线边饰，1.2mm 线，四角断口。
- **背面·由**：三段「为什么是这道菜／今天／我」＋两条出处＋15×15mm 二维码＋一行小字「两半对上才生效」。
- **骑缝章**：Ø18mm，圆心压撕线；预印 30% 浅朱，现场再盖一次实朱；撕开后各持半章，毛边对得上才算合。
- **咬合（鱼符/虎符的现代简化）**：不做鱼形。左联右缘一个 Ø6mm 凸半圆＋一个 4×3mm 方榫，右联对应凹，容差 0.5mm，撕线穿过榫心；榫旁 0.3mm 单线刻三位编号。
- **印刷标注**：文字 K100；朱走专色不转四色；撕线 0.25pt 虚线＋齿孔 1.5mm 节距；编号/姓名走可变数据；二维码 ≥12mm；正面无价格、无条码。

## 5 苍洱席图

- **画幅** A2 竖 420×594mm（网页 1600×2263）。上 1/3 苍山、中 1/3 洱海、下 1/3 城村路线；不画边框，纸就是边。
- **山**：一条 0.8mm 主轮廓；十九峰＝十九个 2mm 折角；不画皴、不画雪；3000m 以上加一条 0.2mm 等高线。
- **湖**：留纸白；三条 0.3mm 弧线（间距 12mm）；岸线 0.5mm，留三处 1mm 缺口。
- **城/村**：古城 24×24mm 方框＋十字街；喜洲 12×12mm 方；村＝Ø3mm 实心点；名竖排 8pt，距点 2mm。
- **路线**：0.5mm 虚线（2 实 2 空）；苍山线靛、古城线墨、洱海线汁绿；起终点 Ø5mm 双环；每 30 分钟步行＝线上一个 2mm 短横。
- **地点章**：Ø12mm，内刻地点首字（宋体）；章下 6pt 名＋素级符号 ○纯素 ◐蛋奶 ●含五辛/猪油；寺院章只刻地名，不刻佛像。
- **标注**：左上竖排「上为苍山」＋0.5mm 箭头（不画指北针）；左下 7pt「示意图·非比例尺·采集 2026-11-28」；右下 70×50mm 图例，六行 6pt。
- **手绘纪律**：线不闭合（留 1mm 口）；每 100mm 允许 0.5mm 抖；不用尺。

## 6 AI 出图

**结论：AI 只出构图草稿，成品一律矢量重描或公共领域重排。**

| 工具 | 能到 | 不能到 | 用在哪 |
|---|---|---|---|
| Pollinations 免费 | 768² 面积上限、JPEG、角标水印、同 IP 45s/张【已验证·APIDOCS】 | 印刷、去水印、真负词 | 12 食材×3 版草图 |
| Gemini 3 Pro Image（OpenRouter `google/gemini-3-pro-image-preview`，1K/2K/4K）【已验证·skill 文档】 | 2K≈A4/200dpi，构图强 | 汉字仍不可信 | 地图、合符底稿 |
| 本地 Flux + ControlNet lineart | 风格锁死、可真负词 | 36h 一人搭不起来【推断】 | 有环境才用 |

- **尺寸换算**：4:5 在 Pollinations 只到 **686×858**（面积 ≤768²）；1:1 为 768×768；A2 比例 645×912。
- **去塑料感**：删掉 cinematic、8k、hyperdetailed、volumetric；换成 flat、matte、letterpress、ink on paper、no shadow。
- **去过度细节**：写死数量（two leaves／seven holes），写死「≤40 strokes」。
- **防乱码**：prompt 写 no text；汉字全部 HTML/SVG 排；非要图内字，≤3 字，准备返工。
- **负词真相**：Pollinations 无 negative 参数，`--no` 基本被忽略；Gemini 也只有正向描述。真负词只有本地 SD 有【已验证·APIDOCS 无该字段】。
- **失败替代**：① SVG 重描，10 分钟/张 ② 公共领域：《植物名实图考》1848（Commons/Wikisource djvu）、《本草纲目》金陵本、Met Open Access（CC0）③ 实拍阈值化：`magick in.jpg -colorspace Gray -contrast-stretch 2%x2% -threshold 55% out.png`。
- **纸纹与错版**（可直接贴）：

```css
.plate{position:relative;background:#F6F1E4}
.plate .wash{position:absolute;inset:0;mix-blend-mode:multiply;opacity:.78;transform:translate(.7px,-.5px)}
.plate .grain{position:absolute;inset:0;opacity:.07;pointer-events:none;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/></filter><rect width='140' height='140' filter='url(%23n)'/></svg>")}
```

## 7 资产清单

| 类 | 数量 | 尺寸 | 格式 | 命名 |
|---|---|---|---|---|
| 节气章 | 24 | 24×24mm；600dpi 交 1024 | SVG+PNG 透明 | sg-seal-xiaoxue-v1 |
| 食材 | 12 | 网 1200×1500；印 A5 300dpi | SVG+PNG+PDF | sg-ing-pea-shoot-v1 |
| 席图 | 1 | A2 420×594 | SVG+PDF | sg-map-canger-v1 |
| 合符 | 2 面 | 148×70mm | PDF | sg-hefu-a-v1 |
| 地点章 | 6 | Ø12mm | SVG | sg-place-jizhao-v1 |
| 边饰 | 4 | 10×160mm | SVG | sg-border-01 |
| 卡面 | 3 | 105×148mm | PDF | sg-card-xiaoxue-v1 |
| 纸纹 | 1 | 512 平铺 | PNG | sg-tex-paper |

**合计 51 个文件**；先做 12 张：3 章（小雪/冬至/立春）＋3 食材（豌豆尖/紫萝卜/豆腐）＋席图 1＋合符 2＋卡面 3。
**命名**：`sg-{类}-{主题}-{尺寸}-v{n}.{ext}`，全小写连字符，不放中文、不放日期。

**版权**：
- 自绘 CC BY-SA 4.0，署名「食光·合符 2026」；字体只思源宋体/黑体（OFL），方正/汉仪需授权。
- 公共领域扫描标来源与「PD」；Met 用 CC0；故宫名画记图有使用限制，只参考不作素材【待确认】。
- 甲马/扎染：风格不侵权，传承人具体作品侵权；不 1:1 复制，不画神像、佛像、师父。
- AI 图：2025-09-01 起《人工智能生成合成内容标识办法》要求显式或隐式标识【已验证·网信办】；成品若含 AI 直出，页脚标「AI 辅助草图，人工重绘」。

## 8 待确认

- 甲马名录级别与传承人授权；洱源紫萝卜、海西藕、漾濞核桃产地待复核。
- Pollinations 付费 key 是否解除 768 面积上限【待确认】。
- 专色朱 #A34A2A 在未漂白棉纸上偏暗，打样试 +5% Y【推断】。
- 寺院只出地点章，无价格、收款、佛像——与 24 号文一致。
