---
title: "OpenSEO 里的网页研究，由 Context.dev 驱动"
description: "由 Context.dev 驱动的十一个全新 MCP 工具，带来实时网页搜索、抓取、截图、站点阅读器、研究型回答、样式指南，以及公司和人物搜索。"
author: "Carter Smith"
date: "2026-12-08"
ogImage: "/blog/web-research-mcp-tools/openseo-context.png"
---

连接到 OpenSEO 的智能体现在可以访问整个互联网上的丰富数据了。[OpenSEO MCP](/zh-cn/docs/mcp) 新增了十一个网页研究工具：搜索网页，带 SEO 标签读取页面，截图，提取 JSON，或使用站点阅读器（Reddit、G2、应用商店、Google Maps、Yelp、TikTok 和 Instagram），绘制或抓取站点，运行带来源的研究，读取站点的样式指南，以及查找新闻、品牌、公司和人物。它们和你的排名、外链数据在同一个连接里，共用同一套积分。

我们使用 [Context.dev](https://www.context.dev) 构建了这些工具。Context.dev 是面向 AI 智能体和开发者的网页数据 API，在一个 API 后面处理浏览器渲染、抓取和爬取，把实时网页、搜索结果、新闻和公司数据变成干净的 Markdown 和结构化输出。

把实时网页数据和 SEO 数据放在一起，让 OpenSEO 的[报告](/zh-cn/docs/reports)质量更高。你的智能体可以阅读它正在分析的页面，并从整个网页获取最新背景，所以它的建议建立在那些网站上真正存在的内容上。如果你还没把智能体接到 OpenSEO，可以先看[智能体设置指南](/zh-cn/docs/agent-setup)。

## 11 个网页抓取、搜索和研究 MCP 工具

| 工具                     | 作用                                                                                                                   | 积分                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `search_web`             | 搜索网页并返回每条结果的摘要                                                                                           | 每 10 条结果 3 积分     |
| `scrape_page`            | 把页面读成带 SEO 标签的 Markdown，截图，提取 JSON，或读取 Reddit、G2、应用商店、Google Maps、Yelp、TikTok 和 Instagram | 2（带 JSON 为 6）       |
| `map_website`            | 列出一个网站的 URL 和标题，最多 500 个                                                                                 | 2                       |
| `crawl_website`          | 一次调用最多读取网站的 25 个页面                                                                                       | 每 10 页 12 积分        |
| `research_web`           | 在整个网页上研究，并按你指定的 JSON 结构返回带来源的答案                                                               | 12（快速），116（深度） |
| `search_news`            | 按主题、公司或域名查找新闻                                                                                             | 每 10 篇文章 2 积分     |
| `get_brand_profile`      | 按域名或名称获取公司的描述、行业、社交账号和 logo                                                                      | 12                      |
| `get_website_styleguide` | 提取网站的颜色、字体、间距、阴影和组件样式                                                                             | 12                      |
| `search_companies`       | 用自然语言描述查找公司和相似公司                                                                                       | 3（快速），12（深度）   |
| `search_people`          | 用自然语言查询或精确的职位、公司条件查找人物                                                                           | 12（快速），58（深度）  |
| `enrich_person`          | 根据 URL、工作邮箱或姓名查找一个人的资料和工作经历                                                                     | 24                      |

1,000 积分 = 1 美元（[定价](/zh-cn/pricing)）。出错的调用，以及没有找到匹配结果的搜索或查询免费。要检查站点的 SEO 问题，请改用 `run_site_audit`。

## 例子：用 AI 智能体做一份竞品替代品报告

这样问你的智能体：

```text
I want to rank for "<competitor> alternatives".
Read the top results, pull real complaints from G2 and Reddit, compare current
pricing for the top 5 options, and find editors at sites that link to <competitor>.
Save it as a report styled like my site.
```

它通过 OpenSEO 获取 SERP 和外链，用 `scrape_page` 阅读排名靠前的页面、G2 评论和 Reddit 讨论，用 `research_web` 对比价格，用 `search_people` 找到编辑，再用 `get_website_styleguide` 获取你网站的字体和颜色，最后保存报告。

## 使用网页研究的 SEO 智能体技能

- [外链挖掘](/zh-cn/docs/skills/link-prospecting)查找潜在客户的联系方式页和投稿页，并阅读作者署名。
- [竞品分析](/zh-cn/docs/skills/competitor-analysis)阅读竞品有排名的页面，并梳理他们发布的内容。
- [SEO 项目设置](/zh-cn/docs/skills/seo-project-setup)根据你的网站、竞品、评价和论坛研究你的定位。
- [SEO 教练](/zh-cn/docs/skills/seo-coach)知道什么时候该用哪个工具。

## 连接 OpenSEO MCP，或用 Context.dev 自托管

工具地址是 `https://app.seodeck.dev/mcp`。第一次用 OpenSEO MCP？按照[设置指南](/zh-cn/docs/mcp)操作，然后[更新你的技能](/zh-cn/docs/skills/setup)。

想自托管？把 `CONTEXT_API_KEY` 设置为 [Context.dev](https://www.context.dev) 的 API key（[自托管指南](/zh-cn/docs/self-hosting)）。
