---
title: "不用搭任何东西，拿到每周 SEO 报告"
description: "一段复制粘贴的提示词，把周一早晨的邮件安排好：告诉你上周什么变了、该修什么。运行不花一分钱……"
author: "Sohan Bhat"
date: "2026-10-01"
---

多数企业主一年只打开 Google Search Console 两次左右，而且通常是为了同一件事。流量往下走，你才被派去挖原因。等你真正翻进数据里，你追的那个下跌已经发生在四周前。到那时，你可能已经上线了网站改版、重写了定价页。罪魁祸首淹没在这一堆进展里。

本文给你一段免去猜测的提示词。往 Claude 里粘贴一次，改三处，之后每个周一早晨，一份简短的报告会告诉你网站上什么变了、该怎么处理。

## 复制这段

```text
Set up a recurring scheduled task for me.

SCHEDULE: Every Monday at 8am, my timezone.

EACH RUN, DO THIS:

Using the OpenSEO connector, pull Google Search Console data for
[yourdomain.com]. Search Console runs about two to three days behind,
so use the most recent 7 days of COMPLETE data rather than the last 7
calendar days:
- That 7-day window: clicks, impressions, average position, CTR,
  broken down by page and by query
- The 7 days immediately before that window, same breakdown

Compare the two weeks and look for exactly two things:

1. PAGES LOSING TRAFFIC
   Any page that lost 20% or more of its clicks versus the previous
   week. Ignore pages with fewer than 10 clicks in either week, since
   small numbers swing wildly.

2. QUERIES GOOGLE IS SHOWING BUT NOBODY CLICKS
   Any query with 100+ impressions and a click-through rate under 2%.
   These usually need a better title or description, not new content.

THE REPORT:

Keep it under 200 words. Structure:
- One sentence: total clicks this week vs last, up or down.
- What you found, in two or three bullets. Name the actual pages and
  queries.
- ONE thing to do this week. Specific enough that I could start it in
  the next ten minutes.

Rules:
- No tables. No dashboards. No lists of every metric you pulled.
- If nothing crossed those thresholds, say "nothing needs attention
  this week." Do not invent something to report.
- Don't guess at causes you can't see in the data. Say "unclear."
- Write like a colleague sending a note, not like a reporting tool.
- If the Search Console pull fails, say so at the top of the report
  instead of skipping the week.

Before scheduling, run it once now and show me the result.
```

你只需要改三样东西：

把域名换成你的；如果周一不合适，再改日期和时间。

这段提示词会让 Claude 当着你的面把整套流程跑一遍，让你在它每周落地之前先知道会得到什么。

---

## 从零开始

从头到尾大约五分钟：

1. 注册 OpenSEO 账号，把你的网站添加为项目。
2. 在项目侧边栏连接 Google Search Console。这一步让后面的一切成立：关于你站点的真实数据就存在 Search Console 里，这也是这份报告能免费跑的原因。
3. 在 Claude 里添加 [OpenSEO 连接器](https://claude.ai/directory/connectors/openseo)并登录。定时功能靠的就是这一步。
4. 把提示词粘贴进 Claude，在它询问时确认计划。

如果你用 Claude Code，也可以在终端里添加同一个服务器：

```bash
claude mcp add --transport http --scope user openseo https://seo.alanpally.com/mcp
```

---

## Claude 里的定时任务怎么运作

- 定时任务在 Claude 侧边栏的 _Scheduled_ 下。你也可以在任意对话里输入 _/schedule_，不用离开当前工作就能建一个。
- 每次运行都发生在 Anthropic 的服务器上，不是你的电脑。周一的报告照常发出，无论你的笔记本开着、合着，还是塞进了行李箱。
- 每次运行都会在 _Scheduled_ 页面开一个独立会话，完整报告就在里面。这个页面就是你的存档，可以往回翻看过去几周。
- 每个任务有自己的 _Notifications_ 标签，可以开关推送和邮件。打开之后，周一的运行一结束你就会收到提醒。如果通知没到，报告就在会话里等着你。
- 频率可选每小时、每天、每周或手动。这份报告选每周最合适。

---

## 它检查的两件事：

### 检查 1：流量下滑的页面

内容很少在一瞬间崩塌。它一个页面一个页面地流失，直到单点损失叠加起来，几周后才在你整体流量图上显形。

逐周对比数据能在早期抓住这些问题，尤其是修起来还便宜的时候。

十条点击的下限也是考虑在内的：20% 的跌幅只有在足够流量支撑下才有意义。没有这个下限，你会收到一打警报，反而淹没真正要紧的页面。

### 检查 2：有曝光却少点击的查询

曝光很高而点击率低于 2%，本身就该亮红灯：Google 认定你的网站相关到值得展示，却几乎没有人选择点进来。

缺口通常出在标题和 meta 描述，而不是内容本身。这让修复变得非常简单：重写一个标题只要十分钟，而且你已经拿到的位置还在。

---

## 零积分。真的是零。

多数 SEO 工具每一步都要收费。

在 OpenSEO 里，Search Console 数据不耗积分。这是你自己的数据，Google 免费给你。

在 $10 套餐上每周跑一次，跑满一年，你的用量也不会动。OpenSEO 的积分花在拉取你自己站点之外的数据上：关键词搜索量、竞争对手外链、实时 SERP 结果。你自己的 Search Console 数据完全不在这之列。

![OpenSEO 过去 30 天的用量：共 $3.22，按功能分为 AI Prompt Responses、Keyword Research、Domain Overview 和 Backlinks。Search Console 没有出现。](/blog/weekly-seo-report/usage-by-feature.png)

_按功能分的用量 - GSC Insights 没出现，因为 Search Console 拉取不耗积分_

---

## 为什么是 200 词

自定义这段提示词时，第一个被删掉的就是这个字数限制。

报告容易变得冗长——四十个详细指标或一张多余的图表，读者读过头几句就自然开始略读。报告的真正价值在建议里。

对比这句：“定价页跌了 34%，排在第 9 位，重写标题。”这时你拿到的是第二天就能动手修的可执行洞察。

模型总会找问题，这种人为制造的紧迫感很快就不再贴合你网站的真实需要。200 词的限制就是纠正它的那根拐杖。每份报告都短到记得住，你也能开始看出规律。

---

## 出问题时让它自己喊出来

连接会过期，Google 的 API 也可能故障。某个周一没有报告是迟早的事。

作为企业主，提前为故障做打算很重要。“没有任何问题被标记”的一周和“报告根本没跑”的一周，让你处在同样毫无防备的境地。

提示词里的最后一条规则就是你的安全网。Search Console 拉取失败时，Claude 会报告错误而不是跳过这一周，故障自己会发声。

如果 OpenSEO 与 Claude 断开连接，任务没有工具可调，自然也就没有报告。报告停发时，先检查 OpenSEO 里的 Search Console 连接，再确认 OpenSEO 与 Claude 还连着。

---

## 跑起来之后

放一个月别动它。让它围着你的业务形成惯例。

四周之后你会开始看到人工抓不到的规律：一个连续三周漏点击的页面，或一个 400 次曝光、1.1% 点击率、谁都不会注意到的查询。

拿到这些发现之后还能再往前推：

- 标记排在第 8 到 20 位、曝光可观的查询。那些页面离第一页只差一次修改，而点击就在第一页。
- 对任何下跌的词拉取实时搜索结果。谁顶了你的位置，直接看，不用猜。
- 直接写出新标题，而不是让你去写。因为它已经知道查询、标题和位置。

一切都从这份朴素的报告开始。剩下的会自然跟着你公司的需要走。
