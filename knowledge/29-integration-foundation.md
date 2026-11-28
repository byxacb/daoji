# 29 · 集成基座（先基座，后 UI）

> 按用户要求：先把相见道生态的登录、稻米积分、内容分享打牢，再回头做 UI/图案。本文是基座说明 + 今天的实测结果。

## 1 三层，一条会话

身份层：Semi OAuth 2.0 授权码 + PKCE(S256)。state 一次性、10 分钟过期；服务端换码，只认 UserInfo 的 (issuer, sub)；本地 session 是 HttpOnly cookie。
支付层：Rice 收银台建单 → 303 → 回跳带 rice_order_id → 服务端查单 → 五重核对（id / external_order_id / point_id / amount / status + transaction_id）→ 事务内唯一交付。
内容层：只做「复制 ≤300 字符 + 打开 /compose」，不假装一键发布、不显示已发布。

## 2 代码地图

lib/semi.ts：authorizeUrl / exchangeCode / fetchUserinfo / semiConfigured。
lib/rice.ts：createIntent / getIntent / verifyIntent / riceDemoMode。
lib/auth.ts：currentUser / sessionCookieOptions（按协议判 Secure）/ requestBase（APP_BASE_URL 优先）。
lib/db.ts：users / sessions / login_attempts / orders / claim_codes / checkins / seats；唯一约束 + 条件更新。
app/auth/semi/start + callback：真 OAuth。
app/auth/demo：演示身份（同一接口）。
app/pay/return + app/api/mock/pay：回跳与演示收银台。
app/api/orders：建单；app/api/orders/[id]/fulfill：核销。
app/seat + app/redeem：合符两半、同桌码、到店核销。
app/checkin + app/api/checkins：打卡，一人一天一次。

## 3 环境变量

APP_BASE_URL：服务端运行时地址（换隧道/域名不用重新 build）。
NEXT_PUBLIC_BASE_URL：构建期内联，仅兜底。
SEMI_FRONTEND_URL / SEMI_ISSUER / SEMI_CLIENT_ID / SEMI_CLIENT_SECRET / SEMI_REDIRECT_URI。
RICE_API_BASE_URL / RICE_CHECKOUT_ORIGIN / RICE_POINT_ID / RICE_PAYMENT_KEY / RICE_PAYEE_ACCOUNT_ID。
DEMO_MODE=0 切真实；=1 走本地演示。
ADMIN_TOKEN：演示重置。

## 4 今天实测（mock 服务，非真实凭证）

用 scripts/mock-integrations.mjs 起一个符合契约的 mock Semi/Rice，next start 指向它：

已验证：
- /api/health 返回 semi:live、rice:live，base 正确。
- Semi 登录：/auth/semi/start → mock authorize → callback → 本地 session；/console 显示 @mockfarmer。
- 建单：POST /api/orders 返回 mock checkout_url。
- 支付：mock 标记 succeeded；/pay/return 查单后订单 paid。
- 幂等：重复回跳，claimed 仍为 1（不重复交付）。
- 篡改：mock 返回 amount=1，回跳后订单仍 pending（拒绝交付）。
- 核销：owner 身份 fulfill 成功。
- 合符：建席 → 两半 A/B → 同桌码 T-XXXX → 领取 → /redeem 核销。
- 打卡：一人一天一次，重复返回 duplicated。

未验证（缺真实凭证）：真实 Semi 授权页、真实 Rice 收银台、真实稻米扣款、生产域名回调。

## 5 安全不变量

- secret 只在服务端；不写日志、不进前端。
- state 一次性；回调缺 state/过期即拒。
- Secure cookie 按请求协议判断（http 本地不设 Secure，https 隧道设）。
- 金额服务端决定；前端不可传。
- transaction_id 唯一约束 + UPDATE ... WHERE status='pending'；回跳/刷新/对账并发只交付一次。
- 核销校验 owner_user_id；非发布者 403。
- 应用不增发、不转账、不退款、不兑法币；打卡奖励只能走领取码或 Rice 原生任务。
- 寺院只盖章，不做收款方。

## 6 切真实环境（只改 env）

1. 固定域名（Cloudflare 隧道或自有域名），APP_BASE_URL 指向它。
2. Semi：注册应用，回调 = APP_BASE_URL + /auth/semi/callback；填 client_id/secret。
3. Rice：在 xjdao.net/developer/payments 注册收款应用；填 key/point_id/payee_account_id；返回地址 = APP_BASE_URL + /pay/return。
4. DEMO_MODE=0；重启；/api/health 应为 live/live。
5. 用第二个账号付 10 稻米，走完 建单 → 收银台 → 回跳 → 查单 → 凭证。
6. 验收：重复回跳不重复交付；篡改金额不交付；非 owner 不能核销。

## 7 还缺什么（需要人去拿）

- Semi client_id/secret（测试环境）。
- Rice 收款 key、point_id、测试稻米。
- 第二个付款账号（付款人不能是收款人）。
- 固定 HTTPS 域名（隧道会变；APP_BASE_URL 可热换，但 OAuth/Rice 回调要同步改）。
- 节点公共钱包能否付款、同一节点能否既付又收（问 JIANG）。

## 8 复现命令

node scripts/mock-integrations.mjs（4010）
cd site && APP_BASE_URL=http://localhost:3200 DEMO_MODE=0 SEMI_... RICE_... npx next start -p 3200
curl -L -c /tmp/j -b /tmp/j http://localhost:3200/auth/semi/start
（然后按第 4 节跑建单/支付/回跳/幂等/篡改）

结论：基座已可用；缺的是真凭证与固定域名，不是代码。
