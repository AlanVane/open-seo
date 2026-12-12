---
title: "你的竞争对手名单是错的，他们的数字也是"
description: "给竞争对手名单的四条修正：量出真正排在前面的是谁、减掉品牌词、先读页面再看流量标题、复制之前先查外链。"
author: "Jeremy Rivera"
date: "2026-10-05"
---

问一位创始人他和谁竞争，三家公司名一秒内就到。再问这些名字从哪来的，答案是销售电话和路演 PPT。这两个来源从没看过一眼搜索结果。

然后有人为其中一家导出一份流量估算，数字进了幻灯片，一个季度就围着它规划。

这两半都错在能量化的地方。搜索排名的对象是页面，而你的销售团队排名的对象是公司，所以名单建在错误的单位上。竞争对手的流量数字是模型对一个域名流量的猜测，所以一旦你知道它怎么出错，就能修正它。

下面每条修正背后都有一篇策略，收在[竞争对手分析库](/library/competitive-analysis)里。要用代理来跑，先连接 [OpenSEO MCP](/docs/mcp)，它才能拉取实时 SERP、排名、域名和外链数据。

## 目录

- [你点名的竞争对手不是你真正对打的那些](#你点名的竞争对手不是你真正对打的那些)
- [减掉品牌词，否则你在量名气](#减掉品牌词否则你在量名气)
- [流量数字是标题，不是结论](#流量数字是标题不是结论)
- [复制之前先读懂外链档案](#复制之前先读懂外链档案)
- [用 OpenSEO 来做](#用-openseo-来做)
- [在规划下个季度之前重建对手名单](#在规划下个季度之前重建对手名单)

## 你点名的竞争对手不是你真正对打的那些

Ninja AI 的 Jason Wade 有一个快速检查法，而且不需要作战卡。在 [Unscripted SEO 播客](https://unscriptedseo.com/what-ai-visibility-really-means-and-why-its-not-a-buzzword/)上，谈到怎么找出值得复制的打法时，他这样说：

> you know how you can tell who works? Google your competitor and yourself. See what pops up. Just copy what works.

在一个关键词集上大规模做这件事，回来的名单就不再像一张市场地图。比较灾害修复（property restoration）品类的五个词，Yelp 的可见度排第五，Home Depot 第十，YouTube 第十二。这三家都不承接修复业务。把其中一个词加上城市限定后，一家本地服务商拿下第一，全国品牌排在第 3。

把返回的结果分成三组，因为三组的处理方式不同。Yelp 这类聚合平台是一个收录问题：你排不过它们，但你可以出现在它们里面。占住信息半壁的内容出版方是一个分发问题。只有第三组——服务页和你的页面并排的服务商——才是排名问题。三组放进一张清单，你就会对着赢不了的仗排内容。

[找出你真正的竞争对手](/library/competitive-analysis/find-your-real-competitors)这篇策略会带你走完比较和分组。

## 减掉品牌词，否则你在量名气

拉取同一市场两个域名的已排名关键词，两组数字不在同一个量纲上。全国性修复品牌有 49,475 个自然关键词。同品类一家区域服务商有 79 个。

一次原始的差距分析会报出 49,396 个机会，这不是任何人都啃得动的清单。

小的那个数字也几乎全是噪音。区域服务商的清单开头是自己的品牌名、好几个竞争对手的品牌名、一个街道地址和一个本地市政应用。两边都减掉品牌词，真实的差距落到三个擦肩而过的服务页面上。

Ann Smarty 看了二十年品牌起势之后发生什么。她在 [Unscripted SEO 播客](https://unscriptedseo.com/ann-smarty-llm-consensus-reddit-brand-control/)上说出了代价：

> Being a brand is great, but no one talks about how ... you lose control over it, because stuff starts ranking for your name.

她的观察朝两个方向都成立。你自己品牌词结果失控是要经营的名誉问题；把别人的品牌词结果算成竞争实力，是一个加一个筛选器就能修掉的分析问题。通过 OpenSEO 的 MCP，你的代理可以在任何数字被统计之前，从每个域名的关键词里最多剔除八个品牌词。在应用里，域名 Top Keywords 标签页上的 Exclude Terms 筛选器做同样的事。[关键词差距策略](/library/competitive-analysis/keyword-gap-analysis)讲怎么处理剩下的部分。

## 流量数字是标题，不是结论

公司外部没人能看到它的分析数据。流量估算的做法是：找出一个域名有排名的关键词，查每个关键词的预估搜索量，按所持位置套一个假设的点击率，然后加总。算术没错，产出仍然是估算，而且错误方向说得出来。

Above Apex 的 Kristiyan Yankov 在访谈开头就拒绝别人照单全收：

> you shouldn't trust anyone. You should verify. You should verify, especially in our industry.

把这句话用在这份估算本身。8 月 19 日对全国性修复品牌做[域名概览](/features/domain-overview)，返回 3,023,467 的预估自然流量，对应 49,475 个关键词。8 月 21 日跑完全相同的查询，返回 3,018,438，对应 49,729 个。两天时间，流量估算动了五千次访问，关键词多出两百五十个。两个数字都不是测量值，把任何一个报到末位，麻烦就从这里开始。

![全国性修复品牌的 OpenSEO 域名概览，Top Pages 标签页，显示 7,587 个页面对 49,729 个关键词，通用清洁、风管清洁和地毯清洁页面挤进流量前五](/blog/competitor-set-is-wrong/restoration-competitor-top-pages-openseo.png)

Top Pages 标签页是估算停止讨好的地方。流量最高的单页是水损服务页，372,528，带 488 个关键词。旁边是通用清洁 338,557、风管清洁 286,978、地毯与家具清洁 269,678。这三页合计 895,213，接近整个足迹的三成，而且全都服务于这家公司的清洁业务线。一家按整整三百万排内容日历的修复公司，有相当一部分是在对着地毯清洁公司排期。

关键词计数因为相近的原因虚高。同一次拉取返回五个霉菌相关关键词，每个都报一模一样的 74,000 搜索量和一模一样的 22,496 流量估算，五个里有四个解析到同一个 URL。

![OpenSEO 已排名关键词表里的五个霉菌相关关键词，每个都显示相同的 74,000 搜索量和相同的 22,496 流量估算，其中四个指向同一个霉菌治理页面](/library/competitive-analysis/close-variant-keyword-inflation-openseo.png)

Google 对近似变体报告一个合并后的搜索量，所以复数和近似措辞各自继承整组的数字。把它们数成五个关键词，你就把同一份需求数了五遍。页面没有这个问题：该品牌 49,729 个关键词落在 7,587 个页面上，每个页面只数一次。[竞争对手流量估算策略](/library/competitive-analysis/competitor-traffic-estimates)覆盖其余的修正。

## 复制之前先读懂外链档案

这个修复品牌的[外链档案](/features/backlink-checker)开头是 596,564 条外链，来自 13,980 个引用域。折算下来每个域名约 43 条链接，所以标题数字大部分在数同一批站点的重复链接。引用域才是值得记下来的那个数。

同一面板里还有两个小数字：2,217 条断链，分布在 529 个失效页面上。这些链接已经指向这个域名、却落在空处。每一条都来自一个已经判断这个话题值得链接的站点，所以让它改指你的页面，比冷启动外联的请求要短——但它仍然是一个请求。

Kristiyan Yankov 用一个能扛住任何工具检验的标准判断机会：

> if I look at a link-building opportunity and it makes sense to me, it would be the same for Google, because Google is definitely not more stupid than me.

白手起家做出 Snappa 的 Christopher Gimmer 看了两年的算法更新里哪些站点守住了排名。在 [Unscripted SEO 播客](https://unscriptedseo.com/christopher-gimmer-bootstrapped-saas-ai-overviews/)上，他描述了这个模式：

> it seems that anyone who's had a legitimate product within a specific space tends to be doing much better than just a pure content site.

把这两段话放在一起读，外链差距的用途就收窄了。把它当作一份关于市场已经信任哪些出版物、目录和社区、其中哪些有理由指向你的读数。你的竞争对手收集的完整域名清单是另一份文件，而且长得多。[外链档案策略](/library/competitive-analysis/backlink-gap-analysis)讲了哪些指标值得读、哪些可以忽略。

## 用 OpenSEO 来做

OpenSEO 没有一份替你比较两个域名的报告。把 [OpenSEO MCP](/docs/mcp) 接到你的 AI 代理上，它会拉取每个域名的已排名关键词和外链档案，然后自己完成比较。你可以中途加筛选——固定报告做不到——但每次都要描述一遍比较。下面的提示词就是干这个的。

### 1. 量出这份名单

比较一个你想拿下的关键词集里反复出现的域名，然后把结果分成聚合平台、内容出版方和真正的竞争对手。

### 2. 两边都减掉品牌词

在任何东西被算作差距之前，先在你的域名和他们的域名上排除品牌词。

### 3. 先读页面，再看关键词

取流量最高的页面，说出每一页服务的是哪条业务线。相近变体会虚高关键词数，但每个页面只数一次。

### 4. 读外链档案

要引用域而不是外链数，再加上档案里已经背着的断链和失效页面数。

### 完整提示词：重建一份竞争对手名单

```text
My domain is [mydomain.com]. I sell [what you sell] to [who buys it].
Here are 10-20 terms I want to own: [paste].

1. Measure the set

Compare SERP competitors across those terms. Return every domain by
visibility, and for each one tell me whether it is an aggregator I should
get listed on, a publisher that owns the informational half, or a direct
competitor I could outrank.

2. Strip the brand terms

Pull ranked keywords for me and for the top 3 direct competitors with
brand terms excluded on both sides. Report the gap after that filter,
not before it.

3. Read the pages

For each of those 3 competitors, pull ranked keywords and group them by
landing URL so I get pages ordered by estimated traffic with the keyword
count per page. Tell me what business line each page serves, and flag
any page whose topic sits outside the market I named.

4. Read the link profiles

Give me referring domains rather than backlinks, the spam score, and
the broken backlinks and broken pages counts for each competitor.
Output the whole thing as one document.
```

在大站上，把代理的页面清单当样本看：MCP 只返回竞争对手关键词的一部分，所以关键词数和单页流量会偏低。应用里该竞争对手域名的 Top Pages 标签页有完整数字。

[竞争对手分析技能](/docs/skills/competitor-analysis)跑单域名的工作，[竞争格局](/docs/skills/competitive-landscape)处理你还没弄清哪些域名重要之前的那个阶段。

## 在规划下个季度之前重建对手名单

Jeremy Moser 经营 uSERP，他拒绝灰色地带的业务，理由是长久性而不是道德：

> it's a ticking time bomb ... you're just kind of asking to get burned at a certain point

一份没量过的竞争对手名单是同样的形状。计划还停留在纸面时它撑得住，真金白银跟着它走的第一天就破。

在下一个规划周期前做三件事：

1. 用一份量出来的名单替换点名的对手名单，并分成三组
2. 两边排除品牌词后重跑关键词差距，看什么能活过筛选
3. 打开每一个你曾向别人引用过流量数字的竞争对手的 Top Pages 标签页，核对那份流量属于你以为在对标的业务

[竞争对手分析库](/library/competitive-analysis)有每一条的完整工作流。跑它们要花钱，因为 SEO 数据在哪都要钱：[OpenSEO](https://openseo.so/) 每月 10 美元，含 10 美元用量额度，注册免费并送 0.50 美元试用额度，够做几次查询。上面的四步工作流可能超出这个数。
