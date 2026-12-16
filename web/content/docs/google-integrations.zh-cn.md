---
title: "Search Console 和 Analytics"
description: "把 Google Search Console 和 Google Analytics 4 连到项目，修改或移除连接，在应用里或让 agent 读取数据。"
---

连接 Google Search Console 查看 Google 实测的你网站的点击、展示和排名。连接 Google Analytics 4 查看自然流量。两者都是只读的，都不消耗额度。

## 连接项目

1. 在项目里打开 **Project settings**。项目名旁边的齿轮和项目仪表盘上的按钮都能打开它。
2. 选 **Integrations** 标签。
3. 在 **Google Search Console** 卡片上点 **Connect**。Google Analytics 则在 **Analytics** 下点 **Connect provider**，选 **Google Analytics**。
4. 选你的 Google 账户，在 Google 的页面上授权。所有权限勾选框都保持勾选。
5. 回到 OpenSEO，选择你的站点或媒体资源，点 **Save property**。

Search Console 和 Analytics 分别连接，另一个也照做一遍。托管版 OpenSEO 不需要设置 Google Cloud 项目。

在 Integrations 标签上，Google Analytics 位于 **Analytics** 下，和 [PostHog](/docs/posthog)、[Umami](/docs/umami)、[Plausible](/docs/plausible) 并列。一个项目可以连接多个；当前活跃的那个给仪表盘和你的 agent 提供数据，连接 Google Analytics 会让它成为活跃项。

每个项目连接一个 Search Console 站点和一个 Analytics 媒体资源。Google 账户关联后，其他项目可以直接选它的站点和媒体资源，不用再登录 Google。

连接使用连接者的 Google 账户，卡片上显示该账户的邮箱。你组织里的每个人都能看到数据。那个人离开组织后连接会被移除，需要别人重新连接。

所有者和管理员可以连接、更改和断开项目。见 [Teams](/docs/teams)。

## 更改或移除连接

- **更换媒体资源或账户：**选别的站点或媒体资源，或点 **Add Google account** 用另一个 Google 账户。
- **断开项目：**只移除这个项目的连接。立即生效，没有确认步骤。
- **移除 Google 账户：**打开账户列表点 **Remove**。这会把该账户从你用它连接的所有项目上断开，对话框会列出数量。

## 列表里没有你的网站时

- **"We couldn't find your website"** 表示你选的 Google 账户在 Search Console 里看不到该站点。把站点加进 Search Console，请管理者给你的账户授权，或点 **Use a different Google account**。
- **选不了的 Search Console 媒体资源**需要 Full access 或已验证所有权。请资源所有者给你的账户 Full access，或自己在 Search Console 里验证所有权。
- **"Search Console connection is missing a permission"**（Google Analytics 同理）表示 Google 权限页上有一个勾选框没勾。重新连接并全部勾选。
- 账户旁显示 **"Connection expired"** 表示 Google 把你登出了。点 **Reconnect**。

添加和验证 Search Console 站点的完整流程，见 [How to Set Up Google Search Console](/blogs/google-search-console-setup)。

## 应用里的 Search Console 数据

在项目侧栏的 My Site 下打开 **GSC Insights**。

