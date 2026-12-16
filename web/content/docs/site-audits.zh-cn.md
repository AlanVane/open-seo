---
title: "站点审计"
description: "爬取网站排查 SEO 问题，读取结果，处理被拦截或不完整的爬取。"
---

站点审计爬取你的网站，对读到的每一页检查 SEO 问题，比如死链、缺失的标题、重定向链，以及 Google 无法收录的页面。爬取本身不消耗额度。

## 启动审计

刚接触？[SEO 审计工具](/features/site-audit)页面展示了完成后的审计是什么样。

1. 在项目侧栏的 My Site 下打开 **Site Audit**。
2. 输入起始 URL。裸域名如 `example.com` 也可以。
3. 设置 **Max pages**。默认是 50。
4. 打开需要的选项：
   - **Include Lighthouse** 测量速度和其他 Lighthouse 分数。它测试最多 10 个页面，找到的每种页面模板各测一个，桌面和移动都测。
   - **Render JavaScript** 在检查前把每个页面加载进浏览器。网站用 JavaScript 生成内容、爬虫只看到空页面时打开它。速度较慢。
5. 要跳过站点的一部分，打开 **Advanced**，在 **Exclude paths** 下列出路径。见[排除路径](#exclude-paths)。
6. 点 **Start Audit**。

项目仪表盘上的 **Scan my website** 按钮会对项目网站启动一次 50 页审计，两个选项都打开。

## 爬取的工作方式

爬虫从你的 URL 出发，读取 `robots.txt` 和你的 sitemap，然后沿链接逐页跟进。爬取不离开你网站的主机：`www.example.com` 和 `example.com` 算同一个站点，其他子域会被跳过。`robots.txt` 禁止的页面也会被跳过。

网站页面数超过 **Max pages** 时，审计会为 sitemap 里的每个页面留出名额。只通过链接发现的页面（比如标签归档）填剩余名额。

爬虫以 `OpenSEO-Audit` 标识自己。被防火墙或防爬服务拦截时，见 [OpenSEO-Audit crawler](/docs/crawler) 了解如何放行。

审计运行时，页面显示进度和已爬取的页面。没有取消按钮；删除运行中的审计即可停止它。

## 排除路径

用审计表单 **Advanced** 下的 **Exclude paths**，让爬虫别进入不想审计的部分，比如博客归档、站内搜索结果或购物车页面。每行一条路径，最多 20 条。

每行与 URL 路径和查询串的开头匹配，规则和 `robots.txt` 里的 `Disallow` 一样：

| 你输入     | 跳过的内容                                                    |
| ---------- | ------------------------------------------------------------- |
| `/blog/`   | `/blog/` 下的所有页面。`/blog` 本身仍会被爬取。               |
| `/blog`    | 所有以 `/blog` 开头的路径，包括 `/blog-news`。                |
| `/*/print` | `*` 匹配任意字符，所以会跳过 `/docs/guide/print` 等更多路径。 |
| `/*?sort=` | 查询串以 `sort=` 开头的所有 URL。                             |
| `/*.pdf$`  | `$` 表示 URL 结尾，所以只跳过以 `.pdf` 结尾的 URL。           |

路径区分大小写。审计起始 URL 不能被排除。

被排除的页面不会被抓取，也不计入 **Max pages**，所以不会出现在 **Pages** 或 **Issues** 下。指向它们的链接不会被检查，因此永远不会报成死链。含排除路径的审计不运行孤岛页面检查，因为审计看不到被跳过页面上的链接。

结果页会列出审计跳过的路径。

## 读取结果

- **Issues** 按严重程度分组：Critical、Warning 和 Info。打开一个问题可以看到它的含义、修复方法和最多 100 个受影响的 URL。
- **Pages** 列出每个页面的状态码、标题、H1、字数、图片和速度。按 **Crawl result** 筛选，找到失败、被拦截或触发限速的页面。
- 跑过 Lighthouse 时出现 **Performance**。点某条结果的 **View issues** 查看 Lighthouse 在该页面发现了什么。

用 **Export** 把结果发到 Google Sheets，或下载 CSV、JSON。

历史审计列在 **Previous Audits** 下，点 **View** 打开。要验证修复效果，重新启动一次审计；没有重跑按钮。

## 审计结果看起来不对时

- **"No issues found."** 先别急着信，打开 **Pages**，把 **Crawl result** 设为 **Failed** 或 **Blocked**。如果冒出很多页面，说明爬虫读不了它们，自然没东西可查。
- **"This site's bot protection blocked our crawler."** 你的防火墙或 Cloudflare 之类的服务拦停了爬取。按 [OpenSEO-Audit crawler](/docs/crawler) 里的步骤放行爬虫。Shopify 商店在 Shopify 后台的 Online Store > Preferences > Crawler access 下创建签名。然后打开 **Project settings**，选 **Integrations** 标签，在 **Shopify** 卡片上点 **Connect**，粘贴签名。
- **"Shopify refused our crawler."** Shopify 用 HTTP 429 (Too Many Requests) 回应了爬虫。点 **Re-run with Render JavaScript** 在浏览器里重跑一次，通常能通过。费用显示在按钮旁边。一个页面都没抓到的审计在列表里标为 **Blocked**。
- **"The crawl stopped early because of the site's rate limit."** 你的服务器持续用 HTTP 429 (Too Many Requests) 回应。放行爬虫，或跑一次更小的审计。
- **"This audit stopped early after N pages."** 结果覆盖停止前已读取的页面。
- **"Crawl stopped early: page limit."** **Issues** 下的这条警告表示审计在访问完所有发现的 URL 之前达到了 **Max pages**，结果只覆盖部分站点。打开它可以看到还剩多少 URL。用更高的上限重新审计，或[排除路径](#exclude-paths)跳过不需要审计的部分。

## 限制

| 套餐   | 每次审计页数 | 同时运行的审计 |
| ------ | ------------ | -------------- |
| 免费   | 50           | 5              |
| 付费   | 10,000       | 无限制         |
| 自托管 | 10,000       | 无限制         |

托管账户对保留的审计总大小也有限额。看到 "You've reached audit capacity for your account" 时，从 **Previous Audits** 里删掉旧审计腾出空间。所有者和管理员可以删除审计。

## 额度

- **爬取和检查页面：**不消耗额度。
- **Lighthouse：**每次审计最高约 $0.14。
- **Render JavaScript：**开始前表单会显示 "Costs up to" 的金额，约每 1,000 页 $1.28。启动需要等额的额度。费用超出预期时审计会停止。

仪表盘的 **Scan my website** 两个都开，所以会消耗几美分额度。

## 用你的助手

让 agent 用 [OpenSEO MCP](/docs/mcp) 跑审计。它可以用 `run_site_audit` 启动、检查进度、读取问题、页面和 Lighthouse 结果。从 agent 发起时 Lighthouse 默认关闭，除非你要求；超过套餐页数上限的请求按上限执行。它还可以传 `excludePaths` 跳过某些部分。

[SEO Audit](/docs/skills/seo-audit) 技能会跑审计、和你一起读结果，并写一份报告，列出最重要的 1 到 3 个修复。要手工过一遍的清单，见 [technical SEO audit checklist](/library/site-audit/technical-seo-audit-checklist)。

## 自托管

自托管审计最多可爬 10,000 页，Lighthouse 用你自己的 DataForSEO 密钥。渲染取决于托管方式：

- **Docker** 没有浏览器，渲染需要 `CONTEXT_API_KEY` 里的 Context.dev API 密钥。见 GitHub 上的[站点审计中渲染 JavaScript](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_CLOUDFLARE_OPERATIONS.md#render-javascript-in-site-audits)。
- **Cloudflare** 渲染需要 Workers Paid 套餐。Workers Free 套餐下审计还会停在约 40 页。见 [Workers Free plan limits](/docs/self-hosting/cloudflare#workers-free-plan-limits)。
