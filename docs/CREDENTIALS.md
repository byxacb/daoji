# 凭证与固定域名 · 30 分钟跑通清单

> 目标：把 `/api/health` 从 `demo/demo` 变成 `live/live`，并用第二个账号完成一笔 10 稻米的真实支付。
> 顺序很重要：**先固定域名 → 再注册 Semi → 再注册 Rice → 最后改 env 重启**。因为两个回调地址都绑定域名。

## 0. 先固定域名（5 分钟）

### 方案 A：Serveo 固定子域名（最快）
1. 打开终端里这条链接（用 GitHub 登录）：
   https://console.serveo.net/ssh/keys?add=SHA256%3AubtHVCjD6kkpBvx%2FAGoZQzCK4ASaU3bvDcM0xOSy%2Bco
2. 登录后回到终端，重连：
   `ssh -R daoji:80:localhost:3000 serveo.net`
3. 看到 `Forwarding HTTP traffic from https://daoji.serveo.net` 即成功。
4. 记下域名：`https://daoji.serveo.net`（子域名可换，改命令里的 daoji 即可）。

### 方案 B：自有域名/服务器
把 `https://your-domain` 反代到本机 3000，确保 HTTPS 与 `X-Forwarded-Proto: https`。

### 验证
```bash
curl -s https://daoji.serveo.net/api/health
# {"ok":true,"mode":{"semi":"demo","rice":"demo"},...}
```

## 1. Semi（10 分钟）

1. 登录 https://www.semi.im/ （手机号/邮箱）。
2. 打开 https://www.semi.im/oauth/apps → 新建应用。
3. 填写：
   - 名称：稻季 Daoji
   - 回调：`https://daoji.serveo.net/auth/semi/callback`（必须完全一致，含协议/端口/路径）
   - scope：openid、profile（wallet 可选，本产品不需要）
4. 创建后**立刻复制 client_secret**（只显示一次）与 client_id。
5. 写入 `site/.env.local`：
```
NEXT_PUBLIC_BASE_URL=https://daoji.serveo.net
SESSION_SECRET=<随机 32 字节>
SEMI_FRONTEND_URL=https://www.semi.im
SEMI_ISSUER=https://api.semi.im
SEMI_CLIENT_ID=...
SEMI_CLIENT_SECRET=...
SEMI_REDIRECT_URI=https://daoji.serveo.net/auth/semi/callback
```
6. 验证：浏览器打开 `https://daoji.serveo.net/auth/semi/start` → 应跳到 **www.semi.im/oauth/authorize**（不是 api.semi.im）。
7. 同意后回到 `/console`，导航右上角应显示 `@你的handle`。

**坑**：
- 浏览器必须去 www.semi.im 的同意页；discovery 里的 api.semi.im/oauth/authorize 只返回 JSON。
- 没有 id_token；身份只认 /oauth/userinfo 的 sub。
- 回调最多 10 条；生产/测试建议分开注册。

## 2. Rice 支付（15 分钟）

1. 登录测试站：https://xjdao.net/
2. 打开「我的 → 积分」确认你有一个**已启用的稻米钱包**。没有的话找 JIANG/严老师分配测试稻米。
3. 打开 https://xjdao.net/developer/payments → 注册支付应用：
   - 名称：稻季
   - 收款积分：稻米（注意不是 DEMO）
   - 返回地址：`https://daoji.serveo.net/pay/return`
4. 创建后复制：应用密钥（完整值）、积分 ID、收款钱包 ID。
5. 写入 `site/.env.local`：
```
RICE_API_BASE_URL=https://xjdao.net
RICE_CHECKOUT_ORIGIN=https://xjdao.net
RICE_POINT_ID=...
RICE_PAYMENT_KEY=...
RICE_PAYEE_ACCOUNT_ID=...
MERCHANT_RETURN_URL=https://daoji.serveo.net/pay/return
DEMO_MODE=0
```
6. 先 curl 建一单（不要在前端跑）：
```bash
curl -s -X POST "$RICE_API_BASE_URL/v1/payment-intents" \
  -H "Authorization: Bearer $RICE_PAYMENT_KEY" \
  -H 'content-type: application/json' \
  -d '{"external_order_id":"smoke-001","amount":"10"}'
# 期望 201 + data.checkout_url
```
7. 用**第二个账号**（付款人不能是收款人）打开 checkout_url，确认 10 稻米。
8. 点「返回应用」→ 回跳 `/pay/return?rice_order_id=...` → 凭证页显示「待交付」。
9. 发布者台核销 → 「已兑现」。

**坑**：
- 一个应用只绑 1 个积分 + 1 个钱包 + 1 个返回地址；换域名要改回跳。
- 金额必须是规范整数字符串（"10"，不是 10）。
- 订单 30 分钟过期；付款页不会自动回跳，用户关页后可从凭证页重试。
- 没有 webhook、退款、取消；交付以服务端查单为准。

## 3. 重启与自检

```bash
# 停掉旧进程后
cd site && pnpm build && pnpm start
curl -s https://daoji.serveo.net/api/health
# 期望 {"ok":true,"mode":{"semi":"live","rice":"live"},...}
```

然后按「演示流程」走一遍：认领 → Semi 登录 → 收银台 → 回跳 → 凭证 → 核销。

## 4. 如果拿不到凭证（降级，不丢人）

- 保持 `DEMO_MODE=1`，完整演示 mock 闭环；
- 同时展示真实 curl 证据：Semi discovery 200、Rice 无凭证 401、有凭证 201；
- 路演主动说明：「生产凭证未到位，代码已按契约实现，切换 env 即可」；
- 技术分不会归零，但会比真跑通低。

## 5. 找谁

| 事项 | 找谁 | 话术 |
|---|---|---|
| Semi 应用注册/scope | JIANG | 「测试环境想注册一个 OAuth 应用，回调是 https://...，scope 只要 openid profile，可以吗？」 |
| Rice 收款应用/测试米 | JIANG / 严老师 | 「想给 demo 农人开一个测试收款应用，需要 point_id 和测试稻米；付款人我会用第二个账号。」 |
| 节点/农场合作 | 现场社区伙伴 | 见 research/field-kit.md |
