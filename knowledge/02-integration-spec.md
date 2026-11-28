# 02 · 集成架构：能不能接、怎么接、接不上怎么办

> 实测窗口 2026-11-28 13:35–14:15（Asia/Shanghai）。【已验证】=我本机实测或文档原文可逐行核对；【推断】=由证据推出；【待确认】=须问主办方。
> 环境基线：`xjdao.net`（测试）与 `xjdao.xyz`（正式）同 IP 121.41.70.29；`api.semi.im` → 54.238.171.135；`api.xjdao.net` 证书链错误，不可用【已验证】。

## A 能力矩阵

| 能力 | 结论 | 证据（实测 / 原文） |
|---|---|---|
| Semi 登录 | **【文档声称但未验证】**（端点在线，缺 client 凭证） | discovery 200，字段与 `semi-oauth-login.md` L33–37 一致；无 client_id 打 authorize/token → 400 `Unknown client_id`；userinfo 无/坏 token → 401（`Missing bearer token` / `Invalid or expired access token`） |
| 支付 建单 / 查单 | **【需要主办方凭证】**（接口已在线） | `POST /v1/payment-intents` 无凭证 → 401 `{"error":"invalid_app_credential"}`（与 README L251 一致）；`GET /v1/payment-intents/{id}` 同 401；`/point-checkout/abc` → 200（收银台路由在）；OPTIONS → 404、无 CORS 头（只能服务端调）；正式站同路径 → 404（实测，README L7 亦注明示例仅测试站） |
| 支付 全链路 | **【文档声称但未验证】** | 303/回跳/幂等/过期见 README L78–99、L138–147、L240；需 key 才能跑 |
| 分享到广场 | **【已验证可用】**（人工粘贴，无回调） | `/compose` 在 .net/.xyz 均 200（服务端路由存在）；契约 `xjdao-article-sharing.md` L9–13、L84 |
| 发放稻米（第三方发奖励） | **【明确不可用】+【待确认】**（口径冲突） | README L259“公开商户接口只有建单和查单”，L44 建单不能指定收款人；但官网 `raw/hack.txt` L387 写“奖励发放：在应用内发放稻米积分”→ 必须问 JIANG |
| 转账 / P2P | **【明确不可用】** | README L44 多收款人未开放；L365 不能冒认 actor 或写备注 |
| 查询积分历史 | **【明确不可用（测试站）】** | `/v1/public/point-ledgers/{id}/history` 用 13 位 / 16 位 id、带与不带斜杠、GET 与 POST，全部 404 纯文本 `Not Found`，与假路由 `/v1/definitely-not-a-route` 响应一致 → 路由未挂载；README L367 描述的是开发分支 |
| 任务 | 读 **【已验证可用，但非官方契约】**；写 **【不可用】** | 正式站 `GET /api/tasks` → 200，6 条，字段含 `reward_amount/total_reward_amount/capacity/application_deadline/node`；`/api/tasks/{id}` → 200；`/api/nodes` 31 条、`/api/events` 4 条、`/api/proposals` 13 条均 200；`POST /api/tasks`、`/applications` → 401 `{"errors":{"detail":"未认证"}}` |

**任务接口的使用边界【推断】**：它是 rice-front 站内 Web API，集成仓库未承诺（`xjdao-article-sharing.md` L95 明确“避免把站内服务端函数当作对外 API”）。可做演示增强（真实任务数据），不可写进“官方接入”叙事，也不要把核心链路压在上面。测试站 `/api/tasks` 返回空数组（`{"data":[],"meta":{"next_cursor":null}}`），真数据只在 .xyz（例：任务「摊主注册并接受稻米兑换产品活动」，`reward_amount=200`、`capacity=74`、报名截止 2026-11-29T08:30Z）。

**今天就能跑、零凭证的只有两条**：分享（复制+打开 `/compose`）与任务读（`/api/tasks`）。登录、支付都卡在“自助注册”这一步，取决于能否用真实账号登录 Semi 与 xjdao.net。

## B 三条流程的精确参数与状态机

### B1 Semi OAuth（Authorization Code + PKCE S256 + client_secret_post）

