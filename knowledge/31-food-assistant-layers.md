# 31 · 食养助手：知识库、模型分层、提示词与实物图

> 目标：把「24 节气食养助手」做成可解释、可换日期、可换季节、有实物图的产品，而不是一句推荐。
> 现状：24 节气 / 60 食材 / 32 道菜 / 13 张实物图；每天一道主菜 + 两道备选；今天真实天气，其他日期季节常年。

## 1 知识库在哪里

- 结构化数据：site/data/food.json
  - meta：地点/天气兜底
  - terms：24 个节气（start/end/hou/line/ingredients）
  - ingredients：60 样（season/local/per100g/allergens/avoid；含 betaCarotene/potassium）
  - recipes：30 道（term/items 克数/steps/culture/refs）
  - refs：CFCT6、GUIDE2022、DRI2023、DALIZZ、GI
- 读取与筛选：site/lib/food.ts（termFor / daily / estimate / blocked）
- 解释层：site/lib/why.ts（四步：节气/气候/营养/这一口）
- 天气：site/lib/weather.ts（Open-Meteo 实时；失败或非当天用季节常年）
- 图片与版权：site/data/images.json（13 张 Wikimedia Commons 实物图，含 license/artist/source）
- 研究底稿：knowledge/18-food-knowledge-base.md（证据层/黑名单/来源）
- LLM 设计：knowledge/27-why-today-llm.md

## 2 七层，不是一句 prompt

1. 日期 → 节气：24 个节气按 start/end 查；跨年回退 ±1 年。
2. 天气：当天 Open-Meteo；其他日期按月给季节常年（春 8–20/50%，夏 17–26/75%，秋 11–22/65%，冬 4–17/33%）。
3. 硬过滤：忌口/过敏原/五辛/大豆/坚果/麸质；当季 gate（同季节优先，少于 6 道再放开）。
4. 打分：食材当季 ×3、本地 ×2、节气食材 ×4、同节气 ×2、目标营养密度 ×1.5。
5. 模型：只从 3 道候选里写 note 与 why；不改菜、不写数字、不写功效。
6. 数字：kcal/蛋白/纤维/钙/铁/VC 全部由 per100g × 克数计算（±15%）。
7. 图片：真实食材图 + 节气章 + 来源；AI 图只做示意图，不冒充实物。

## 3 提示词（LLM）

### System

你是「食光」的节气食养编辑，不是医生，也不是营养师。
只根据用户给出的事实写作；不得添加事实、数字、克数、卡路里或疗效。
输出必须是 JSON：
{"note":"60–90字","dishes":[{"id":"r1","why":"30–45字","ref":"CFCT6"}]}
note 说清「节气 + 气候 + 当季 + 缺口」；why 只写「为什么是这道菜」。
每个 why 必须带 ref，ref 只能从 allowed_refs 里选。
禁用词：治疗、调理、排毒、提升免疫、抗癌、降三高、进补、体质、湿气、上火。
不要编造餐厅、价格、产地；不要写“最好/第一”。

### User

事实：
- term: 小雪；hou: 虹藏不见/天气上升地气下降/闭塞而成冬
- weather: 大理·下关 9–17℃ 湿度 41%
- dishes: r2 青蚕豆洋芋焖饭（青蚕豆/洋芋/小米）；r1 豌豆尖豆腐汤（豌豆尖/北豆腐）；r3 白萝卜炖香菇（白萝卜/香菇）
- allowed_refs: CFCT6, GUIDE2022, DRI2023
- culture_only: 小雪腌菜（只做文化，不做功效）
请按 JSON 输出。

### Few-shot（可选，放在 system 后）

输入：小暑 17–26℃ 湿度 75%，r20 冬瓜薏米汤。
输出：{"note":"小暑温风至，湿度高、温差大；出汗多，钾、水分与维 C 容易不足，汤水更合。","dishes":[{"id":"r20","why":"冬瓜连皮、薏米慢煮，一碗汤补水分与钾。","ref":"GUIDE2022"}]}

## 4 校验与降级

- JSON 解析失败 → 重试 openai-fast → 模板。
- note < 40 字或 why < 15 字 → 模板。
- why 出现数字/功效词 → 丢弃该句，用确定性 why。
- ref 不在 allowed_refs → 丢弃该 ref，保留 why 但标“未注明”。
- 免费端点约 1 次/45 秒/IP；缓存 key = date|avoid|goal；失败不空页。

## 5 实物图：先真，后 AI

- 已选 13 张 Wikimedia Commons 实物图：豌豆尖、蚕豆、白萝卜、香菇、豆腐、莲藕、春笋、番茄、苦瓜、芋头、板栗、南瓜、胡萝卜。
- 每张存 license/artist/source；卡片显示“食材图 · 标题 · 协议 · 作者”，不把食材图说成成品图。
- 统一版式：4:3 裁切、左上节气章、固定纸白底、少量留白；不磨皮、不 AI 增香。
- 还缺：山药、菠菜、白菜、梨、土豆、茄子、冬瓜、黄瓜、绿豆、红薯、百合、荸荠的实物图；最好现场拍。
- AI 图只做“示意图”，必须标“示意图”，不得用于菜单/封面冒充实物。

## 6 生图提示词（只做补充/示意图）

风格：overhead still life, one ceramic bowl, cool white paper background #F5F4EE, soft north window light, 50mm, f/2.8, natural color, no text, no people, no chopsticks crossing, one seasonal prop (pea shoot / chestnut branch / bamboo leaf), 45% negative space.
负词：plastic, HDR, oversaturated, fake steam, floating ingredients, gold, calligraphy, watermark, text, hands, restaurant logo, beige filter.
节气结合：小雪用霜叶/豌豆尖；春分用香椿芽；夏至用荷叶；秋分用板栗/桂花。道具必须是真食材，不摆假花。

## 7 下一步

1. 补 12 张缺失食材图（现场拍或继续 Wikimedia）。
2. 菜品从 30 道扩到 48 道（每个节气 2 道），仍按季节 gate。
3. 把 LLM 的 ref 显示到卡片（小字），让“有出处”可见。
4. 加“过去日期用历史天气”接口（Open-Meteo Archive），未来 16 天用预报。
