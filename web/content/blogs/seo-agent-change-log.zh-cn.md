---
title: "别让你的 SEO 代理拆自己的台：来自 Importivity 的 5 条规则"
description: "每周一次的“修好我的 SEO”代理运行会反复编辑同样的页面，把上周的工作改回去。Importivity 的 CTO 用五条规则解决了这个问题，你今天就能照搬。"
author: "Ben Senescu"
date: "2026-10-15"
---

如果你每周都让 [Claude Code](/blogs/how-to-prompt-claude-code-for-seo) 或 Codex "分析我的网站做 SEO 并修好问题"，它早晚会开始拆自己的台。每次运行都从零开始：它不知道上周改过哪些页面，不知道那些改动有没有用，也不知道它想写的新文章会不会和你已有的页面打架。

[Moazzan Ishfaq](https://moazzanishfaq.com) 是 [Importivity](https://importivity.com) 的 CTO，这家奥斯汀公司帮美国企业把供应链迁往中国、越南和墨西哥。他 [fork 了 OpenSEO 并在上面搭了一套 SEO 引擎](/blogs/replace-seo-agency-with-ai)，六个月里把网站的自然点击做到约 7 倍。其间 Importivity 辞掉了每月付费 3,000 美元的 SEO 代理公司。

他的引擎跑在五条规则上。其中大部分你今天就能配好，不用 fork 任何东西——用下面的变更日志格式和两个提示词就行。

这些提示词假设已连接 [OpenSEO MCP](/docs/mcp)，你的代理才能读取 Search Console 并保存报告。[Claude Code](/docs/claude-code-plugin) 和 [Codex](/docs/codex-plugin) 插件会连同全部 12 个技能一起装好。

## 为什么我的 SEO 代理总在重做自己做过的工作？

因为没有任何东西告诉它上次发生了什么。Moazzan 的例子是每周运行一次的提示词 "analyze my website for SEO and do all the fixes"。他说："它一次次编辑同样的页面。它不会考虑上一次的编辑是不是更好。"

Moazzan 遇到的是四个问题：

- 代理在 Google 还没对上次编辑做出反应之前就再次编辑页面，所以你永远不知道哪一次改动起了作用。
- 它会推翻早前的工作。"有时它会撤销上一次审计做的修改。"
- 它为你已经排在前面关键词提议新文章，结果你的页面互相竞争。在 Importivity，"我们大部分博客都在争同一个关键词"。
- 它的文章"没有任何事实内容，因为 AI 过去就是随机生成的"。

他用五条规则解决了这些问题：

1. 每次改动写一份报告，下一次运行先读报告。
2. 编辑过的页面锁定 30 天。
3. 每次改动在第 7、14 和 30 天打分，不合格的回滚。
4. 提议新页面前，先查你已有的排名，哪怕排名很弱。
5. 动笔之前，先拉取这个话题的最新事实。

## 1. 每次改动都写一份报告

其余规则都依赖这条。Moazzan 的代理每次改动网站都会写一份报告。"下次做更新时，它会回头查上一份报告，确保不和之前的冲突。"

"现在我只针对上一次更新没碰过的页面下手，所以一切都变得非常稳定，"他说。以前，AI"只是每周随机审计我的网站然后改一通"。他说现在它像一个每周检查相关页面的员工。

我们做 OpenSEO 的[项目上下文](/docs/skills/seo-project-setup)就是为了这个问题。它存放你的业务、目标、竞争对手、关键页面和已完成研究的日志，代理开工前先读它。我把它演示给 Moazzan 时，他说："这和我遇到的问题一模一样。"让代理拥有一份每次运行都读的记忆，是[技能、记忆与轨迹](/library/ai-agent-seo/skills-memory-and-the-trace)里讲到的习惯之一。

但研究日志的条目只有一行摘要，变更日志需要基线和检查结果。我告诉 Moazzan 他的方向是对的：报告才是这些东西更好的归宿，他这种"每次改动一份报告"的做法正是我想让 OpenSEO 报告走的方向。

你的代理用一次工具调用就能把[报告](/docs/skills/seo-report)存进 OpenSEO 项目，下一次运行会先读摘要再动手。让每条记录写清：改了什么、为什么、28 天基线、怎么撤销、页面何时解锁。报告暂时没有标签功能（我打算加），所以每份标题都以 "Change log" 加日期开头。覆盖保存会直接替换旧报告、没有版本历史，所以每次运行都另存一份新的。

## 2. 页面改动后锁定 30 天

Moazzan 的系统一旦编辑了某个页面，那个页面就锁定 30 天。"如果你下周做更新，它完全不会碰那个页面，"他说。

Google 要重新抓取并重新排名一个页面，Search Console 里的数字才会动，所以一个每个周一都被代理重写的页面永远得不到一次干净的读数。

OpenSEO 不锁定页面，目前也不原生编辑你的网站。改动是你的代理通过 CMS 或代码仓库做的，所以锁定是项目上下文里的一条规则，变更日志会告诉它哪些页面不许碰。

如果你的网站在一个 git 仓库里，给代理一个它记不住也能查的检查：`git log --since="30 days ago" -- path/to/page` 能看出那个页面的文件最近 30 天有没有改过。

## 3. 在第 7、14 和 30 天给每次改动打分

这条规则来自 Moazzan 看过的一个视频：有人用遗传算法打通 Super Mario。程序生成几千个 Mario 尝试不同走法，留下得分高的，淘汰其余，再用最好的个体繁殖下一代。"到最后，你会得到一个猛得离谱的 Mario。"

在 Moazzan 的版本里，每次页面改动都是一个 Mario，他的引擎在第 7、14 和 30 天检查它。"如果表现好，就留着。如果分数下降了，就杀掉这次改动，回滚到之前的样子。"

给改动打分要比对等长的窗口。Search Console 的平均位置混合了设备和地区，所以[它有局限](/library/rank-tracking/search-console-vs-rank-tracker)，但拿页面和自己比足够了。取该页面改动后 7 天与改动前 7 天的点击、展示和平均位置，再在第 14 天和第 30 天重复。Search Console 大约滞后三天，所以每次检查在日期过后几天再跑。

下面的配置把保留还是回滚的决定放在第 30 天做，因为单个页面一周的点击噪音太大。回滚是代理的活，日志里的撤销信息能让它做得很快。

## 4. 提议新页面前，先查你已有的排名

Importivity 的 AI 过去提议话题时从不检查网站是否已经排在前面。"哪怕我们排得很弱，也应该纳入考量，现在它会了，"Moazzan 说。

弱排名也算数，两个页面追同一个查询就是[关键词蚕食](/library/keyword-research/cluster-topical-hubs)。排在第 40 位的页面仍然是 Google 把这个查询和你的网站连起来的那一个，再发一篇同话题的文章，你就多了两个互相牵制的弱页面。

Search Console 会显示你的页面获得展示的查询，哪怕排在第 50 位。[挖掘自己的 Search Console](/library/keyword-research/gsc-programmatic-discovery) 讲了怎么找到这些。在代理提议新页面前，让它先拉取该话题的查询以及出现在这些查询下的页面。如果有你自己的页面出现，就改进它，或者在它锁定时等一等。

OpenSEO 的已排名关键词工具用 DataForSEO 的数据提供第二个视角，[关键词聚类技能](/docs/skills/keyword-clustering)则把关键词映射到已有或拟建的页面。

## 5. 动笔前先拉取最新事实

Moazzan 的引擎在写作前会拉取话题的最新新闻。写关税相关的文章时，"我们把最新新闻拉进来喂给它"。

OpenSEO 不代写文章，所以这条规则和其他几条一样放在项目上下文里。Claude Code 和 Codex 能自己搜索网页，这条规则要求它们为找到的内容注明出处。草稿仍然由你审阅；[人在回路的内容](/library/ai-agent-seo/human-in-the-loop-content)讲了审阅应该抓住什么。

## 如何在 OpenSEO 里配置

先连接 Search Console。在托管版 OpenSEO 里点击 Connect Search Console 并选择你的资源（[Search Console MCP 是怎么工作的](/google-search-console-mcp)）。

然后把下面这段粘贴进 Claude Code 或 Codex 一次：

```
Add a custom section called "Change rules" to this project's OpenSEO context with this text:

1. Before changing anything, read every report titled "Change log" from the last 45 days.
2. Don't edit any page changed in the last 30 days.
3. Score each change at 7, 14 and 30 days: compare the page's Search Console clicks, impressions and average position with the same number of days before the change. At 30 days, mark it kept or propose a revert.
4. Before proposing a new page, check Search Console for any existing page with impressions for the topic. If one exists, improve it instead.
5. Before writing, search the web for the latest news on the topic and cite at least three specific, dated facts with links.
6. After any change, save a new report titled "Change log: YYYY-MM-DD". In the summary, write one entry per changed page in this format, then the results of any checks run today:

Page:
Changed: what changed, old vs new
Why (data):
Target queries:
Baseline, 28 days before: clicks, impressions, average position
Undo: the old text, or the commit to revert
Locked until: change date + 30 days
Checks due:
```

之后每周运行这一段：

```
Weekly SEO run for this project, using OpenSEO.

1. Read the project context and follow the "Change rules" section.
2. Read the change logs from the last 45 days. List the locked pages and the changes due for a check.
3. Run the due checks with Search Console data. If a change is worse at 30 days, show me the revert and wait for my OK.
4. From the last 28 days of Search Console data, pick up to five unlocked pages worth improving. Show me the numbers behind each pick.
5. Make the changes I approve, then save this week's change log.
```

回滚和改动由你自己批准是有意的：[什么该自动化、什么该保留](/library/ai-agent-seo/what-to-automate)讲了这条线划在哪里。如果你只想要数字，[每周 SEO 报告](/blogs/weekly-seo-report)是个更轻量的起点。

批次要小。一份报告摘要只有 2,500 个字符，改动少了也更容易看出是哪一条起了作用。

## 想要硬锁定和自动回滚？Fork OpenSEO

上面的配置依赖代理遵守规则。如果你想要改不了的页面和自动回滚的改动，就按 Moazzan 的方式自己搭。OpenSEO 按 MIT 许可证[开源](https://github.com/every-app/open-seo)。

Moazzan 之前在 2023 年底供职的代理公司里试过从零造 SEO 工具。两个开发者做了三个月，"结局很惨"。用 fork 的方式，他只需要搭 Importivity 需要的部分："每次我觉得需要什么，直接建就行。"[我们另一篇关于 Importivity 的文章](/blogs/replace-seo-agency-with-ai)讲了他搭建的其余部分。

我希望看到更多公司跑起他这样的 fork。用自己的 DataForSEO 账户自托管，可以省掉我们在数据上加收的 28%。托管和更新由你自己负责，Search Console 也需要你自己的 Google OAuth 客户端。[自托管指南](/docs/self-hosting)。

如果你在 fork 上做出了更好的东西，告诉我们。

## 常见问题

### OpenSEO 会锁定页面或回滚改动吗？

不会。OpenSEO 目前不原生编辑你的网站（已列入计划）。改动由你自己的代理完成，比如通过 [WordPress MCP 适配器](https://github.com/WordPress/mcp-adapter)或你网站的代码仓库，锁定和回滚是它从项目上下文里读到的规则。要在代码层面强制执行，就 fork OpenSEO。

### 这套每周循环消耗额度吗？

核心循环不消耗。Search Console 数据、项目上下文和报告都不消耗额度，已排名关键词和关键词研究消耗。托管版每月 10 美元，含 10 美元用量。[查看定价](/pricing)。