| 步 | 请求 | 成功 | 失败分支 |
|---|---|---|---|
| 1 start | 服务端生成 32B `state` + 32B `verifier`，S256 得 `code_challenge`，存服务端（10 min TTL），303 到 **`{SEMI_FRONTEND_URL}/oauth/authorize`** | 浏览器见同意页 | 配置缺失 → 500，不跳 |
| 2 授权 | `client_id, redirect_uri, response_type=code, scope=openid profile, state, code_challenge, code_challenge_method=S256` | 回调带 `code&state` | 用户拒绝 → `error=access_denied&state` |
| 3 回调 | 先校验 state（属本浏览器、未过期、未用过、拒绝重复参数），一次性消费 | 进入 4 | state 不符/过期 → 400 重开；重复回调 → 忽略第二个 |
| 4 换码 | `POST {SEMI_ISSUER}/oauth/token`，form：`grant_type=authorization_code, client_id, client_secret, code, redirect_uri, code_verifier` | 200 `access_token/token_type/expires_in/refresh_token/scope`（**无 id_token**） | 非 2xx → 重新发起授权（code 60 秒且一次性，失败即废，L101） |
| 5 身份 | `GET /oauth/userinfo` Bearer | `sub` + `scopes_granted`（profile 可能有 handle/email/phone） | 401 → 重新授权 |
| 6 会话 | 以 `(issuer, sub)` 唯一键 upsert，轮换 session id，写 HttpOnly cookie | 站内已登录 | — |

```js
// 1) start —— 注意：不要用 discovery 的 authorization_endpoint（api.semi.im 上那个只返回 400 JSON）
const state = randomBytes(32).toString('base64url'), verifier = randomBytes(32).toString('base64url')
const challenge = createHash('sha256').update(verifier).digest('base64url')
db.prepare('insert into login_attempts(state,verifier,expires_at) values(?,?,?)').run(state, verifier, Date.now()+600000)
const u = new URL('/oauth/authorize', process.env.SEMI_FRONTEND_URL) // https://www.semi.im
u.search = new URLSearchParams({ client_id, redirect_uri, response_type:'code', scope:'openid profile',
  state, code_challenge: challenge, code_challenge_method:'S256' })
res.writeHead(303, { location: u.href, 'cache-control':'no-store' }).end()
```

```js
// 2) callback: 先消费 state，再换码（失败不要重试同一 code）
const t = await fetch(process.env.SEMI_ISSUER + '/oauth/token', { method:'POST', redirect:'error',
  signal: AbortSignal.timeout(8000),
  body: new URLSearchParams({ grant_type:'authorization_code', client_id, client_secret,
    code, redirect_uri, code_verifier: attempt.verifier }) })
if (!t.ok) throw new Error('exchange_failed')            // 400/401：重新走 start
const tok = await t.json()
if (tok.token_type !== 'Bearer' || !tok.access_token) throw new Error('bad_token')
const ui = await fetch(process.env.SEMI_ISSUER + '/oauth/userinfo', { redirect:'error',
  headers:{ authorization:'Bearer ' + tok.access_token }, signal: AbortSignal.timeout(8000) })
const user = await ui.json()                              // { sub, scopes_granted, ... }
sub = String(user.sub)                                    // 统一转字符串，避免 int/str 分裂
```

### B2 Rice 支付（建单 → 303 → 收银台 → 回跳 → 查单）

状态机：`local_draft` →（POST 201）`pending` →（用户确认）`succeeded` →（事务交付）`fulfilled`；`pending` 30 分钟后 `expired`；`canceled` 无 API 可触发。

- 建单：`POST {RICE}/v1/payment-intents`，`{"external_order_id":"<attempt-id>","amount":"10"}`；金额须为规范正整数字符串（`"10.0"/"010"/10/-1` 均 422）。
- 幂等：同 app + 同 `external_order_id` + 同金额 → 同 `id`、仍 201、**不延长有效期**；不同金额 → 409 `idempotency_conflict`（L143）。
- 跳转：先比对 `checkout_url.origin === RICE_CHECKOUT_ORIGIN` 且 pathname 以 `/point-checkout/` 开头，再 303。
- 回跳：`{return_url}?rice_order_id=<rice id>`；**付款页不自动回跳**（L99），关页也要靠后台查单恢复。
- 查单：`GET /v1/payment-intents/{id}`，逐项核对 `id/external_order_id/point_id/amount/status/transaction_id`（L196–203）。
- 交付：`transaction_id` 与 `order_id` 各建唯一约束，同一事务写交付（L217）。

