---
title: "两个层面，两条时间线"
description: "被 LLM 推荐是两个独立的问题，走的是不同的钟。其中一个这个季度动不了。另一个是一份有限的页面清单，这周就能改。"
author: "Jeremy Rivera"
date: "2026-09-04"
---

今年八月，我在自己的播客网站上发布了六个 markdown 伴随文件，让 AI 爬虫有便宜又干净的东西可读。然后我在自己的服务器上做了一次对照测试，发现 unscriptedseo.com 对 GPTBot 的每一个请求都返回 429——而同一个 IP 连续八次给浏览器返回 200。

我花了一周优化内容，对着的是一扇锁着的门。

这就是这篇文章的论点。被 LLM 推荐是两个问题，它们走的是不同的钟，而市面上卖的大部分"解决方案"，对付的恰恰是你动不了的那一半。

想让代理跑下面的审计，先连接 [OpenSEO MCP](/docs/mcp)，它才能拉取你的实时排名和 Search Console 数据。

## 目录

## 两个层面

助手提到你的产品时，出处只有两个地方之一。

第一个是模型已经知道的东西。"人人都知道 Ahrefs、Semrush、SE Ranking" 说的就是这里。它在训练时定型，按模型厂商的日程更新。

第二个是助手在回答你时现取的内容。那是对开放网络的一次实时读取，你今天就能在这上面下功夫。

![一张双栏示意图，标题为 Two Surfaces, Two Timelines。左栏 Training data 置灰，标注 years, no lever this quarter，说明成熟工具名的所在；右栏 Retrieved pages 高亮，标注 this month, entirely workable，说明那个由大约四十个页面组成、决定任何品类的实时索引。](/blog/two-surfaces-two-timelines/two-surfaces-two-timelines.png)

OpenAI 把第二个层面写得明明白白，措辞值得细读：

> ChatGPT search typically rewrites your query into one or more targeted queries that it sends those providers.

