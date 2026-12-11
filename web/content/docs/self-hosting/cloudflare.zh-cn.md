---
title: "Cloudflare 自托管"
description: "把 OpenSEO 部署到你自己的 Cloudflare 账户，用于公网、多设备或团队使用。"
---

把 OpenSEO 托管在 Cloudflare 上，跨多设备或与团队一起做公网自托管。一条部署命令配好一切。在 Cloudflare 免费套餐上就能跑，但有[限制](#workers-free-plan-limits)：站点审计最多约 40 页。站点审计里的 JavaScript 渲染需要付费 Workers 套餐。

登录用邮箱加密码的账户：第一个访问者创建管理员账户，队友从邀请链接加入，MCP 客户端（Claude、ChatGPT、Codex、Cursor）也用同样的账户登录，Cloudflare 里不用设置。更安全的做法是在应用前面放 [Cloudflare Access](#cloudflare-access-the-most-secure-option)，让 Cloudflare 在请求到达 OpenSEO 前检查每个请求。它要多一些设置。

## 准备

- **Node 22.6 或更新**，加 **pnpm**（`corepack enable` 会装好）。
- **一个开了 R2 的 Cloudflare 账户。**开通 R2 需要绑一个付款方式，免费额度内也一样——没用过 R2 的话，去 Cloudflare 控制台打开一次 `R2`。
- **一个 workers.dev 子域。**新账户没有，直到你去控制台打开一次 `Workers & Pages`；没有它，下面的引导步骤会报 "You need a workers.dev subdomain"。这个子域会成为你 OpenSEO 地址的一部分。
- **一个 DataForSEO 账户**——见 [DataForSEO API 密钥设置](/docs/self-hosting#dataforseo-api-key-setup)。

## 1) 克隆你的 OpenSEO 仓库

想要自己控制的仓库，先在 GitHub 上 fork `every-app/open-seo`，然后克隆到本地：

```bash
git clone https://github.com/YOUR_GITHUB_USER/open-seo.git
cd open-seo
corepack enable
pnpm install
```

不需要 fork 就直接克隆上游仓库：

```bash
git clone https://github.com/every-app/open-seo.git
cd open-seo
corepack enable
pnpm install
```

## 2) 登录 Cloudflare（一次）

```bash
pnpm alchemy login deploy/alchemy/alchemy.run.ts # 默认范围就够
pnpm alchemy cloudflare bootstrap                # 把 alchemy 的状态存储 Worker 部署到你的账户
```

## 3) 创建 `.env.selfhost`

复制模板，设好 `DATAFORSEO_API_KEY`；其他都可选：

```bash
cp deploy/.env.selfhost.example .env.selfhost
```

## 4) 部署

```bash
pnpm deploy:selfhost --yes
```

这一步会开通 D1 数据库、KV 命名空间和 R2 存储桶，应用数据库迁移，部署 Workers，并生成会话密钥。密钥保存在你账户里 Alchemy 的状态中，所以之后的部署不会让大家掉线。

AI Visibility 用你的 `DATAFORSEO_API_KEY`；跟踪的问题发给 DataForSEO，费用由供应商直接计。setup research、Prompt Research 和生成的提示词建议需要设 `OPENROUTER_API_KEY`。部署会配置后台采集和一个五分钟一次的定时器，分发到期的每天、每周或每月检查。应用在检查或定时开始前显示采集成本。见 [AI Visibility 指南](/docs/ai-visibility)。

## 5) 创建你的账户

1. 打开部署结束时打印的 Worker 地址。
2. 创建管理员账户。部署一结束就做：第一个账户存在后注册就关闭，在那之前，任何找到这个地址的人都能占了这个安装。
3. OpenSEO 打开时带一个默认项目。把你的网站加进去就能开始了。

## 让队友访问 OpenSEO

从 Team settings 邀请。应用会复制一个邀请链接；受邀邮箱用这个链接建自己的账户，加入你的工作区。没有邮件发送，链接要你自己发。所有人在同一个共享工作区里，看到同样的项目。

## 连接 MCP 客户端

MCP 客户端连到 `https://YOUR_WORKER_HOSTNAME/mcp`，用你的 OpenSEO 账户登录，和连托管服务一样。按 [MCP 设置指南](/docs/mcp)操作，把里面的托管地址换成你的 Worker 地址。

## 用自己的域名

想用自己的主机名跑 OpenSEO，在 `.env.selfhost` 里设 `CUSTOM_DOMAIN=seo.example.com` 再部署。域名必须是同一个 Cloudflare 账户上的一个 zone；部署会把它挂到 Worker 上，并创建 DNS 记录和证书。不要改成在 Cloudflare 控制台里添加域名：每次部署都会移除 `CUSTOM_DOMAIN` 没点名的自定义域名。

两种登录方式都能用：

- **密码账户：**登录和 MCP 客户端之后只在那个地址上可用，所以尽量在创建账户之前先设好。之后再改会把所有人登出，MCP 客户端要在新地址上重连。
- **Cloudflare Access：**部署会把域名加进它创建的 Access 应用，所以同一份邮箱名单同时保护自定义域名和 `workers.dev` 地址。Access 应用是你自己管的（设了 `TEAM_DOMAIN` 和 `POLICY_AUD`）的话，手动把主机名作为另一个 public hostname 加进去。

## 忘了密码？

没有邮件发送，所以由运维者在终端重置密码。见 GitHub 上的[管理账户](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_CLOUDFLARE_OPERATIONS.md#manage-accounts)。

## 更新到最新版本

```bash
git pull        # 或者：fork 过就 git fetch upstream && git merge upstream/main
pnpm install
pnpm deploy:selfhost --yes
```

## Cloudflare Access：最安全的选项

设 `AUTH_MODE=cloudflare_access` 后，Worker 由 Cloudflare 自己的登录保护：每个请求在 Cloudflare 边缘先检查，再到 OpenSEO，只有你列出的邮箱能进来。它要多一个登录范围、一个 Zero Trust team（通常会自动创建），以及 MCP 客户端能连接前的 Zero Trust 设置，所以预期更多设置。第一次部署前就选好登录方式；两种方式各存各的用户记录。

1. 在 `.env.selfhost` 里设 `AUTH_MODE=cloudflare_access` 和 `ACCESS_ALLOWED_EMAILS`（逗号分隔）。
2. 给你的 Cloudflare 登录加 `access:write` 范围：运行 `pnpm alchemy login deploy/alchemy/alchemy.run.ts --configure`，对 "Customize OAuth scopes?" 回答 yes，在默认项之外选上 `access:write`。
3. 运行 `pnpm deploy:selfhost --yes`。部署会创建保护 Worker 的 Cloudflare Access 应用（只放行 `ACCESS_ALLOWED_EMAILS` 里的人）。账户还没有 Zero Trust team 的话，会自动建一个，以你的 workers.dev 子域命名。账户从没开过 Zero Trust 的话，部署会停下来：打开 [one.dash.cloudflare.com](https://one.dash.cloudflare.com)，选 Free 套餐（Cloudflare 会建 team），再跑一次部署。

打开打印出来的地址，用 Cloudflare Access 登录。第一次部署后 Access 可能要约 2 分钟才生效；在那之前地址可能不带 Cloudflare 登录就能打开，但 OpenSEO 仍会拒绝没有 Access 令牌的请求。加队友就是把邮箱加进 `ACCESS_ALLOWED_EMAILS` 再重新部署。MCP 客户端需要 Access 应用开 Managed OAuth；见 GitHub 上的[通过 Cloudflare Access 连接 MCP 服务器](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_CLOUDFLARE_OPERATIONS.md#through-cloudflare-access)。

密码账户出现之前创建的部署在 `.env.selfhost` 里没有 `AUTH_MODE`，这仍然表示 Cloudflare Access，所以它们照常工作。

## Workers 免费套餐限制

Workers 免费套餐上的一个 Cloudflare Workflow 每次运行最多发 50 个对外请求。每个站点审计跑成一个 Workflow，所以一次审计加载约 40 页后就停下。AI 可见度的设置和检查也会以同样方式失败，报 "Too many subrequests"。在 Workers 付费套餐上，`pnpm deploy:selfhost` 把限制提到每次运行 1,000,000 个请求；免费套餐上，部署会说明这一点并保留 Cloudflare 的默认值。见 [Workflows 限制](https://developers.cloudflare.com/workflows/reference/limits/)。要完整审计和 AI 可见度，用 Workers 付费套餐或 [Docker](/docs/self-hosting/docker)。

## 站点审计

**Shopify 爬虫访问：**保存 Shopify 店铺创建的爬虫访问签名，需要在 `.env.selfhost` 里设 `CRAWLER_ACCESS_SECRET`，至少 32 个随机字符（比如 `openssl rand -hex 32` 的输出），然后 `pnpm deploy:selfhost --yes`。设好后别改：改了会让已保存的签名读不出来。

## GitHub 上的更多指南

- [Operations](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_CLOUDFLARE_OPERATIONS.md)：管理账户、MCP 客户端、站点审计的 JavaScript 渲染、遥测等日常任务。
- [Legacy deployments](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_CLOUDFLARE_LEGACY.md)：用已停用的 Deploy 按钮或手动 Wrangler 流程创建的安装的维护。
