---
title: "OpenSEO 推出 AI 可见性"
description: "OpenSEO 现在能找到人们关于你市场提出的问题，跨模型比较答案，并追踪 ChatGPT、Gemini 和 Google AI Overviews 是否提到你的品牌或引用你的网站。追踪每个答案 $0.002。"
author: "Carter Smith"
date: "2026-10-05"
---

越来越多的顾客在打开搜索结果页之前，就先问 ChatGPT 该买什么。这些对话不会出现在 Search Console 里。除非花钱买单独的 AI 追踪工具，大多数团队只能自己手动输入问题，然后希望拿到的答案有代表性。

今天我们在 OpenSEO 里推出 AI 可见性。它找到人们关于你市场提出的问题，并展示每个 AI 模型的回答。它追踪 ChatGPT、Gemini 和 Google AI Overviews 是否提到你的品牌或链接到你的网站，以及它们转而推荐了哪些竞争对手。追踪每个答案 $0.002，与 OpenSEO 其他功能共用同一个每月 $10 的套餐。

项目侧边栏多了三个新页面：Prompt Research、Prompt Explorer 和 Prompt Tracking。下面的截图以 Bitwarden，这个开源密码管理器为例。

## 找到值得追踪的问题

Prompt Research 从一个关键词出发，列出人们围绕它提出的问题，按常见程度排序，每个问题附 ChatGPT 的回答和它引用的网站。

![关键词 "password manager" 的 Prompt Research：问题包括 "Which password manager has never been hacked?"、"What is the downside of 1password?" 和 "Is bitwarden still good in 2026?"，各带引用来源数量。答案提到 Bitwarden 的问题带 You 徽标，两个问题被选中，Track selected (2) 按钮可用。](/blog/ai-visibility-in-openseo/prompt-research.png)

这就是我们的起点。像"哪个密码管理器从未被黑过？"这类问题，AI 的回答决定买家能听到哪些产品。勾选听起来像你顾客会问的，点 **Track selected**，把它们加入 Prompt Tracking。

Prompt Research 目前覆盖美式英语，分析每个关键词约 $0.25。

## 看每个模型的回答

Prompt Explorer 把一条提示词送进 ChatGPT、Claude、Gemini 和 Perplexity 的任意组合，并排展示回答。你能看到每条完整回答、每个模型引用的来源，以及它作答时执行的相关搜索。填入你的品牌名，OpenSEO 会标出哪些回答提到了你。我们已把 Prompt Explorer 更新为各家最新的模型，你比较的答案与这些模型今天的表现一致。

![Prompt Explorer 把 "What's the best free password manager?" 同时跑在 ChatGPT、Claude、Gemini 和 Perplexity 上，开启网页搜索并高亮 Bitwarden。ChatGPT 的回答带 Bitwarden 徽标，开头是 "Bitwarden is the best free password manager for most people."。](/blog/ai-visibility-in-openseo/prompt-explorer.png)

在把提示词纳入追踪前可以用它先试，或者想看竞争对手被怎么描述时也可以用。每个回答按模型实际用量计费，从几美分到 Claude 加网页搜索的约 $0.20 不等。七天内用同样的模型和设置重跑同一提示词免费。

## 追踪你是否出现

Prompt Tracking 类似排名追踪：为想长期监测的提示词设置计划。保存对你业务重要的问题，分组成主题，选定市场和要检查的引擎：ChatGPT、Gemini 和 Google AI Overviews。想查就手动运行一次，也可以按每天、每周或每月排期。

![Bitwarden 在 Prompt Tracking 的 Prompts 标签页：提示词分在 "Switching and teams" 和 "Choosing a password manager" 组下，每条在 ChatGPT、Gemini 和 Google AI Overviews 上检查。品牌提及接近 100%，自有引用在 33% 到 67% 之间。](/blog/ai-visibility-in-openseo/prompt-tracking.png)

对每条回答，OpenSEO 分开记录两件事：

- **品牌提及：**回答有没有点名你？
- **自有引用：**回答有没有链接到你的网站？

两者经常不一致。ChatGPT 可以推荐你却不链接你，AI Overview 可以引用你的博客文章却不提你的产品。图表按 7、28 或 90 天追踪两者，并按引擎拆分。包含你自己品牌名的提示词不计入趋势，这样 "is Bitwarden safe to use?" 不会虚高 Bitwarden 的数字。点开任意提示词，可以读它最近几次检查的完整回答。

