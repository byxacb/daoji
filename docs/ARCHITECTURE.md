# 架构与安全说明（稻季 v1）

## 1. 总览

```mermaid
flowchart LR
  B[浏览器 / 手机] -->|1 登录| APP[Next.js 应用<br/>Node 26 + SQLite]
  APP -->|2 302 authorize| SEMI[Semi 授权页<br/>www.semi.im]
  SEMI -->|3 code + state| APP
  APP -->|4 换码 / userinfo| SAPI[Semi API<br/>api.semi.im]
  B -->|5 认领| APP
  APP -->|6 建单 Bearer| RICE[Rice 商户 API<br/>xjdao.net]
  APP -->|7 303 checkout_url| B
  B -->|8 确认付款| RICE
  RICE -->|9 回跳 rice_order_id| APP
  APP -->|10 服务端查单| RICE
  APP --> DB[(SQLite<br/>orders / promises)]
  APP -->|只读| XJ[乡建公开 API<br/>nodes / tasks]
```

**关键原则**：应用不持有用户稻米、不代签、不碰账本；只做「建单 / 核验 / 交付记录」。

## 2. OAuth 时序（Semi）

```mermaid
sequenceDiagram
  participant U as 用户浏览器
  participant A as 稻季后端
  participant S as Semi
  U->>A: GET /auth/semi/start
  A->>A: 生成 state + PKCE verifier，存 10 分钟
  A-->>U: 303 到 semi.im/oauth/authorize
  U->>S: 登录并同意
  S-->>U: 302 回 /auth/semi/callback?code&state
  U->>A: GET callback
  A->>A: 一次性消费 state（不存在/过期即拒绝）
  A->>S: POST /oauth/token（code + verifier + secret）
  S-->>A: access_token（无 id_token）
  A->>S: GET /oauth/userinfo
  S-->>A: sub / handle
  A->>A: upsert (issuer, sub)，建本地会话
  A-->>U: 303 回原页面
```

- 兼容性：浏览器必须去 **www.semi.im/oauth/authorize**，不能用 discovery 里的 API 路由。
- 换码响应没有 id_token；身份只认 UserInfo 的 sub。
- client_secret 只在服务端；浏览器只拿到本站 HttpOnly cookie。

## 3. 支付时序（Rice）

```mermaid
sequenceDiagram
  participant U as 用户
  participant A as 稻季后端
  participant R as Rice
  U->>A: POST /api/orders {promiseId, qty}
  A->>A: 校验容量/价格，落库 pending
  A->>R: POST /v1/payment-intents {external_order_id, amount}
  R-->>A: id + checkout_url
  A->>A: 保存 rice_payment_id
  A-->>U: {checkoutUrl}
  U->>R: 打开收银台并确认
  R-->>U: 显示成功 + 返回应用
  U->>A: GET /pay/return?rice_order_id=...
  A->>R: GET /v1/payment-intents/{id}
  R-->>A: status / amount / point_id / transaction_id
  A->>A: 五重核对 + 事务内唯一交付
  A-->>U: 303 /claim/{orderId}
```

核对项：`id`、`external_order_id`、`point_id`、`amount`（规范整数字符串）、`status === succeeded` 且有 `transaction_id`。
幂等：`transaction_id` 唯一约束；`UPDATE ... WHERE status='pending'` 保证只交付一次；回跳/刷新/对账并发安全。

## 4. 数据模型

| 表 | 关键字段 | 说明 |
|---|---|---|
| users | id, issuer, sub, handle | 以 (issuer, sub) 唯一；不存 token |
| sessions | id, user_id, expires_at | HttpOnly cookie 只存 session id |
| login_attempts | state, verifier, expires_at | 一次性，10 分钟 |
| promises | id, price, capacity, claimed, signature, public_key, owner_user_id | 签名覆盖 id/price/capacity/deliver_at |
| orders | id, promise_id, user_id, amount, external_order_id, rice_payment_id, transaction_id, status, claim_code | 状态 pending → paid → fulfilled |
| order_events | order_id, type, payload | 审计轨迹 |

## 5. 安全清单

- [x] secret 只在服务端 env；不写日志、不进前端 bundle
- [x] state 一次性 + 10 分钟过期 + 拒绝重复参数
- [x] PKCE S256；redirect_uri 三处一致
- [x] cookie HttpOnly / SameSite=Lax / HTTPS 时 Secure
- [x] 支付金额服务端决定，前端不可传
- [x] transaction_id 唯一约束 + 条件更新，防重复交付
- [x] 核销校验 owner_user_id，非发布者 403
- [x] 分享不伪造发布结果；不采集乡建凭证
- [x] 不展示节点联系人手机号
- [ ] 生产前：CSRF token（当前依赖 SameSite=Lax + JSON Content-Type）
- [ ] 生产前：限流（当前仅 AI 接口有内存限流）
- [ ] 生产前：审计日志脱敏与保留策略

## 6. 当前实现状态

| 模块 | 演示适配器 | 真实适配器 | 验证程度 |
|---|---|---|---|
| Semi 登录 | 演示账号，一键登录 | 完整 PKCE 流程 | 端点实测；无 client_id 未走通全链路 |
| Rice 支付 | 本地收银台，点击即成功 | 建单/303/查单/五重核对 | 端点 401 实测；无 key 未走通全链路 |
| 广场分享 | 复制 + 打开 /compose | 同左（平台无 API） | 页面可达 |
| 承诺签名 | Ed25519 真签名 | 同左 | /api/verify 返回 ok=true |
| 公开数据 | 失败兜底 | 实时读取 | 31 节点 / 7,485,437 稻米 |
