---
title: "Importivity 用 OpenSEO 分叉替代了每月 $3,000 的 SEO 代理"
description: "Importivity 的 CTO 分叉了 OpenSEO，并在其上搭建内容引擎。六个月内自然点击增长约 7 倍，他们还停付了 SEO 代理的费用。"
author: "Ben Senescu"
date: "2026-10-15"
---

[Importivity](https://importivity.com) 帮助美国企业把供应链迁往中国、越南和墨西哥。[Moazzan Ishfaq](https://moazzanishfaq.com) 作为 CTO 负责那里的全部技术，包括 SEO。六个月前他分叉了 OpenSEO，并在上面搭建了一套内容引擎。从那以后自然点击增长约 7 倍，Importivity 也停付了每月 $3,000 的 SEO 代理费用。

如果你懂技术，可能也考虑过基于 DataForSEO 这类 SEO 数据 API 搭建自己的 SEO 工作流。下面是 Moazzan 为什么选择分叉 OpenSEO、他如何使用，以及他在分叉上构建了什么。

## 从代理的网页开发到 CTO

Moazzan 2023 年进入一家美国数字营销机构做网站开发。工作的一部分是管理 SEO，包括一家他们每月支付约 $3,000 的外部 SEO 代理，而他看不出这家代理在做什么。于是他自学了 SEO。大约一年半后，他成了 CTO。

2023 年底，那家机构有付费 SEO 客户，于是尝试自建 SEO 工具。他们雇了两个开发者，给了三个月。没有做成，部分原因是当时的 AI 模型不够好。

创始人们后来卖掉了机构，创办了 Importivity，Moazzan 接管了技术。

## 为什么分叉 OpenSEO，而不是在 Semrush 上构建

在 Importivity，团队在浏览器里用 Semrush。Semrush 有数据，但没办法在它上面加功能或搭建工作流。

OpenSEO 已经具备每个 SEO 团队需要的部件：关键词与排名数据、排名追踪、Search Console 连接。这些正是他原来那家机构花三个月想构建的东西。分叉意味着 Moazzan 只需要把时间花在 Importivity 特有的部分上。

分叉之后他没有拉取过我们的更新。需要什么，他就自己造什么。

## 他在分叉上构建的 AI 内容引擎

Moazzan 的看法是：除了技术修复，SEO 归结为每周一致地做同样的工作。他的分叉把内容侧自动化成四个部分。

### 建议选题前先检查现有排名

Importivity 早期用 AI 建议博客选题时，没有检查网站已有的排名，结果好几篇文章在抢同一批关键词。

现在引擎在建议选题前，会先检查 Importivity 是否已经覆盖这个关键词，哪怕排名很弱。他还加了一个 Opportunities 标签页，里面有两份清单：Importivity 排名较弱的关键词，以及竞争对手有排名而 Importivity 完全没有的关键词。新文章从这里开始。

### 一次点击完成草稿、配图与排期

过去发布要三个人：写手、做封面的、发布的。现在 Moazzan 从 Opportunities 标签页选一个关键词，点一次。一个用 Importivity 风格训练的写作代理起草文章，一个用他们封面风格训练的设计代理生成配图。他两者都批准后，文章进入日历并发布到网站。他一次写一个月的文章。

### 每篇文章都有最新的关税与税费事实

早期的 AI 草稿没有事实。Importivity 写关税和税费，这些变化比任何模型的训练数据都快。所以起草前，引擎会搜索该话题的最新新闻，把事实和数字交给写作代理作为依据。

这是 AI 内容系统中被讨论较少的一环。这样做出来的文章，比 Importivity 过去付费请人写的更有时效性——人肉查资料又慢又贵，而且没人会在每次关税变动后回去更新文章。如果你的公司对某个领域足够了解，现在可以把想写的内容全部发布出来，而不必等写手。

### 变更报告、30 天锁定与自动回滚

在此之前，他每周的例行工作都是让代理分析网站并修复问题。每次运行都不知道上一次改了什么，反复编辑同样的页面，有时还会撤销自己之前的修改。

现在每次变更都写一份报告，下一次运行先读之前的报告，只处理上一轮没碰过的页面。被编辑的页面还会锁定 30 天，引擎在第 7、14 和 30 天给变更评分。流量上升，变更保留；下降，引擎回滚该页面。

这个想法来自一段视频：有人用遗传算法打通 Super Mario，生成数千个 Mario，只保留得分高的那些。_"At the end, you would have a version of Mario that just kills it,"_ 他说。他的引擎对页面修改做着同样的事。

## 成果：自然点击约 7 倍，代理费归零

- 六个月内自然点击增长约 7 倍。
- Importivity 停付了每月 $3,000 的 SEO 代理费。
- 发布从三个人减少到一个人审批草稿。
- 每周代理运行不再重复编辑同样的页面。

## 用托管版 OpenSEO 搭建类似的系统

做这些大部分不需要分叉。OpenSEO 暂时还不能直接编辑你的网站或发布文章（已列入计划），但你可以把代理连到你的 CMS，与 OpenSEO 并用，比如 [WordPress MCP adapter](https://github.com/WordPress/mcp-adapter) 或 [Shopify AI Toolkit](https://github.com/Shopify/shopify-ai-toolkit)。然后让你的代理遵循同样的规则：

- 代理提出新文章之前，先让它查 Search Console，看哪些页面已经在这个话题上获得展示。
- 让它给出两份机会清单：你在第 11 到 50 位有排名的关键词，以及竞争对手有排名而你没有的关键词。把竞争对手保存在[项目上下文](/docs/skills/seo-project-setup)里，每次会话用同一份名单。
- 代理每次编辑页面后都让它保存一份[报告](/docs/skills/seo-report)，记录编辑前的页面数据，并在下次运行前先读这些报告。[阻止你的 SEO 代理撤销自己的工作](/blogs/seo-agent-change-log)里有现成的提示词。

想试试的话，把 [OpenSEO MCP](/docs/mcp) 连到 Claude Code 或 Codex。托管版 OpenSEO 每月 $10，含 $10 用量（[价格](/pricing)）。

## 要点

- 通用的 SEO 部件不必自己造。关键词数据、排名和 Search Console 在 OpenSEO 里已有，Moazzan 把时间花在 Importivity 特有的工作流上。
- 让 AI 内容系统在写作前拿到当前事实。在变化快的领域，这是文章值得一读的原因。
- 给代理记忆。每次变更的报告、30 天锁定和第 7、14、30 天的评分，让它不再撤销自己的工作。
- 从已有的数据开始：你排名较弱的关键词，以及竞争对手有排名而你没有的关键词。