```js
const r = await fetch(process.env.RICE_URL + '/v1/payment-intents', { method:'POST', redirect:'error',
  headers:{ authorization:'Bearer ' + process.env.RICE_PAYMENT_KEY, 'content-type':'application/json' },
  body: JSON.stringify({ external_order_id: attemptId, amount: String(price) }),
  signal: AbortSignal.timeout(10000) })
if (r.status === 409) /* 本地金额与历史不一致：人工核对，换新 attempt */ throw new Error('idem_conflict')
if (!r.ok) throw new Error('create_' + r.status)          // 401/422 不重试
const { data: p } = await r.json()
const c = new URL(p.checkout_url)
if (c.origin !== process.env.RICE_CHECKOUT_ORIGIN || !c.pathname.startsWith('/point-checkout/')) throw new Error('bad_checkout')
res.writeHead(303, { location: c.href, 'cache-control':'no-store' }).end()
```

```js
// 交付判定：任一条件不满足都不发
const paid = p.id === local.rice_payment_id && p.external_order_id === local.attempt_id &&
  p.point_id === process.env.RICE_POINT_ID && p.amount === local.amount &&
  p.status === 'succeeded' && typeof p.transaction_id === 'string' && p.transaction_id.length > 0
```

### B3 分享（无 OAuth、无密钥、无回调）

1. 组文本：`标题\n摘要\n公开HTTPS URL`，总长按 JS `.trim().length` ≤300，**先保 URL，再标题，最后截摘要**（`xjdao-article-sharing.md` L10）。
2. 用户点“复制”（`navigator.clipboard`，失败退回可选中 textarea）。
3. `window.open('{rice-front}/compose','_blank','noopener')`；未登录用户在乡建侧登录后继续。
4. **没有发布完成回调**（L13、L84）：应用只能记“已复制/已打开”，不得显示“已发布”。

## C 参考架构

### 选型（2 案，推荐 A）

| 方案 | 组成 | 36h 风险 | 判断 |
|---|---|---|---|
| **A 单进程零依赖** | Node 26 原生 `http` + `node:sqlite` + 服务端渲染 HTML；无构建 | 极低：实测 `node:sqlite`、`fetch/crypto.subtle` 可用；node v26.0.0 | **推荐**：1 个 agent 36h 可写完并自查 |
| B 框架栈 | Next/Nuxt + Postgres(5432 已监听) + Redis(6379) | 中高：装包/构建/迁移；docker daemon 未运行（colima 连接失败）【已验证】 | 仅复杂交互时选 |

方案 A 的代价：无现成 OAuth/ORM 库，需手写 40–60 行；换来的是“不会在装包上烧 3 小时”。

### 数据模型（SQLite，7 表）

```sql
users(id integer primary key, handle text, created_at text);                          -- 本地用户
identities(user_id integer, issuer text not null, sub text not null, unique(issuer,sub)); -- 外部身份
sessions(id text primary key, user_id integer, expires_at integer);
login_attempts(state text primary key, verifier text, expires_at integer);           -- 一次性
orders(id text primary key, user_id integer, title text, amount text, status text, created_at text);
attempts(external_order_id text primary key, order_id text, rice_id text unique,
         point_id text, amount text, status text, txid text unique, expires_at text);
deliveries(order_id text primary key, txid text, payload text, created_at text);      -- 主键即幂等
```

内容表按需加 `contents(id,user_id,title,summary,url,share_text)`；分享不需要服务端存，除非要统计。

### 会话与安全

- Cookie：`HttpOnly; Secure; SameSite=Lax; Path=/`，登录成功轮换 session id（防固定）。
- `state/verifier` 只存服务端表，不进 cookie、不进 URL 日志。
- 所有 `POST /buy/*` 要求已登录 + 订单归属校验 + CSRF（同站 Origin 校验足够）。
- 密钥只从 `process.env` 读；日志与错误页不得回显 key、code、token、checkout_url。
- 付款判定只信服务端查单，**绝不信 `rice_order_id` 本身**。

