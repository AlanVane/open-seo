---
title: "如何用提示词让 Claude Code 做 SEO"
description: "把 Claude Code 当成一个有无限耐心的 SEO 专家：把每个问题都问出去，把每个想法都给它，并控制它服务于你的营销策略。"
author: "Ben Senescu"
date: "2026-08-19"
---

我被问得最多的问题之一，是怎么用 Claude Code 做 SEO。

问的人大多紧张，怕用不对。但 Claude Code 现在已经好到你该把它当成一个有无限耐心的 SEO 专家。什么问题都问。有什么想法都给它。

你的工作是管住这位专家，确保它做的事服务于你的营销策略。

SEO 是个很深的领域。但和代理一起动手做，比先啃完 SEO 教程简单得多。把问题问出来，把想法聊透，再从那里迭代。

## 一个 60 秒的例子

> **你：** My site gets decent traffic but almost no signups. What should I look at?
>
> **Claude:** Six things worth checking: search intent mismatch, page titles, content gaps, internal links, page speed, backlinks...
>
> **你：** Which one of those actually moves signups for a two-person company, and what's the trade-off?
>
> **Claude:** Intent mismatch. Most of your traffic comes from how-to queries, and those readers were never going to sign up. The catch is that fixing it means writing for smaller, buyer-intent keywords, so your traffic number drops while your signups go up.

第一个回答是一堆点子。第二个是一个你能直接执行的决策。

## 怎么给 Claude Code 配上 SEO

在 Claude Code 里两条命令装好 OpenSEO MCP 服务器和全部十二个 SEO 代理技能：

```
/plugin marketplace add every-app/open-seo
/plugin install openseo@openseo
```

Codex CLI 有[自己的插件](/docs/codex-plugin)，其他任何 MCP 客户端，包括 Cursor，都可以[直接连接](/docs/mcp)。

## 为什么 SEO 数据要花钱？

没有数据源，代理会编出听起来合理、实际是错的搜索量。真实数字让下面的一切都能成立。

要拿到这些数据，得有人爬遍整个互联网，把人们在 Google 上搜的东西都存下来。这很贵，大 SEO 套件每月 100 美元起步就是这个原因。

OpenSEO 每月 10 美元，含 10 美元用量额度；注册免费，送 0.50 美元试用额度。向 Claude 提问不产生你正常 Claude 用量之外的费用。只有代理拉取真实数据时才消耗额度，一次关键词查询大约五美分。Search Console 数据永远不花额度，因为那是你自己的数据。

## 你的第一条 SEO 提示词

别一上来就研究这些工具是干什么的。直接问：

> What SEO skills do you have installed, and which should we use for my situation?

这些技能是打包好的工作流，覆盖审计、关键词研究、外链 prospecting 之类的事情，Claude 会挑对的那一个并解释原因。如果它说自己一个都没有，跑一遍上面的两条安装命令再问一次。

## 给 Claude Code 的 SEO 提示词

