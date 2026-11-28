# 稻季 · 用稻米，认领一季

> 第二届数智乡建黑客松（大理站）· 赛道：社区经济
> 把每一份收成、每一间房、每一堂课，变成一张有限、可签名、可兑现的稻米承诺。

## 状态

- ✅ **端到端闭环（演示适配器）**：登录 → 认领 → 收银台 → 回跳核验 → 凭证 → 发布者核销 → 状态同步。
- ✅ **B2B2C 批量领取**：节点在 /console/bulk 买 N 份 → 生成 N 个领取码 → 成员在 /c/[code] 登录领取（不需要有稻米）。
- ✅ **赛道实验室**：/lab 对比三个方向；/lab/culture 一造（缸次/版次）；/lab/agritech 码上（数字食品标签）。
- ✅ **真实适配器**：Semi OAuth（state + PKCE S256）、Rice 建单/查单/五重核对/幂等交付；配置 env 即切换。
- ✅ **签名与验签**：Ed25519 canonical JSON，`GET /api/verify/[id]` 返回 ok / 公钥 / 指纹。
- ✅ **真实数据**：账本读取 xjdao.xyz 公开节点/任务接口（31 节点 / 7,485,437 稻米 / 6 条任务）。
- ✅ **AI 发布**：口述 → 结构化承诺草稿（Pollinations，8–15s，模板兜底）。
- ⏳ **待人类**：Semi client_id/secret、Rice payment key/point_id/测试米、固定 HTTPS 域名。

## 快速开始

```bash
cd site
pnpm install
pnpm dev        # http://localhost:3000
```

无 env 也能跑：Semi/Rice 自动落演示适配器，页面会标注「演示」。配置见 `site/.env.example`。

## 演示流程（评委视角，约 90 秒）

1. 首页 → 选「阿鹏的番茄」→ 点「用 30 稻米认领」。
2. 未登录会跳 `/login`；选「以演示用户继续」（或 Semi 登录）。
3. 进入演示收银台 → 「确认支付（演示）」。
4. 回跳 → 凭证页：编号、印章、二维码、状态「待交付」。
5. 发布者台 → 「核销」→ 回凭证页刷新 → 「已兑现」。

重置演示数据（清空订单与认领计数，保留承诺）：

```bash
curl -X POST -H 'x-admin-token: demo' http://localhost:3000/api/admin/reset
```

健康检查：`GET /api/health` 返回 Semi/Rice 处于 live 还是 demo。

## 目录

| 路径 | 内容 |
|---|---|
| `site/` | Next.js 16 应用（App Router + Tailwind v4 + SQLite） |
| `docs/ARCHITECTURE.md` | 架构、OAuth/支付时序、数据模型、安全清单 |
| `docs/SUBMISSION.md` | Social Layer 字段草稿、截图清单、90 秒视频脚本 |
| `knowledge/00-source-index.md` | 情报源与事实基线 |
| `knowledge/01-competition-brief.md` | 规则/评分/提交/竞争格局 |
| `knowledge/02-integration-spec.md` | Semi / Rice / 分享的精确契约与实测 |
| `knowledge/03-economy-model.md` | 稻米经济可计算模型与产品机会 |
| `knowledge/04-product-teardown.md` | 乡建 App 页面/UX/设计 tokens |
| `knowledge/05-project-selection.md` | **赛道与项目决策（先读这个）** |
| `knowledge/06-execution-plan.md` | 48 小时里程碑与降级规则 |
| `knowledge/07-demo-script.md` | 5 分钟脚本 + 10 张问答卡 |
| `research/` | 录音笔记、田野工具包、产品截图 |

## 三条铁律

1. **不增发、不转账稻米**：公开接口只有收银台建单/查单；奖励走节点任务托管。
2. **不做平台资金池、不抽成**：一个部署 = 一个收款主体，稻米直达发布者钱包。
3. **不假装**：分享是「复制 + 打开发布页」，不显示已发布；测试米不说成真钱；mock 模式在 UI 明示。

## 下一步

1. 拿 Semi client_id/secret（www.semi.im/oauth/apps）。
2. 拿 Rice 收款 key + point_id + 测试米（xjdao.net/developer/payments）。
3. 固定 HTTPS 域名（Serveo 注册 SSH key，或自有域名/服务器）。
4. 用真实农人素材替换种子内容，录 90 秒视频，提交 Social Layer。
