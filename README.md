# 食光 · 苍洱素行

> 第二届数智乡建黑客松（大理站）· 赛道 03 文创文旅 · 素食文化与创新文旅
> 24 节气食养助手 + 三条大理素食路线 + 一席/互助。不是又一个 App，是一张可以走的席图。

## 一句话

大理的冬天，是从一碗豌豆尖开始的。食光告诉你今天吃什么、为什么、去哪买；再给你三条路线，走进寺院斋堂、素菜馆和菜市场。

## 现在能跑

- **/today**：24 节气食养助手。选日期、目标（补钙/补铁/高纤维/高蛋白/低脂）、忌口（花生/坚果/大豆/五辛/蛋奶/麸质）→ 一道主菜 + 两道备选 + 推理链（节气→身体→缺口→食材→这一道）+ 实物食材图 + 营养 + 做法 + 来源。今天天气走 Open-Meteo，其他日期用季节常年值并标注。
- **/map**：苍洱席图。8 个真实地点、3 条路线；点地点看地址/时间/价格，点路线看一天。
- **/route**：古城半日 198 / 苍山一日 398 / 喜洲两日 1280；每条有时间轴、含/不含、文化、吃、礼仪。
- **/guide/[id]**：北门市场、无相颂、寂照庵各 90 秒导览稿，可朗读；有出处、有礼仪。
- **/seat/new**：一席/留席。两半 A/B、同桌码、到店核销；路线页可带入地点/菜名。
- **/checkin**：一天一章；连续 7 天领节点奖励码（一码一次，不发米）。
- **/help**：互助。发需求 → 接单 → 双方确认完成；人情 0 米。
- **/market**：稻季承诺市集（收成/房间/课程），保留为支付与凭证底座。

## 技术

知识库在 `site/data/food.json`（24 节气 / 60 食材 / 32 菜 / 5 来源）；图片在 `site/data/images.json`（13 张 Wikimedia Commons 实物图，含 license/作者/原页）。提示词分层见 [knowledge/32-prompt-library.md](knowledge/32-prompt-library.md)。

Next.js 16（App Router）+ React 19 + Tailwind v4 + node:sqlite。Semi OAuth 2.0 + PKCE(S256) 与 Rice 支付都是真实适配器；没有凭证时自动演示身份/演示收银台。Ed25519 签名凭证、订单幂等、同桌码核销。LLM 用 Pollinations（免费端点约 1 次/45 秒，失败走模板）；天气用 Open-Meteo（失败走季节常年）。

## 快速开始

```bash
cd site
pnpm install
pnpm dev        # http://localhost:3000
```

无 env 也能跑：Semi/Rice 落演示适配器。真实凭证见 `site/.env.example` 与 [docs/CREDENTIALS.md](docs/CREDENTIALS.md)。

## 5 分钟演示

见 [docs/DEMO-SCRIPT-FINAL.md](docs/DEMO-SCRIPT-FINAL.md)。90 秒视频见 [submission/shiguang-90s.mp4](submission/shiguang-90s.mp4)，脚本见 [docs/VIDEO-90S.md](docs/VIDEO-90S.md)。

## 诚实边界

- 无相颂/慈缘斋/寂照庵/农场均未签约；价格、营业时间、斋饭菜单以现场为准（采集 2026-11-28）。
- 寺院只到店吃、不代售、不配送；不拍师父正脸。
- 当前演示使用演示身份与测试稻米；真实 Semi/Rice 凭证未到位，接入只改 env。
- 营养值为成分表口径估算（±15%）；不构成医疗/营养/诊疗建议；体质/节气只做文化，不参与筛选。

## 文档

- [赛道与产品](knowledge/30-track-brief.md)
- [知识库](knowledge/18-food-knowledge-base.md) / [田野](knowledge/19-dali-vegetarian-field.md) / [机制](knowledge/20-gift-mutual-aid-mechanics.md)
- [视觉方向](knowledge/25-art-direction.md) / [设计系统](knowledge/26-web-design-system.md) / [今日为什么](knowledge/27-why-today-llm.md)
- [食养助手分层](knowledge/31-food-assistant-layers.md) / [提示词库](knowledge/32-prompt-library.md)
- [集成基座](knowledge/29-integration-foundation.md)
- [提交说明](docs/SUBMISSION-FINAL.md)
