---
title: "Umami"
description: "连接 Umami 网站，在 OpenSEO 里查看你的自然搜索流量，并让你的 agent 和 Search Console 数据一起读取。"
---

如果你的网站使用 Umami（Umami Cloud 或你自己的服务器），把它连接起来，就能在项目仪表盘上查看自然流量，并让你的 agent 获得同样的报告。连接是只读的，不消耗额度。

## 连接网站

1. 在 Umami 里以能查看该网站的用户身份登录，打开 **Settings**，再进 **API keys**，创建一个密钥。有只读权限的用户就够了，还能防止密钥改动任何东西。自托管的 Umami 需要 3.4 或更高版本。
2. 在 OpenSEO 里打开项目的 **Project settings**，选 **Integrations** 标签。
3. 在 **Analytics** 下点 **Connect provider**，选 **Umami**。
4. 选 **Umami Cloud** 或 **Self-hosted**，粘贴密钥，点 **Find websites**。自托管实例还要填它的公开 https 地址。
5. 选网站，点 **Connect**。

也可以从项目仪表盘的 **Organic traffic** 卡片开始：选 **Umami**，然后照同样的步骤操作。

一个项目可以同时连接多个分析提供商。当前活跃的那个给仪表盘和你的 agent 提供数据。连接 Umami 会让它成为活跃项，在 Integrations 标签上点 **Make active** 可以切换到另一个。

Umami 不为网站保存时区，它自己的仪表盘按你浏览器的时区显示天数。OpenSEO 也一样：天数按连接该网站的浏览器的时区计算。从另一个时区重新连接即可更改。

OpenSEO 加密保存密钥，只用它读取报告。连接使用建立连接的人的密钥。那个人离开组织后连接会被移除，需要别人重新连接。所有者和管理员可以连接、更改和断开网站。见 [Teams](/docs/teams)。

## 什么算自然搜索

OpenSEO 使用 Umami 自己的 **Organic Search** 渠道：来自搜索引擎（Google、Bing、DuckDuckGo、Ecosia、Baidu、MSN、Brave Search 或 Yandex）、没有付费点击 ID 或付费 UTM medium 的访问。Umami 和 Google Analytics 对流量分组的方式不同，所以两者的数字不会完全一致。

Umami 可以按渠道分组访问，但不能按某个渠道筛选。按页面和按天的数字改为统计来自相同搜索引擎的访问，所以可能与渠道总数略有差异。

## 应用里的 Umami 数据

项目仪表盘上的 **Organic traffic** 卡片显示 Umami 最近 28 天的自然搜索：访问量、访客、页面浏览量和跳出率，附每日图表。

## 用你的助手

连接 [OpenSEO MCP](/docs/mcp) 后，你的 agent 通过与 Google Analytics 相同的分析工具读取 Umami：

- **自然流量概览：**访问量、访客、页面浏览量、跳出率和访问时长，与前一时段对比，附每日趋势。
- **自然搜索着陆页：**搜索访客落到的页面，带访问量和访客。
- **流量获取：**按渠道、按引荐域名，或按广告系列查看访问量。
- **转化：**Umami 没有转化标记，所以你的 agent 看到的是所有渠道的自定义事件，并自行判断哪些是转化。Umami 无法按渠道或着陆页拆分事件。
- **搜索机会：**Search Console 里排第 4 到 20 名的页面，与它们在 Umami 里的自然访问量关联，按值得改进的程度排序。

Google Analytics 的电商、站内搜索、受众和衡量状况报告没有对应的 Umami 版本。

## 连接失败时

- **"Umami rejected this key"** 表示密钥错误或已被删除，或者你的自托管 Umami 低于 3.4、没有 API 密钥功能。创建一个新密钥，或升级 Umami。
- **"This key can't see any Umami websites"** 表示该密钥的用户无法查看任何网站。在 Umami 里给该用户网站访问权限。
- **"OpenSEO can't reach that address"** 表示自托管地址不是公开的 https 地址。
- **"This OpenSEO install can connect Umami Cloud only"** 出现在 OpenSEO 的 Docker 版上，它无法连接自托管的 Umami。请改为连接 Umami Cloud 网站。

## 自托管

在 Every App 网关上，网关为所有应用保存一个 Umami 密钥，所以成员只需选实例和网站。所有者或管理员用 `pnpm everyapp secret set UMAMI_API_KEY UMAMI_HOST` 设置它。`UMAMI_HOST` 是自托管 Umami 的主机，比如 `umami.example.com`，Umami Cloud 则为 `api.umami.is`。

其他自托管的 OpenSEO 安装用 `BETTER_AUTH_SECRET` 加密保存的 Umami 密钥，这和加密 Google token 用的是同一个密钥。Cloudflare 密码设置会自动创建一个。否则，把它设成至少 32 个字符的随机字符串（比如 `openssl rand -hex 32`）并保留好：改了它会让已保存的密钥无法读取，每个项目都得重新连接 Umami。
