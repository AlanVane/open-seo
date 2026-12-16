---
title: "PostHog"
description: "连接 PostHog 项目，在 OpenSEO 里查看你的自然搜索流量，并让你的 agent 和 Search Console 数据一起读取。"
---

如果你的网站使用 PostHog 而不是 Google Analytics，把它连接起来，就能在项目仪表盘上查看自然流量，并让你的 agent 获得同样的报告。连接是只读的，不消耗额度。

## 连接项目

1. 在 PostHog 里创建一个[个人 API 密钥](https://us.posthog.com/settings/user-api-keys)，带 **Project: Read** 和 **Query: Read** 权限。EU Cloud 则在 [eu.posthog.com](https://eu.posthog.com/settings/user-api-keys) 创建。
2. 在 OpenSEO 里打开项目的 **Project settings**，选 **Integrations** 标签。
3. 在 **Analytics** 下点 **Connect provider**，选 **PostHog**。
4. 选你的区域（US Cloud、EU Cloud 或 Self-hosted），粘贴密钥，点 **Find projects**。自托管实例还要填它的公开 https 地址。
5. 选 PostHog 项目，点 **Connect**。

也可以从项目仪表盘的 **Organic traffic** 卡片开始：选 **PostHog**，然后照同样的步骤操作。

一个项目可以同时连接 PostHog 和 Google Analytics。当前活跃的那个给仪表盘和你的 agent 提供数据。连接 PostHog 会让它成为活跃项，在 Integrations 标签上点 **Make active** 可以切换回去。

OpenSEO 加密保存密钥，只用它读取报告。连接使用建立连接的人的密钥。那个人离开组织后连接会被移除，需要别人重新连接。所有者和管理员可以连接、更改和断开项目。见 [Teams](/docs/teams)。

## 什么算自然搜索

OpenSEO 使用 PostHog 自己的 **Organic Search** 渠道：来自搜索引擎、没有付费点击 ID 或付费 UTM medium 的会话。PostHog 和 Google Analytics 对流量分组的方式不同，所以两者的数字不会完全一致。

## 应用里的 PostHog 数据

项目仪表盘上的 **Organic traffic** 卡片显示 PostHog 最近 28 天的自然搜索：会话、访客、页面浏览量和跳出率，附会话图表。天数按 PostHog 项目的时区计算。

## 用你的助手

连接 [OpenSEO MCP](/docs/mcp) 后，你的 agent 通过与 Google Analytics 相同的分析工具读取 PostHog：

- **自然流量概览：**会话、访客、页面浏览量、跳出率和会话时长，与前一时段对比，附每日或每周趋势。
- **自然搜索着陆页：**搜索访客落到的页面，带相同的指标。
- **流量获取：**按渠道、按引荐域名和 UTM source 与 medium，或按广告系列查看会话。
- **转化：**PostHog 没有转化标记，所以你的 agent 按事件或着陆页查看你的自定义事件（名称不以 `$` 开头的事件），并自行判断哪些是转化。
- **搜索机会：**Search Console 里排第 4 到 20 名的页面，与它们在 PostHog 的着陆页流量关联，按值得改进的程度排序。

Google Analytics 的电商、站内搜索、受众和衡量状况报告没有对应的 PostHog 版本。

## 连接失败时

- **"PostHog rejected this key"** 表示密钥错误、已被删除，或者无法读取项目和运行查询。创建一个带 **Project: Read** 和 **Query: Read** 的新密钥。
- **"Use a personal API key"** 表示你粘贴的是项目 API 密钥（以 `phc_` 开头）。那种密钥只能发送事件。个人 API 密钥以 `phx_` 开头。
- **"This key can't see any PostHog projects"** 表示该密钥被限制在其他项目或另一个组织。在 PostHog 里修改密钥的权限。
- **"OpenSEO can't reach that address"** 表示自托管地址不是公开的 https 地址。
- **"This OpenSEO install can connect PostHog Cloud only"** 出现在 OpenSEO 的 Docker 版上，它无法连接自托管的 PostHog。请改为连接 PostHog Cloud 项目。

## 自托管

在 Every App 网关上，网关为所有应用保存一个 PostHog 密钥，所以成员只需选区域和项目。所有者或管理员用 `pnpm everyapp secret set POSTHOG_PERSONAL_API_KEY` 设置它，使用你项目所在区域、带 **Project: Read** 和 **Query: Read** 的密钥。从那里无法连接自托管的 PostHog。

其他自托管的 OpenSEO 安装用 `BETTER_AUTH_SECRET` 加密保存的 PostHog 密钥，这和加密 Google token 用的是同一个密钥。Cloudflare 密码设置会自动创建一个。否则，把它设成至少 32 个字符的随机字符串（比如 `openssl rand -hex 32`）并保留好：改了它会让已保存的密钥无法读取，每个项目都得重新连接 PostHog。
