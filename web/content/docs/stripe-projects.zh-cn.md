---
title: "用 Stripe Projects 添加 OpenSEO"
description: "用 Stripe Projects 在终端里创建 OpenSEO 账户和 API 密钥。"
---

[Stripe Projects](https://projects.dev) 通过 Stripe CLI 配置开发者服务，并把凭据写进你的 `.env`。OpenSEO 以 `openseo/api` 提供。

```bash
stripe projects add openseo/api
```

这条命令会：

- 用你 Stripe 账户的邮箱创建 OpenSEO 账户，或者关联你已有的同邮箱 OpenSEO 账户。Stripe 必须先验证过该邮箱。
- 在该账户里创建 API 密钥
- 把 `OPENSEO_API_KEY` 和 `OPENSEO_API_MCP_URL` 写进你的 `.env`

运行 `stripe projects env` 查看你项目里确切的变量名。添加 OpenSEO 即接受 OpenSEO 的[服务条款](/terms-and-conditions)和[隐私政策](/privacy)。

## 连接你的 agent

把密钥用在托管 MCP 服务器 `https://seo.alanpally.com/mcp` 上。Claude Code：

```bash
claude mcp add --transport http openseo https://seo.alanpally.com/mcp --header "Authorization: Bearer $OPENSEO_API_KEY"
```

Codex CLI：

```bash
codex mcp add openseo --url https://seo.alanpally.com/mcp --bearer-token-env-var OPENSEO_API_KEY
```

其他客户端见[使用 API 密钥连接](/docs/mcp#connect-with-an-api-key)。

## 登录控制台

```bash
stripe projects open openseo
```

会打开一个页面，显示你正在登录哪个账户。点 **Continue** 完成登录。链接只能用一次，十分钟后过期。通过 Stripe Projects 创建的账户没有密码；你可以用同一邮箱的 Google 登录，或用 **Forgot password** 设置密码。

## 额度和套餐

新账户的免费额度和任何 OpenSEO 注册一样。套餐和额度充值由 OpenSEO 在[计费页面](https://seo.alanpally.com/billing)收取，不经过 Stripe Projects。见[定价](/pricing)。

## 轮换或移除密钥

```bash
stripe projects rotate openseo/api
stripe projects remove openseo/api
```

轮换会替换密钥，旧密钥立即失效。移除会吊销密钥，但保留你的 OpenSEO 账户、项目和额度。密钥同样列在 OpenSEO 的 **Settings → API keys** 下。要彻底断开 Stripe，在 **Settings → Connected agents** 下断开 **Stripe Projects**：Stripe 无法再创建密钥，它创建过的密钥也会失效。