由此推出两件事。你的页面不是在和用户输入的原话匹配，而是在和一段你永远看不到的改写匹配。而且 OpenAI 明说了["placement is not guaranteed"](https://help.openai.com/en/articles/9237897-chatgpt-search)（排名无法保证），还给出了前提：要让网站有资格被收录，需要允许 OAI-Searchbot 抓取。

Google 描述了它自己的版本：一种[query fan-out 技术](https://developers.google.com/search/docs/appearance/ai-features)，会发出"multiple related searches across subtopics and data sources"（跨子话题和数据源的多个相关搜索），并表示出现在 AI Overviews 或 AI Mode 里没有额外要求。

Perplexity 在它的[爬虫文档](https://docs.perplexity.ai/guides/bots)里把两个层面分得很清楚。PerplexityBot 的存在是"to surface and link websites in search results"（在搜索结果中呈现并链接网站），"not used to crawl content for AI foundation models"（不用于为 AI 基础模型抓取内容），而 Perplexity-User 在生成回答时实时抓取页面。

检索这一半归结为三步：一次抓取、一次改写、一次挑选。三步中的任何一步都能把你排除在外。

## 没人达成一致的重叠率

自然的下一个问题是：被引用的页面是不是本来就有排名的页面。我去找数字，找到了三个互相打架的。

![一张柱状图，标题为 The Studies Disagree，展示 AI Overview 引用中同时有自然排名的比例：Ahrefs 38%（来自 863,000 个 SERP），Surfer SEO 52%（来自 405,576 个 AI Overview），seoClarity 56%（来自 362,000 个查询）。下方第二组对比显示 Ahrefs 用同一口径测出的比例从 2025 年 7 月的 76% 跌到 2026 年 3 月的 38%。](/blog/two-surfaces-two-timelines/ai-overview-organic-overlap-studies.png)

[Ahrefs](https://ahrefs.com/blog/ai-overview-citations-top-10) 测得 38%，样本是 863,000 个 SERP 和 400 万条引用 URL。[Surfer](https://surferseo.com/blog/ai-overviews-study/) 测得 52%，覆盖 405,576 个 AI Overview。[seoClarity](https://www.seoclarity.net/research/aio-rankings-overlap) 报告前 20 名中有 56%，样本是 362,000 个查询和 510 万条引用。

我不认为谁错了。它们在不同日子按不同的 top-N 阈值切分。seoClarity 的研究还报告 94% 的查询显示出*至少一个*重叠，这个说法比 56% 弱得多，引用时却常被当成同一个结论。

真正重要的数字不在上面三个里。Ahrefs 用同一套方法在 2025 年 7 月测得约 76%，2026 年 3 月测得 38%，他们把下跌归因于 query fan-out。重叠率是一个移动的趋势而不是常数，所以任何建立在单一重叠数字上的结论，保质期大约只有一个季度。

引用的集中处更稳定，也更有用。Peec AI 的 Tom Wells 做的研究[通过 Wix Studio 的 AI Search Lab 发布](https://www.wix.com/studio/ai-search-lab/research/content-types-most-cited-by-llms)，检视了 75,000 个回答中的 1,056,727 条引用，发现清单体（listicle）是被引用最多的格式，占 21.9%，在商业意图查询上上升到 40%。对于"我该用什么工具"这类问题，盘点文章就是语料本身。

## 你急不来的那一半

那训练那一侧呢？我原以为这里能找到一个数字，结果没有。

机制本身研究得很透。Johns Hopkins 团队的 _Dated Data_ 表明，模型[实际生效的知识截止时间与它宣称的不一致](https://arxiv.org/abs/2403.12958)，因为 CommonCrawl 转储里混着不少更旧的数据，去重也不完美。边界是模糊的。但那项工作没有告诉你一个新品牌要多久才能跨过这条线。

就我所知，还没有人发表过那个数字。如果你看到有人言之凿凿说"进入训练数据要两年"，问问他数字是哪来的。

确实存在的，是另一篇论文里的一个对照组。Hyunseok Paeng 的["Injection Paradox"](https://arxiv.org/pdf/2606.09204)被 ICML 2026 FAGEN workshop 接收，需要一个品牌认知度低的产品，选了 Edifier NeoBuds Pro 3。我反复回到的那句话在方法论部分：在**不提供语料时，该产品从 GPT-4o-mini 和 Haiku 得到的推荐是 100 次里 0 次**。给了检索语料之后，同一个产品在 Claude Opus 里达到 54% 的基线。

这是对照组结果而非论文的头条结论，所以我对它的分量很克制。但它仍是我找到过的最干净的公开演示：对一个模型本来不认识的产品，检索不是叠在认知之上的加分项，它就是全部的通路。

## 法院画的是同一条线

这个区分已经重要到出现在 _United States v. Google_ 的救济意见里。Mehta 法官命令 Google 向合格的竞争对手开放搜索索引和用户交互数据，而在衡量针对出版商的救济时，法院考虑过让出版商选择退出抓取，理由是"for inclusion in Google's search index and for training its GenAI models and products"（收录进 Google 搜索索引，以及训练其生成式 AI 模型和产品）。

索引和训练被分开点名，是出版商可以各自拒绝的两件事。Google 自己的[生成式摘要](https://patents.google.com/patent/US11769017B1/en)专利描述了用"query-dependent measure(s), query-independent measure(s), and/or user-dependent measure(s)"（依赖查询、不依赖查询和/或依赖用户的度量）挑选结果文档，再链接回验证摘要的文档。

行业还在争论这两个是不是同一个层面。法院和专利局已经把它们当成两个了。

## 先检查那扇门

这又把我带回我自己的服务器，带回那个几乎没人做的检查。

![一张双栏对比图，标题为 Refused at the Door。左栏：浏览器 user agent，200，八个请求连发，每个都被服务，带 X-Powered-By PHP 头。右栏高亮：GPTBot user agent，429，冷却两分钟后以 45 秒间隔发四个请求，没有 X-Powered-By 头。图注说明同一主机上的六个兄弟站点在完全相同的测试下给 GPTBot 返回 200。](/blog/two-surfaces-two-timelines/gptbot-user-agent-block-test.png)

同一个 IP。浏览器 user agent，八个请求连发，每次都是 200。GPTBot user agent，冷却两分钟后按 45 秒间隔发四个请求，每次都是 429。所以这不是限流。

一锤定音的细节是：429 的响应没有 `X-Powered-By` 头，200 的有，说明 PHP 根本没运行。请求在 LiteSpeed 边缘就被拒了，WordPress 根本没见到它。robots.txt 里没有，不是插件，不是 `.htaccess`，同一主机上的六个兄弟站点在完全相同的测试下都给 GPTBot 返回 200。

我一直在一个会把爬虫拒之门外的网站上发布给 AI 爬虫看的伴随文件。那些静态 `.md` 文件照样返回 200，因为它们从不经过 PHP——这是一次有用的意外，不是计划。

你不可能从一个你从未被准入的集合里被选中。这是整个技术栈里唯一一个非黑即白、测试成本极低、却几乎从没人测的部分。

## TL;DR

- 被推荐是两个问题。训练数据是以年计的品牌问题。被检索的页面是一份这个月就能动的有限清单。
- 三家主要厂商都把检索那一半写进了文档。OpenAI 直说排名无法保证，而抓取准入是前提。
- 引用与自然排名的重叠率被三项可信研究分别测得 38%、52% 和 56%，同一团队的数字在八个月里从 76% 跌到 38%。
- 清单体占全部引用的 21.9%，在商业查询上占 40%。
- 对模型不认识的品牌，检索是唯一的通路，不是加分项。
- 如果你还在给爬虫返回 429，上面一切都不重要。

## 课后作业

1. **测你自己的门。**在同一个 IP 上交替用每个 AI 爬虫的 user agent 和浏览器 user agent curl 你的站点。状态码之外还要比响应头。`X-Powered-By` 告诉我的比那个 429 还多。
2. **建检索语料。**把买家真正会问的两三个问题、按人说话的问法，各拉出前二十个页面。"Best SEO tools for beginners" 和 "cheapest SEO tool" 检索出来的页面不一样。
3. **标出你已经出现的地方**，把清单分成在场、缺席、在场但说错了三种。在场但说错——你的价格或描述过时了——是修起来最快的，也没人去找它。
4. **为你缺席的每个页面写出那句能赢得位置的话。**写不出来，那个页面就不是目标。

### 完整提示词：建检索缺口清单

```
Using the OpenSEO MCP, for each of these buyer questions:
  - <question 1>
  - <question 2>
  - <question 3>

1. Return the top 20 ranking URLs for each.
2. For each URL, fetch the page and report whether <my product> is mentioned,
   and if so quote the exact sentence and note the stated price.
3. Flag any mention where the price or description is out of date.
4. Produce one table: URL, ranks for, mention status, stale claim, contact path.
5. Sort by ranking position, best first.
```

爬虫一边收着 429，你一边优化内容——这是一种让自己显得很有产出的昂贵方式。

---

_来源均以链接内嵌。第一方爬虫数据来自我自己的服务器，2026 年 8 月。文中提到的座谈是为 The Unscripted SEO Interview Podcast 录制的，2026 年 8 月 28 日录制，嘉宾有 [Patrick Stox](https://unscriptedseo.com/patrick-stox-on-building-in-the-geo-era/)、OpenSEO 的 Ben Senescu 和 OppAlerts 的 [Ben Wills](https://unscriptedseo.com/ben-wills-one-word-prompt-llm-testing/)。所有被引用的 URL 都在 2026 年 9 月 2 日核对过。_
