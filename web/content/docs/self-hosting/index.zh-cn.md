---
title: "自托管 OpenSEO"
description: "用 Docker 或 Cloudflare 自己运行 OpenSEO，自带 DataForSEO API 密钥，只为实际用量付费。"
---

OpenSEO 免费开源。自托管意味着应用本身花费 $0：你自带 DataForSEO API 密钥，按 API 用量直接向 DataForSEO 付费。

自托管有两条路径，都用邮箱和密码账户：第一位访客创建管理员账户，其他成员从邀请链接加入。

- **[Docker](/docs/self-hosting/docker)**，跑在自己的服务器或电脑上。预构建镜像几秒内就绪，支持 Coolify、Portainer、Dokploy 等 Compose 平台。
- **[Cloudflare](/docs/self-hosting/cloudflare)**，无需自己维护服务器。一条部署命令把 OpenSEO 装进你自己的 Cloudflare 账户，自带数据库自动备份，免费套餐即可运行。

OpenSEO 也能通过 [EveryApp](https://everyapp.com/docs/apps/openseo) 运行：安装到你的 Cloudflare 账户，登录、团队访问和 DataForSEO 密钥都替你配好。要迁移已经在运行的部署，打开 Settings 点 Move to Every App：它会复制你的项目、历史、报告和 SAM 对话。

对安全要求更高的部署，可以用自己的网络控制替代账户：在 Cloudflare 部署前加 Cloudflare Access，或者让 Docker 部署藏在 Tailscale 或私有网络后、关掉登录。

## DataForSEO API 密钥设置

OpenSEO 用 [DataForSEO](https://dataforseo.com/?aff=255379) 获取 SEO 数据。DataForSEO 是付费的第三方服务，与 OpenSEO 没有关联。连接它需要 API 密钥。

1. 打开 [DataForSEO API Access](https://app.dataforseo.com/api-access?aff=255379)。
2. 在 API Access 页面复制标记为 "Base64" 的 API 凭据。
3. 把它设为环境变量 `DATAFORSEO_API_KEY`：
   - Docker：`deploy/standalone/.env`
   - Cloudflare：`.env.selfhost`
   - 本地开发：`.env.local`

新的 DataForSEO 账户自带 $1 免费额度可以用来测试，最低充值 $50。成本估算见[定价](/pricing)。自托管的成本略低一些，因为托管服务对 DataForSEO 请求加收 28% 的费用。

## 可选功能

### Google Search Console

Search Console 是可选的，自托管部署里用你自己的 Google OAuth 客户端即可启用。一次性设置约需 10 分钟，见 [GitHub 上的 Google Search Console 指南](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_GOOGLE_SEARCH_CONSOLE.md)。

### Google Analytics

Google Analytics 同样可选，也用你自己的 Google OAuth 客户端，见 [GitHub 上的 Google Analytics 指南](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_GOOGLE_ANALYTICS.md)。
