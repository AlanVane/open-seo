---
title: "排名跟踪"
description: "按计划跟踪你的网站在 Google 上对重点关键词的排名，并读取结果。"
---

排名跟踪检查你的网站在 Google 结果里对每个被跟踪关键词的排名，设备可选桌面、移动或两者，范围可选国家或城市。检查按计划运行，也可以手动启动，每次检查消耗额度。

## 设置跟踪器

不确定跟踪哪些关键词，或该跟踪多少个？先看[排名跟踪策略](/library/rank-tracking)。

1. 在项目侧栏的 My Site 下打开 **Rank Tracking**。
2. 点 **Add Domain**。
3. 填写表单：
   - **Target Domain：**要查排名的网站。
   - **Country** 和 **Language：**从项目的市场默认带入。
   - **Search Targeting：**选 **National** 覆盖全国，或选 **Local** 在该国搜索某个城市、县或地区。
   - **Devices：\*\***Mobile only**（默认）、**Desktop only** 或 **Desktop + Mobile\*\*。同时跟踪两种设备费用翻倍。
   - **Schedule：**见下文。
   - **Search Depth：**要翻看多少条结果，从前 10 到前 100。默认是前 40。低于该深度的排名查不到。
4. 点 **Add Domain**。
5. OpenSEO 会建议该域名已有排名的关键词，默认选中按流量排名的前 20 个。点 **Save Keywords** 保存，或点 **Skip** 自己添加。

以后要加关键词，打开跟踪器，点 **Add Keywords**，每行输一个。关键词默认按小写保存，勾选 **Match case** 才区分大小写。一个跟踪器最多容纳 1,000 个关键词（Pro 套餐 2,500 个，Max 套餐 5,000 个）。新关键词会立即检查，消耗额度。如果计划检查将在一小时内运行，它们会等那次检查。

需要挑选关键词的帮助，见 [Which keywords to track](/library/rank-tracking/which-keywords-to-track)。

## 安排检查计划

选项有 **Daily**、**Weekly**（默认）、**Monthly (end of month)** 和 **Manual only**。点计划旁边的 **change** 选择星期和时间，按你自己的时区。每日检查消耗的额度是每周检查的 7 倍。

想立即检查，打开跟踪器上的 **⋯** 菜单，选 **Check rankings**。对话框会显示覆盖的关键词数和设备数，以及最高费用。一次检查通常约一小时，最长 2 小时。手动启动检查不会改变计划。

以后要改任何设置，点跟踪器上的 **Configure**。

## 额度

设置跟踪器或启动检查之前，应用会显示一次检查的最高费用，你确认的是上限。设置表单显示每个关键词每次检查的价格，计划跟踪器还显示 50 个关键词一个月的费用。

每次检查每个关键词的最高费用：

| 搜索深度       | 单设备  | Desktop + Mobile |
| -------------- | ------- | ---------------- |
| Top 10         | $0.0046 | $0.0092          |
| Top 20         | $0.0080 | $0.0161          |
| Top 40（默认） | $0.0150 | $0.0299          |
| Top 100        | $0.0357 | $0.0714          |

例如，100 个移动端关键词按默认深度检查，一次最高 $1.50。每周检查，一个月最高 $6；每日检查，最高约 $45。含 `site:` 或 `intitle:` 这类搜索运算符的关键词，费用是 5 倍。

额度足够覆盖最高费用时检查才会启动。不够就不运行，计划检查也会跳过，直到你充值。

免费套餐可以设置跟踪器和关键词，但升级前不会运行任何检查。见[套餐、额度和计费](/docs/billing)。

## 读取结果

每个跟踪器显示一张表格，含每个关键词的排名位置、排名 URL、搜索量、关键词难度、CPC，以及页面上的 SERP 特性，比如 AI Overviews、People Also Ask 和 local packs。

- **Position** 显示变化，比如 "8 → 5"，对比基准由你选：**vs yesterday**、**vs last week**、**vs last month** 或 **vs 90 days ago**。"lost" 表示页面掉出了所跟踪的结果范围。
- **Desktop + Mobile** 跟踪器有切换设备的开关。
- **Position distribution** 图把关键词分进前 3、4 到 10、11 到 20 和更靠后几档，时间范围可选 30 天、90 天或全部。
- 完成两次完整检查后，切到 **History** 查看每个关键词最近 12 次检查的情况。
- 点关键词查看它的历史排名，或在 Google 上打开它的结果。
- 点星标固定关键词，固定的关键词排在最上面。
- 用 **Filters** 按关键词文本、位置、搜索量、难度或 CPC 筛选，用 **Export** 把行导出到 Google Sheets 或 CSV 文件。

### 标记为 "Not checked" 的关键词

有时 Google 对某个关键词不返回结果。该关键词显示为 **Not checked**，保留上次已知位置，跟踪器会提示 "Some keywords couldn't be checked."。

没被检查的关键词不等于丢了排名。汇报涨跌前，先确认最近一次检查覆盖了你在对比的关键词。想对自己的网站多一个参照，和 [Search Console](/docs/google-integrations) 对比，它显示 Google 实测的平均排名。[Rank tracking changes](/blogs/rank-tracking-changes) 解释了 OpenSEO 怎么处理不可靠的结果。

## 移除关键词或归档跟踪器

- **移除关键词：**在表格里选中它们，点 **Remove**。历史保留但不再显示。
- **归档跟踪器：**在 **Tracked Domains** 列表里点该行上的归档图标。计划检查停止，跟踪器隐藏，历史保留。重新添加同一域名即可找回关键词和历史。

## 用你的助手

连接 [OpenSEO MCP](/docs/mcp) 后，你的 agent 可以创建跟踪器、添加和移除关键词、固定关键词、免费估算检查费用、运行检查、读取排名和历史。它创建的跟踪器默认是手动、移动端、前 40 深度，除非你另有要求。通过 agent 添加关键词不会触发检查；运行检查前它会请你确认费用。改计划或归档跟踪器要在应用里操作。

排名报告模板见 [Keyword ranking report](/library/rank-tracking/keyword-ranking-report)。

## 自托管

自托管的排名跟踪用你自己的 DataForSEO 密钥，没有套餐和额度检查。一个跟踪器最多容纳 5,000 个关键词。计划运行方式相同。见[自托管](/docs/self-hosting)。
