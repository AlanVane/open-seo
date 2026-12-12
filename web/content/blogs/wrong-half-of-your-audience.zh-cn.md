---
title: "排名排给了错的那一半受众"
description: "搜索意图有四个桶，但它们都说不清你指的是哪类客户。先按受众审一遍关键词表，再按冷热分层。"
author: "Jeremy Rivera"
date: "2026-07-31"
---

Alex Zweydoff 的代理公司从第一天起就只做一个行业：房产管理，总部在 Orlando。客户找上门时总带着同一张图：流量和表单提交都在涨，新业务一单没成。

审计还没做完，他就能报出诊断：建站的人把网站优化给了租客。

> They can throw a rock and hit ten tenants at the same time. They need owners who are looking for a trusted property manager.
>
> — Alex Zweydoff, ClearLead Digital

房产管理公司填满空置房不需要你帮忙，Zillow 干的就是这个。钱来自把房子交出来托管的业主，所以 Alex 用客户组合里新增的门牌数——也就是签下的管理合同——来衡量客户成果。租客流量可以把 SEO 报告里的每个指标都打满，而这个数字一动不动。

两类受众搜的都是 property management，落在同一个联系表单上，但只有一类付钱。

想让代理跑下面的审计，先连接 [OpenSEO MCP](/docs/mcp)，这样它才能拉取你的实时排名和 Search Console 数据。

## 目录

- [意图分层漏掉的那个变量](#意图分层漏掉的那个变量)
- [业主意图的三个阶段](#业主意图的三个阶段)
- [阶梯上更高的几级](#阶梯上更高的几级)
- [用 OpenSEO 来做](#用-openseo-来做)
- [周一早上做什么](#周一早上做什么)

## 意图分层漏掉的那个变量

把 "rental homes in Baldwin Park" 和 "property management companies Baldwin Park" 丢进标准的四类型模型，两个都判为 commercial。放进我们[搜索意图指南](/library/keyword-research/search-intent-mapping)的冷热图里，两个都偏温。那个模型描述的是搜索者想做什么，完全不涉及搜索者是谁——而在双边生意里，正是这个变量决定一次点击有没有价值。

![OpenSEO 对 Orlando 房产管理的关键词研究结果，intent 列把租客搜索和业主搜索都标为 commercial，新增的 audience 列逐行标出 tenant 或 owner](/blog/wrong-half-of-your-audience/audience-intent-table-openseo.png)

任何同时有供给侧和需求侧的公司都躲不开这个问题：招聘方和求职者，房东和房客。关键词数据库看不见这道分界，因为两边伸手够的是同一批名词。

## 业主意图的三个阶段

Alex 把付钱的那一侧拆成三个阶段，措辞本身有意义，因为它来自销售通话，而不是出自某个工具：

1. 业主在考虑把一套房子租出去。
2. 业主对现在的管理方不满。
3. 业主两周前就该雇房产管理公司了。

这三个阶段可以平移到任何服务生意。正在掂量这个品类的人、正要离开竞品的人、正在突发状况里的人，需要不同的页面。中间那组往往利润最高、也最没人投：几乎没有人会为一个已经买了别家的人写内容。

## 阶梯上更高的几级

Alyssa Evans 给金融科技和 SaaS 公司做增长战略，她放弃了漏斗，改用她所说的内容阶梯。

> You want to make sure that you're found at that very base level and working their way up. So as they get more information and it's more complicated, then they ask more questions, and then you're also showing up on that next level.
>
> — Alyssa Evans, Grow Your Strategy

她选这个形状的理由是答案层。人们往 ChatGPT 里敲长问题，用她的话说 "you can't just do one or two words anymore"——多数阶梯的底层那一级，现在在任何人都没打开浏览器标签之前就被答掉了。跳过底座之上的那几级，LLM 就接走了新手问题，竞品接走追问。

把 Alyssa 的阶梯叠上 Alex 的阶段，输出的是一张网格，不是一张列表。每个格子是一级上的一种受众。Alex 把网格从大都会往下做到细分社区，因为 Orlando 的业主搜的是 Baldwin Park 这个社区名，不是城市名。这些格子的量很薄，竞争比量更薄，因为追大都会词的代理公司把它们空着。

![一张三乘三网格：业主购买阶段对内容阶梯层级，两格已填代表现有页面，七格空着](/blog/wrong-half-of-your-audience/audience-rung-grid-openseo.png)

## 用 OpenSEO 来做

没有任何关键词工具能替你标受众。这个标签住在你的销售通话里，不在数据库里，所以先从自己的录音里把两边的用词抽出来，我们的[种子关键词指南](/library/keyword-research/seed-from-conversation)讲的就是怎么抽。然后把这些标签交给代理，让它去整理你已经排上名的词。

### 1. 给现有版图贴标签

域名排上名的每个关键词，先按受众贴标，再在付费受众里按阶段贴标。

### 2. 量出配比

你的排名、曝光和点击里，归不付钱那一侧的比例。接手来的账户，Alex 见过这个数字有多难看。

### 3. 找出重建清单

付费受众的搜索词卡在 11 到 30 位的，已经爬到半山腰。这些页面优先。

### 完整提示词：按受众审计

```text
My business serves two audiences: [A, who pays me] and [B, who does not].
Here is how each one describes their problem in their own words: [paste].

1. Label the footprint

Pull every keyword [mydomain.com] ranks for in positions 1-50. Label each
one A, B, or ambiguous. For the A keywords, add a buying stage: weighing
up the category, leaving a competitor, or urgent.

2. Measure the split

Report the share of my ranking keywords, impressions, and clicks that
belong to audience B. Then list my top 10 pages by traffic and name the
audience each page was written for.

3. Find the rebuild list

Show me the A keywords where I rank 11-30, sorted by the buying stage I
have the thinnest coverage for. Output as a document I can review.

```

关键词研究照旧跑。[keyword research skill](/docs/skills/keyword-research) 负责挖掘，受众标签作为多出来的一列叠在上面。

## 周一早上做什么

打开你流量最高的五个页面，说出每个页面是写给哪类客户的。如果其中两个对应的是不付钱的受众，流量曲线和收入曲线为什么不再一致，你就有答案了。

然后对站点其余部分跑一遍提示词。要盯的数字是比例：你的自然流量版图里，有多少是写给永远不会买你的人。Alex 的客户一再发现，按报告里每个指标都最好的页面，恰恰是写给不买的那类客户的——一个新关键词还没挖，内容日历已经要重排。

[OpenSEO](https://openseo.so/) 是一个平价的开源 SEO 工具，把你的排名、关键词和 Search Console 数据连在一处，这样的审计跑起来是一句提示词，而不是一个耗在表格里的下午。