### 部署拓扑（公网 HTTPS + 回跳）

```
浏览器 ──HTTPS──> 隧道域名 ──> 本机 node :19500 ──> sqlite
                        ├─ /auth/semi/callback  ← Semi 回调（注册时必须一致）
                        └─ /rice/return         ← Rice 回跳（注册时必须一致）
```

- 起服务：`node server.mjs`（127.0.0.1:19500，实测空闲）。
- 公网 HTTPS：`ssh -R 80:localhost:19500 serveo.net` → 立即打印 `https://<随机>.<...>.serveousercontent.com`【已验证：TLS 校验通过，query 原样透传，1.3s】。
- 备选：cloudflared 官方资产 `cloudflared-darwin-amd64.tgz`（21.9MB）存在，但本机实测 278 秒只下到 7.6/21.9MB（≈27KB/s）→ **不要指望临场下载**。
- 隧道域名对公网开放，任何人可访问：演示结束立即 `pkill ssh`；不要把测试账号密码写在页面里。
- 风险：隧道域名每次重连都变 → Semi 最多 10 条回调（L29）可预登记多条；Rice 的 `return_url` 能否自助改【待确认】→ **这是 D 步必须最先验证的事**。

## D 两小时 spike（按序，每步有判据）

| # | 动作 | 命令 / 操作 | 成功判据 |
|---|---|---|---|
| 0 | 起服务+隧道（10 min） | `node server.mjs &`；`ssh -R 80:localhost:19500 serveo.net` | `curl -sS -o /dev/null -w '%{http_code}' https://<隧道域名>/health`（自建 /health）→ 200，证书无警告 |
| 1 | Semi 注册（15 min） | 浏览器登录 www.semi.im → `/oauth/apps` → 注册应用（名称 + 回调 `https://<隧道>/auth/semi/callback`，scope `openid profile`） | 卡片出现 `client_id`，点开能复制 `client_secret`（**只显示一次**） |
| 2 | OAuth 闭环（20 min） | 浏览器走 `/auth/semi/start` → 同意 → 回调 | DB 出现 `(issuer,sub)`；刷新页面仍登录；拒绝授权时不建会话 |
| 3 | Rice 注册（15 min） | 登录 xjdao.net → 我的 → 积分支付应用 → 选积分 + 填 `https://<隧道>/rice/return` | 卡片显示应用 ID / 积分 ID / 钱包 ID；能“查看密钥” |
| 4 | 建单（10 min） | `curl -sS -H "Authorization: Bearer $RICE_PAYMENT_KEY" -H 'content-type: application/json' -d '{"external_order_id":"spike-001","amount":"10"}' $RICE_URL/v1/payment-intents` | 201，返回 `id` 与 `checkout_url`（origin 为 xjdao.net） |
| 5 | 付款+查单（20 min） | 浏览器开 `checkout_url` 确认（需测试稻米）→ 回跳；`curl -H "Authorization: Bearer $RICE_PAYMENT_KEY" $RICE_URL/v1/payment-intents/<id>` | `status=succeeded` 且有 `transaction_id`；回跳刷新 3 次只交付 1 次 |
| 6 | 负例（10 min） | 同 id 改金额重发；无 key 重发；伪造 `?rice_order_id=fake` | 409 / 401 / 404，且都不产生交付 |

任一步失败→立即切 E 的降级模式，不要在第 2 小时还修 OAuth。

## E 凭证获取清单