**Competitors** 标签页显示最近一次检查中每个竞争对手被提及或引用的频率，以及它们常出现在回答的哪个位置。Bitwarden 在提及上表现不错：27 条非品牌回答中有 25 条点名了它，领先于 21 条的 1Password。但它自己的网站只在一半回答里被引用——这正是 Citations 标签页的用武之地。

![Bitwarden 的 Competitors 标签页：Bitwarden 在 93% 的回答中被提及、50% 中被引用，1Password 78%，Proton Pass 59%，NordPass 37%，Dashlane 26%，Keeper 22%，附平均位置，下方是 allaboutcookies.org、security.org、passwordmanager.com、pcmag.com 等建议网站。](/blog/ai-visibility-in-openseo/competitors.png)

**Citations** 标签页列出最近回答引用的每个页面，可按页面或域名分组。筛出第三方域名，你会得到一份简短名单：模型在这个品类依赖的评测站、对比文章和文档。对密码管理器来说，就是 allaboutcookies.org、security.org、passwordmanager.com 和 PCMag 这类评测站。仅 allaboutcookies.org 就在 12 条回答中被引用，比 1Password 自己的网站还多。这些才是值得挤进去的页面。

![Citations 标签页按域名分组：bitwarden.com 在 16 条回答中被引用，其后是第三方站点 allaboutcookies.org、youtube.com 和 reddit.com，再后是竞争对手 1password.com，以及 security.org、passwordmanager.com 和 pcmag.com，每项带按引擎拆分。](/blog/ai-visibility-in-openseo/citations.png)

AI 的回答每次运行都不一样。同一个问题问两次，可能得到两份不同的品牌名单，所以判断可见性要看几周的趋势，而不是单次检查。检查失败时，OpenSEO 会把它标记为失败，不计入你的费率，也不算在你头上。

## 花费

每条被追踪的答案 $0.002。20 条提示词在 ChatGPT 和 Gemini 上检查是 40 条答案，单次检查 $0.08。按周，每月约 $0.32；按天，约 $2.40。两者都装得进 $10 套餐的赠送额度，剩下的额度还够做关键词研究、排名追踪和审计。

设置时的调研和生成的提示词建议消耗少量额度。在托管版 OpenSEO 上，Prompt Research 和 Prompt Explorer 需要付费套餐；Prompt Tracking 只需要额度。自行部署的话，你按 [DataForSEO](https://dataforseo.com) 和 OpenRouter 的原价直接付费。完整说明见[价格页](/pricing)。

## 回答从哪里来

追踪通过 [DataForSEO](https://dataforseo.com) 从 ChatGPT 和 Gemini 的消费级版本收集答案——就是你顾客在用的那些产品。AI Overviews 来自真实的 Google 结果页。Prompt Explorer 则通过各模型的 API 提问，适合比较模型，但可能与消费级应用的说法不同。Prompt Research 基于 DataForSEO 的问题数据，附 ChatGPT 的回答和引用来源。

## 从你的 AI 代理使用

以上功能都可以通过 [OpenSEO MCP](/docs/mcp) 使用，Claude、Codex、Cursor 或任何其他 MCP 客户端都能研究提示词、比较模型、设置追踪、读取结果。读结果不花钱。付费检查或排期之前，代理必须先取得费用报价，并带上你批准的支出限额，所以它没法在报价未知的情况下启动付费追踪。

我们还在 [OpenSEO 插件](/docs/claude-code-plugin)里随附两个代理技能：

- [AI Prompt Research](/docs/skills/ai-prompt-research) 找出人们关于你市场提出的问题，以及 ChatGPT 的回答引用了哪些网站。
- [AI Visibility Audit](/docs/skills/ai-visibility-audit) 分析竞争对手出现在哪里而你没出现的原因，以及该改什么。

在 Claude Code 里：

```text
/plugin marketplace add every-app/open-seo
/plugin install openseo@openseo
```

然后问：

> 人们关于密码管理器会问哪些问题？ChatGPT 的回答引用了哪些网站？告诉我哪些值得追踪。

## 开始使用

在 [OpenSEO](https://seo.alanpally.com) 打开一个项目，进入 **Prompt Tracking**。如果该项目还没设置 AI 可见性，点 **Start research**：OpenSEO 会调研你的网站，补全缺失的业务概况和竞争对手供你审核，并起草几个主题和初始提示词。在你点 **Run now** 或设置排期之前，什么都不会被检查。

[AI 可见性指南](/docs/ai-visibility)讲解了每项设置。如果有东西不符合你的预期，[告诉我们](/support)。
