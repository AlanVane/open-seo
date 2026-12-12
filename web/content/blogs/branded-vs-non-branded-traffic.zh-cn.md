---
title: "品牌词与非品牌词流量：在 Search Console 里量出 SEO 真正赚到的部分"
description: "Google 现在给 Search Console 的每条查询标注品牌词或非品牌词。本文讲怎么滤掉你的品牌名、读出 SEO 真正赚到的部分，并对发生变化的关键词采取行动。"
author: "Jeremy Rivera"
date: "2026-11-21"
---

你这个月 Search Console 的点击涨了 13%。先把数字写进报告之前，问问其中多少人输入的是你的公司名。他们本来就认识你。一条播客提及、一通销售电话或一条广告把他们送来，SEO 只需要站在门口。

非品牌词流量是搜索里这样的部分：有人在找你卖的东西，从没提你的名字，却还是找到了你。这才是 SEO 真正赚到的数字。Google 现在替你标好了：在符合条件的站点上，每条 Search Console 查询都带着品牌词或非品牌词的标注，OpenSEO 在 GSC Insights 里用一个下拉框显示这个拆分。

本指南讲怎么滤掉品牌词、拿到之后读什么，以及这个标签哪里会出错。它基于我在 Google 把标签加进 Search Console API 那一周、对 94 个 Search Console 资源做的一次研究，外加三位替客户报告这一拆分的 SEO 的建议。如果你想让代理替你拉数字，先连接 [OpenSEO MCP](/docs/mcp)。

![OpenSEO GSC Insights 的 Search Performance 视图：Branded 下拉从 All queries 切到 Non-branded，点击从 5,911 降到 3,368，图表按上一期重绘](/blog/branded-vs-non-branded-traffic/branded-filter-openseo.webp "在 OpenSEO GSC Insights 里滤掉品牌词查询")

## 目录

