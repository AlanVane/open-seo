---
title: "Plausible"
description: "连接 Plausible 站点，在 OpenSEO 里查看你的自然搜索流量和目标，并让你的 agent 和 Search Console 数据一起读取。"
---

如果你的网站使用 Plausible（Plausible Cloud 或 Community Edition），把它连接起来，就能在项目仪表盘上查看自然流量，并让你的 agent 获得同样的报告。连接是只读的，不消耗额度。

OpenSEO 通过 Plausible 的 Stats API 读取数据。在 Plausible Cloud 上，Stats API 属于 Business 套餐。Community Edition 需要 3.0 或更高版本。

## 连接站点

1. 在 Plausible 里打开 **Account settings**，再进 **API keys**，创建一个 **Stats API** 密钥。Stats API 密钥只能读取统计数据。
2. 在 OpenSEO 里打开项目的 **Project settings**，选 **Integrations** 标签。
3. 在 **Analytics** 下点 **Connect provider**，选 **Plausible**。
4. 选 **Plausible Cloud** 或 **Community Edition**，粘贴密钥。选 Community Edition 还要填它的公开 https 地址。
5. 按 Plausible 站点列表里显示的样子输入站点域名，比如 `example.com`，并确认时区。时区最初取你浏览器的；选 Plausible 里给该站点设的那个。
6. 点 **Connect**。

也可以从项目仪表盘的 **Organic traffic** 卡片开始：选 **Plausible**，然后照同样的步骤操作。

一个项目可以同时连接多个分析提供商。当前活跃的那个给仪表盘和你的 agent 提供数据。连接 Plausible 会让它成为活跃项，在 Integrations 标签上点 **Make active** 可以切换到另一个。

OpenSEO 加密保存密钥，只用它读取报告。连接使用建立连接的人的密钥。那个人离开组织后连接会被移除，需要别人重新连接。所有者和管理员可以连接、更改和断开站点。见 [Teams](/docs/teams)。

## 什么算自然搜索

OpenSEO 使用 Plausible 自己的 **Organic Search** 渠道：来自搜索引擎、没有付费点击 ID 或付费 UTM medium 的访问。Plausible 和 Google Analytics 对流量分组的方式不同，所以两者的数字不会完全一致。

## 应用里的 Plausible 数据

项目仪表盘上的 **Organic traffic** 卡片显示 Plausible 最近 28 天的自然搜索：访问量、访客、页面浏览量和跳出率，附访问量图表。

## 用你的助手

连接 [OpenSEO MCP](/docs/mcp) 后，你的 agent 通过与 Google Analytics 相同的分析工具读取 Plausible：

- **自然流量概览：**访问量、访客、页面浏览量、跳出率和访问时长，与前一时段对比，附每日或每周趋势。
- **自然搜索着陆页：**搜索访客落到的页面，带访客、访问量、跳出率和访问时长。
- **流量获取：**按渠道、按来源和 UTM medium，或按广告系列查看访问量。
- **转化：**你的 Plausible 目标，带访客、完成数和转化率，可选自然搜索或所有渠道。Plausible 无法按着陆页拆分目标。
- **搜索机会：**Search Console 里排第 4 到 20 名的页面，与它们在 Plausible 里的自然流量关联，按值得改进的程度排序。

Google Analytics 的电商、站内搜索、受众和衡量状况报告没有对应的 Plausible 版本。

## 连接失败时

- **"Plausible rejected this key for that site"** 表示密钥错误或已被删除，或者它不是 Stats API 密钥，或者域名与该密钥账户能读取的站点不匹配。Plausible 对这几种情况给出相同的回应，所以两项都要检查。
- **"This Plausible plan doesn't include the Stats API"** 表示该账户所在的 Plausible Cloud 套餐不含此接口。Stats API 属于 Business 套餐。
- **"OpenSEO can't reach that address"** 表示 Community Edition 地址不是公开的 https 地址。
- **"This OpenSEO install can connect Plausible Cloud only"** 出现在 OpenSEO 的 Docker 版上，它无法连接自托管的 Plausible。请改为连接 Plausible Cloud 站点。

## 自托管

在 Every App 网关上，网关为所有应用保存一个 Plausible 密钥，所以成员只需选实例并输入站点。所有者或管理员用 `pnpm everyapp secret set PLAUSIBLE_API_KEY PLAUSIBLE_HOST` 设置它。`PLAUSIBLE_HOST` 是 Community Edition 的主机，比如 `plausible.example.com`，Plausible Cloud 则为 `plausible.io`。

其他自托管的 OpenSEO 安装用 `BETTER_AUTH_SECRET` 加密保存的 Plausible 密钥，这和加密 Google token 用的是同一个密钥。Cloudflare 密码设置会自动创建一个。否则，把它设成至少 32 个字符的随机字符串（比如 `openssl rand -hex 32`）并保留好：改了它会让已保存的密钥无法读取，每个项目都得重新连接 Plausible。