| 凭证 | 找谁 / 在哪 | 前置条件 | 拿不到时 |
|---|---|---|---|
| Semi `client_id/secret` | 自己在 www.semi.im 注册（手机号或邮箱登录 → `/oauth/apps` → 注册 OAuth 应用）；受阻找 JIANG | Semi 账号；回调必须是 HTTPS 且与注册完全一致（含末尾斜杠） | dev-login：本地伪造 `sub`，把 OAuth 收敛到一个 `authProvider` 接口；路演时讲“已按文档实现，凭证在走流程” |
| Rice `RICE_PAYMENT_KEY` / `RICE_POINT_ID` | 登录 xjdao.net → 我的 → 积分支付应用（`/developer/payments`，正式站该页 404） | 该账号已有对应积分钱包（余额可为零）；HTTPS 返回地址 | mock adapter：`RICE_MOCK=1` 返回本地 `/mock-checkout`，点“确认支付”置 succeeded + 假 txid；预录 90s 真实支付视频 |
| 测试稻米 / 测试账号 | 现场问 JIANG / 严老师（测试站积分“可随意发、数据会定期清空”，notes L65） | 无 | 只演示“收款+交付”的一半，或改用 DEMO 资产（README L46：DEMO 与稻米是独立资产） |

降级原则：把外部依赖都收进 3 个 adapter（`auth`/`pay`/`share`），mock 与真实实现同接口，演示前用环境变量切换；**演示脚本必须能在 mock 下完整跑完**。

## F 安全与合规检查表（源自 README L342–353、L314）

- [ ] 同 `external_order_id` + 同金额重试 → 同一个 Rice `id`
- [ ] 同 `external_order_id` 改金额 → 409，且本地不建第二笔
- [ ] 数字型金额、前导零、负数、小数 → 全部拒绝
- [ ] 付款成功判定包含 `point_id`、`amount`、`transaction_id` 三项核对
- [ ] 伪造 `rice_order_id`、换他人订单、只访问返回页 → 都拿不到商品
- [ ] 其他应用凭证查不到本应用订单（404）
- [ ] 刷新/多标签/并发恢复 → 只交付一次（DB 唯一约束）
- [ ] 超时后沿用同一 attempt 重试，不新开订单
- [ ] 关页/重启后后台能恢复查单与交付
- [ ] 余额不足、过期订单不触发交付
- [ ] 浏览器包、源码、日志、回跳 URL 中无 key / secret / token
- [ ] 分享文本 ≤300 且 URL 完整；不把“已复制”显示成“已发布”
- [ ] 稻米不与法币兑换（路演话术也不能出现“提现/兑换人民币”）

## G Top 10 失败模式与对策

| # | 失败 | 触发概率 | 对策 |
|---|---|---|---|
| 1 | 隧道域名重连变化 → `redirect_uri` 不匹配 → 400 | 高 | 开赛先固定隧道并一次注册多条回调；改域名后先跑 D2 |
| 2 | Rice `return_url` 不能自助修改 | 中 | D3 当场验证；不能改就保留首个域名不动，或让运维（JIANG）改 |
| 3 | serveo 偶发插播 “Serveo - Warning” 页 | 中（实测 7 次里 1 次） | 演示用桌面浏览器 + 预录视频；二维码旁写“如见 Warning 点继续” |
| 4 | 没有测试稻米 / 余额不足 | 高 | 提前领；DEMO 与稻米别混用；备 mock 模式 |
| 5 | 用 discovery 的 authorization_endpoint → 400 JSON | 高 | 硬编码 `www.semi.im/oauth/authorize` |
| 6 | 期待 `id_token` → 库报错 | 中 | 只用 UserInfo 建身份 |
| 7 | code 60 秒过期/重复使用 | 中 | 失败即回 start，不重试同一 code |
| 8 | 付款页不自动回跳，用户关页 | 高 | 回跳 + 后台轮询双通道；订单页可手动“刷新查单” |
| 9 | 并发/刷新导致重复交付 | 中 | `txid`/`order_id` 唯一约束 + 事务 |
| 10 | **评委现场扫码失败**（手机网络/微信内浏览器/隧道抖动） | 高 | ①二维码指向已预热隧道页，进程不退出；②同 WiFi 用 `http://192.168.1.4:19500`（实测 LAN IP，仅非支付页，需临时关 Secure cookie）；③直接放 90 秒录屏 + 本地大屏，扫码仅补充 |

---

**一句话结论**：登录与支付都“接口真实、凭证卡人”，分享完全可做但价值低；**能在明天中午前跑通的是“分享 + 任务读”零凭证链路，登录/支付取决于今天能否拿到 Semi 应用与 Rice 收款应用两个自助注册**；拿不到就切 mock adapter，演示脚本必须双轨可跑。