- **Scope（`All search` / `AI search`）：**在整体搜索表现和仅 Google 生成式 AI 功能（AI Overviews、Search 里的 AI Mode、Discover 的 AI 功能）之间切换。AI 搜索数据从 2026 年 5 月 18 日开始，只显示页面及点击、展示和 CTR（Google 不报告 AI 搜索的查询和平均排名，也不报告 Google News 的 AI 搜索数据）。
- **Date range：**最近 7 天、28 天（默认）或 3 个月。Search Console 数据约滞后 3 天，所以范围截止到 3 天前。
- **Search type：**Web search、Multimodal（Google Lens、Circle to Search 这类基于图片的搜索）、Discover 或 Google News。Multimodal、Discover 和 Google News 只显示页面；Discover 和 Google News 还不显示平均排名。
- **Platform properties：**如果你在 Search Console 里验证了 YouTube、Instagram、TikTok 或 X 媒体资源，可以像网站或网域资源那样为项目选一个。
- **Device and country：**把页面上的所有内容收窄到一台设备或一个国家。
- **Chart：**点击、展示、点击率和平均排名，各与前一时段对比。点指标显示或隐藏它的线。只开一个指标时，图上会加一条前一时段的虚线。
- **Biggest changes：**与前一时段相比点击增加最多的 5 个查询和 5 个页面，以及减少最多的 5 个，附排名变化。
- **Striking distance：**你的最佳页面排第 5 到 20 名的查询，按展示排序，最多 100 条。这些通常是最快能赢的。选中行可以 **Copy keywords**、**Save as keywords** 或 **Track rankings**。
- **Queries** 和 **Pages** 显示每个查询或页面的点击、与前一时段相比的点击变化、展示、点击率和排名。**Change** 里的横线表示 Google 在前一时段返回了 1,000 个查询或页面，每个都有点击，而这条不在其中，所以它当时的点击未知。

点 Queries、Pages 或 Biggest changes 里的一行打开详情：它自己的图表，以及该查询的排名页面或该页面的排名查询。从查询可以 **Save as keyword** 或 **Track rankings**。

点 **Filters** 按 **Page URL** 或 **Query** 筛选。**Contains** 忽略大小写、匹配文本任意位置，所以 `/blog/` 能匹配整个文件夹。**Exactly matches** 比较完整 URL 或查询，含大小写。筛选会作用于图表、biggest changes、striking distance、表格和导出。

**Export** 把 Queries 或 Pages 表格发到 Google Sheets 或 CSV 文件，最多 1,000 行。

## 应用里的 Google Analytics 数据

项目仪表盘上的 **Organic traffic** 卡片显示 Google Analytics 最近 28 天的自然搜索：sessions、活跃用户、互动率和关键事件，附 sessions 图表。更细的数据问你的 agent。

## 用你的助手

连接 [OpenSEO MCP](/docs/mcp) 后，你的 agent 可以读取两者，不消耗额度：

- **Search Console：**按查询、页面、国家、设备或日期查看表现，覆盖 web、web multimodal（用图片发起的搜索，比如 Google Lens）、图片、视频、新闻和 Discover 搜索 —— 另外还有跨 web、web multimodal 和 Discover 的生成式 AI 表现（`scope: "generativeAi"`）—— 最多回溯 16 个月（生成式 AI 从 2026 年 5 月 18 日起）。支持网站、网域以及已验证的社交/视频平台媒体资源（YouTube、Instagram、TikTok 和 X）。还能检查具体网站 URL 是否被收录，一次最多 10 个。[Google Search Console MCP](/google-search-console-mcp) 页面有设置步骤和可以试的问题。
- **Analytics：**自然流量概览、着陆页、页面表现、关键事件、流量获取、电商、站内搜索、受众和衡量状况。概览、着陆页、流量获取和转化工具对 PostHog、Umami 和 Plausible 的工作方式相同。
- **两者结合：**Search Console 里排第 4 到 20 名的页面，附它们的访客在 Analytics 里的行为。

你的 agent 可以列出 Google 账户能看到的站点和媒体资源，并为项目选一个。关联 Google 账户仍要在应用里操作。

想每周用邮件收 Search Console 摘要，见 [Get a Weekly SEO Report Without Building Anything](/blogs/weekly-seo-report)。

## 自托管

自托管 OpenSEO 通过你自己的 Google Cloud OAuth 客户端连接 Google。按 GitHub 上的设置指南操作：

- [Google Search Console](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_GOOGLE_SEARCH_CONSOLE.md)
- [Google Analytics](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_GOOGLE_ANALYTICS.md)