- [为什么你的总点击量夸大了 SEO 的成果](#为什么你的总点击量夸大了-seo-的成果)
- [如何在 OpenSEO 里滤掉品牌词查询](#如何在-openseo-里滤掉品牌词查询)
- [为什么 Google 的标签胜过品牌词正则](#为什么-google-的标签胜过品牌词正则)
- [Search Console 藏起来的流量大部分是非品牌词](#search-console-藏起来的流量大部分是非品牌词)
- [Branded 筛选器什么都不显示时](#branded-筛选器什么都不显示时)
- [标签会认错的情形](#标签会认错的情形)
- [拿非品牌词视图做什么](#拿非品牌词视图做什么)
- [让你的代理拉取这个拆分](#让你的代理拉取这个拆分)

## 为什么你的总点击量夸大了 SEO 的成果

拿上面动图里的演示项目来说。计入全部查询时，它在 28 天里拿到 5,911 次点击，比上一期涨 13.4%。把 Branded 筛选器切到 Non-branded，同一时间窗显示 3,368 次点击，涨 4.4%。

从这两个百分比倒推：

- 总点击涨了约 700。
- 非品牌词点击涨了约 140。
- 品牌词点击涨了约 560，一个月约 28%。

每五个新点击里有四个来自早就知道你名字的人。这对业务可能是好消息，但它几乎说明不了内容、内链或技术修复起了什么作用。

Structural SEO 的 Ernesto Ortiz 给客户做报告时就围着这条线。他在 [Unscripted SEO 播客](https://unscriptedseo.com/ernesto-ortiz-algorithm-updates-only-hurt-the-incomplete-unscripted-seo-podcast/)上解释过原因：

> I report branded versus non-brand traffic. Is non-brand traffic growing or not? Those are people looking for your products and services that aren't aware of your brand.

随后他收得更窄：

> So non-brand traffic on pages that matter, not non-brand traffic on blog pages about who knows what.

记住第二句。筛选器只能把你带到非品牌词流量面前，判断哪些页面重要仍然是你的事。

## 如何在 OpenSEO 里滤掉品牌词查询

Search Console 数据在 OpenSEO 里是只读的，不消耗额度。

1. 在 **GSC Insights** 下连接你的 Search Console 资源。还没连接的话，按 [Search Console 和 Analytics](/docs/google-integrations) 操作。
2. 在 **Refine results** 里把 **Branded** 设为 **Non-branded**。选项有 All queries、Branded 和 Non-branded。
3. 读顶部四个总量：点击、展示、点击率和平均位置，各自对比上一期。
4. 滚动到 **Biggest changes**。它列出自上一期以来点击增减最多的查询，以及位置怎么动的。
5. 点一条查询打开详情。你会看到它自己的曲线和排在它下面的页面，就能看出是哪个 URL 赢得或丢掉了点击。

![OpenSEO GSC Insights 里展开的 Branded 下拉，提供 All queries、Branded 和 Non-branded，下方是 5,911 次点击和 486,242 次展示的总量](/blog/branded-vs-non-branded-traffic/branded-filter-dropdown-openseo.png "OpenSEO GSC Insights 里的 Branded 筛选器")

在盯着任何单条查询之前，先对比两个视图。演示项目里，展示量在 All queries 和 Non-branded 之间几乎不动（486,242 对 454,231），点击却掉了四成多。品牌词搜索在展示里占小头、在点击里占大头，因为搜你名字的人通常点你。把他们滤掉后，点击率从 1.2% 降到 0.7%。这个更低的数字才是你做 CTR 工作的真实起点。

![OpenSEO GSC Insights 只勾选 Clicks 并筛到 Non-branded：3,368 次点击，增长 4.4%，实线对上一期虚线](/blog/branded-vs-non-branded-traffic/non-branded-clicks-vs-previous-openseo.png "非品牌词点击对比上一期")

把 Clicks 之外的指标全关掉，图表会加上一条上一期的虚线。实线落在虚线之下的那些天，就是该去查的日子。

## 为什么 Google 的标签胜过品牌词正则

在 Google 上线这个标签之前，标准做法是在 Looker Studio 或表格里对品牌名跑正则。它有两个问题，标签都解决了。

第一，正则只能看见 Google 给你看的查询。Google 的标签覆盖每一次点击，包括没带查询词的点击，所以品牌词加非品牌词永远等于总量。在我的研究里，在每一个符合条件的站点上，两行标注加起来都正好等于资源总量。

第二，正则只认识你想得到的拼写。Google [这样描述它的标签](https://developers.google.com/search/blog/2025/11/search-console-branded-filter)：

> It includes your website brand name in all languages, typos, and also queries that don't include the brand name but refer to a unique product or service of the site.

可你还是对可见行跑正则的话，它倾向于夸大品牌。在我测过的符合条件站点里，正则份额的中位数是 12.8%，Google 标签是 10.5%。在我自己的一个站点上，正则把 59% 的点击判成品牌词，Google 判的是 30%。可见行夸大品牌，是因为品牌词查询正是 Google 最少隐藏的那类。

## Search Console 藏起来的流量大部分是非品牌词

Search Console 会从很大一部分点击里去掉查询词。我写过[它为什么隐藏你的大部分搜索](/blogs/dark-queries)以及怎么重建它们。品牌标签补上了一个新事实：你现在能看见那些被藏起来的点击里多少是品牌词。

在 2026 年 2 月 21 日至 11 月 15 日之间至少有 30 次点击的 16 个符合条件的站点上，被隐藏点击里判为品牌词的比例中位数是 5%。品牌词和非品牌词点击丢失查询词的比率差别很大：

![柱状图：在中位数站点上，Search Console 对 71% 的非品牌词点击和 27% 的品牌词点击隐藏了查询词](/blog/branded-vs-non-branded-traffic/hidden-clicks-branded-vs-non-branded.png "Search Console 藏起了你大部分非品牌词点击")

品牌词搜索会重复。成千上万的人输入同一个公司名，这些查询过得 Google 的隐私阈值，出现在你的表格里。非品牌词搜索又长又杂，大多数永远拿不到一行。研究里有两个站点是例外：一家餐厅连锁 85% 的隐藏点击是品牌词，一个电商品牌是 51%。当业务本身就是品牌时，人们搜的就是这个名字，隐藏点击跟着走。

实际结果是：非品牌词视图正是缺查询词缺得最多的那个视图。Biggest changes 和查询表会给你头部词，其余变化藏在数得出、叫不出名字的点击里——这正是页面级视图和[暗查询三角定位](/blogs/dark-queries)派上用场的地方。

## Branded 筛选器什么都不显示时

Google 把这个标签[限制](https://developers.google.com/search/blog/2025/11/search-console-branded-filter)在 "top level properties" 和 "sites with a sufficient volume of queries and impressions" 上。资源不符合条件时，Search Console 不返回标注行，也没有任何报错告诉你原因。在断定你的站点没有非品牌词流量之前，先查这几条：

- 用 domain 属性或 `https://example.com/` 这样的根 URL 前缀属性。在我的测试里，`http://` 前缀和子目录前缀从未符合条件。27 个 domain 属性里有 10 个返回了标签；67 个 URL 前缀属性里有 9 个。
- 别只按体量判断。一个三个月只有 62 次点击的根前缀符合了条件，而一个 267 次点击的 domain 属性没有。
- 对比的两个时期都要落在 2026 年 2 月 21 日（标签开始生效）之后。16 个月的时间窗只有其中一段有标注数据。

如果你的站点不符合条件，品牌名正则仍是你的退路。用的时候记住：它会夸大品牌。

## 标签会认错的情形

Google 坦承标签不完美："部分查询偶尔可能被误判。"没有办法纠正它，所以要去核查。

在我运营的一个播客站点上，Google 把搜索 "unscripted small business podcast" 判为非品牌词，尽管 Unscripted 就是节目名。标签最容易认错的是：

- 同时也是普通词的品牌名，比如 "unscripted"
- 你的品牌名加上平台或集成名
- Google 没和你关联起来的近似拼写

核查方法：把筛选器设为 Non-branded，按点击读前 20 条查询。任何包含你的名字、产品名或明显拼错的查询，都是被算成 SEO 成果的品牌词流量。写报告时手动扣掉这些点击。

## 拿非品牌词视图做什么

Zyppy SEO 的 Cyrus Shepard 认为，品牌词那一侧同样有信息量。他在 [Unscripted SEO 播客](https://unscriptedseo.com/cyrus-shepard-brand-signals-disavow/)上说：

> You want to look at, and you can do this yourself in Google Search Console or whatever tool, what percentage of your inbound traffic is branded and compare that to your competitors. And you don't want to be below the average. You want to be above the average.

所以两条线都要追踪，分开画。然后这样用非品牌词视图：

1. 把非品牌词点击当作 SEO 数字报告。品牌词点击放在旁边作为品牌需求，并注明推动它的任何事件：一次发布、一轮广告、一次媒体报道。
2. 在 Non-branded 下打开 Biggest changes，从丢点击最多的查询看起。逐条点开，查现在排在它下面的是哪个页面。如果和上一期不是同一个 URL，通常是你的两个页面在争这条查询。
3. 查是位置动了还是点击率动了。一条位置没掉、点击却掉的查询，指向搜索结果本身：新的 AI Overview、竞争对手更丰富的摘要，或者你自己的标题。
4. 拿增长的那批找模式。五条里有三条是问题式，那就多写这种格式。
5. 有意地做大品牌词那条线。Smarty Marketing 的 Ann Smarty 在[那期播客](https://unscriptedseo.com/ann-smarty-llm-consensus-reddit-brand-control/)里说得直白：先做点实在的事，把你的品牌词查询做扎实，能控制多少结果就控制多少。搜你自己的名字，确认第一页上每一条都是你愿意让买家点开的结果。

Ernesto Ortiz 把两条线放在一起随时间比较是有原因的。在同一期节目里，他还说：

> then you compare non-brand traffic with brand traffic. Is brand traffic going down? Is brand traffic staying somewhat the same or is it growing exponentially?

两条线一起涨的站点在创造需求，也在接住需求。品牌词在涨、非品牌词原地踏步的站点是在吃老本，内容已经带不来新人了。

## 让你的代理拉取这个拆分

连好 [OpenSEO MCP](/docs/mcp) 后，你的代理能从 Search Console 读到同样的品牌词与非品牌词拆分，不消耗额度。把这段粘贴进 Claude、ChatGPT 或任何 MCP 客户端：

```text
Use OpenSEO to pull Search Console data for my project for the last
28 days and the 28 days before.

1. Split clicks and impressions by Google's branded classification.
   Tell me branded vs non-branded clicks for each period and the
   percent change for each.
2. If the split comes back empty, tell me the property is probably
   not eligible, and fall back to a regex on my brand name.
3. For non-branded only, list the 10 queries that lost the most
   clicks. For each, show the page ranking for it now and whether
   its position or its click-through rate changed.
4. List the top 20 non-branded queries by clicks and flag any that
   contain my brand name, a product name or a misspelling of either.
```

只要还有人听说你，你的总点击就会一直涨。非品牌词那条线才是 SEO 必须自己挣来的。写月报时，先查它。