下面的示例提示词读起来像说话，因为我们的提示词就是口述的。一段东拉西扯的语音备忘录，比一行精心敲出来的字携带更多上下文，转写错字也不要紧。[Wispr Flow](https://wisprflow.ai) 和 [superwhisper](https://superwhisper.com) 都做得很好，[Handy](https://handy.computer) 和 [FluidVoice](https://github.com/altic-dev/FluidVoice) 是开源的。

**每条建议都要顶回去。**Claude 会给你很多点子。让它把过程摆出来：推理、取舍，以及最重要的那件事。

> You gave me six options. Which one actually makes a difference for the business, and what's the best argument against it?

**把你想到的每个点子都给它。**半成品也行。让你的专家给点子挑毛病，比做错东西便宜得多。

> I have an idea: what if we made a comparison page for every competitor in our space? Poke holes in that before we commit to anything.

**用自己的话描述你的定位。**产品给谁用、不给谁用、别人为什么选你。这样的两句话，比任何设置页面都更能校准关键词研究。

> We're better for solo founders who live in their code editor. The big suites are built for agencies with a full-time marketing team. Find keywords where OUR buyer is searching.

**说要什么交付物，别说步骤。**说清楚"做完长什么样"，让 Claude 自己想怎么到达。

> Audit my site and give me the one thing worth doing this week, not a list of forty issues.

**给它看，别描述。**一张奇怪页面或一份看不懂的报告的截图，就是一条完整的提示词。任务做到一半方向不对，就打断它。它不会觉得被冒犯。

## 怎么从 Claude 那里得到明确的答案

这件事你很难搞砸：

- **没听懂？**就说 "explain that like I'm new to SEO"（把我当 SEO 新手解释一遍）。这个问题免费，而且它永远不会不耐烦。
- **存疑？**问 "what data would prove this is working?"（什么数据能证明这有效果？），让它去核对你自己的 Search Console 数字。
- **怕改坏东西？**提问和拉数据不会改动你的网站任何东西。Claude Code 真要改什么时，会先给你看改动，而且 SEO 改动大多是文本，随时可以还原。

没有人在给你的提示词打分。一个蠢问题花掉几秒钟，同一个问题问两遍也一样。

## 怎么在 Claude Code 里开始做 SEO

口述一段你的业务：卖什么、谁在买、你想从搜索里得到什么。然后问：

> Given all that, what should we look at first, and why that instead of the alternatives?

十分钟后你会拿到一份简短的、排好优先级的清单，以及背后的理由。顶回去，再从那里迭代。

连不连 OpenSEO 都能这么干。连了，答案就带着真实数字。

## 每个 SEO 技能做什么

如果你跑过上面的两条插件命令，十二个技能你已经全有了，Codex 插件装的是同一套。在其他环境，先[连接 MCP](/docs/mcp)，再[添加技能文件](/docs/skills/setup)。

每个技能都交给 Claude 一套完整工作流。你最常用到的会是这几个：

- [SEO Audit](/docs/skills/seo-audit) 审计你的网站，返回一页大白话报告，围绕一个下一步动作组织。
- [Keyword Research](/docs/skills/keyword-research) 找出值得做的关键词，并解释每一个为什么适合你的业务。
- [Competitive Landscape](/docs/skills/competitive-landscape) 画出你的市场里谁在赢、机会缺口在哪里。
- [Link Prospecting](/docs/skills/link-prospecting) 找到合格的外联对象，以及让每个对象与你相关的切入角度。
- [Local SEO](/docs/skills/local-seo) 审计 Google Business Profile，对比本地竞品，并显示在某个地点周边你从 Google Maps 的哪里开始消失。

这些都不用背。问 Claude 哪个合适，或者读[技能文档](/docs/skills)看完整清单。

## 常见问题

### AI SEO 代理真的有用吗？

跑腿的部分，有用：关键词研究、审计、排名追踪、竞品分析都是数据问题，有真实数据的代理处理得很好。不管用的是开自动挡。Google 的垃圾内容政策直接点名了规模化 AI 内容生成，也没有任何代理能替你拿出策略。判断权在你手里，这就是这篇指南描述的全部安排。

### AI 会取代 SEO 吗？

不会，但它在改变答案出现的位置。越来越多的搜索结束于一段 AI 写的答案，而不是十条蓝色链接，而这些答案会引用来源。让自己成为值得被引用的来源，这份工作仍然是 SEO：可抓取的页面、能回答问题的内容、以及一个有其他网站背书的名声。

### SEO 死了吗？

搜索需求没有死，它在分散到 Google、AI Overviews 和聊天助手各处。死掉的是那种堆关键词然后干等的 SEO。决定你能不能被找到、现在还有能不能被引用的那些问题，正是你的代理能帮你回答的问题。

### 我能自己做 SEO 吗？

能，这正是这种工作方式的意义所在。过去需要一个昂贵专家的部分——读数据、找优先级、知道下一步查什么——恰恰是代理擅长的。你带来的是自己业务的知识，这东西任何代理公司都没有。等业务起飞之后，雇一个 SEO 专家可能值得，但起步不需要。

### 做 SEO 要花多少钱？

你的时间，加上数据。数据这块：[OpenSEO](/pricing) 每月 10 美元，大套件 100 美元起步，[自托管](/open-source-seo)的话原始数据供应商最低充 50 美元。内容的成本就是你时间的价值。起步不需要代理公司。

### SEO 要多久才见效？

以月计，不以天计。Google 要重新抓取你的页面、重新排名、建立信任，所以头几周会看到初步动静，真正见效要三到六个月。这就是这里的方法依赖每周排名追踪和你自己的 Search Console 数据的原因：你要在流量出现之前很久就拿到"它在起作用"的证据。

### 对小生意来说 SEO 值得做吗？

如果你的顾客会搜索你卖的东西，就值得。投入之前花十分钟查一查：把你想排上去的关键词查一遍，看有没有搜索量、现在是谁占着结果。如果没人搜你的品类，把力气花到别的渠道，以后再回头看。
