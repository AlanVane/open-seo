---
title: "OpenSEO MCP 工具"
description: "你的 agent 通过 OpenSEO MCP 能做的一切，以及哪些工具消耗额度。"
---

OpenSEO MCP 提供一批 SEO 研究工作流工具：

- 研究关键词，带搜索量、难度和 CPC。
- 抓取关键词的实时 Google 自然搜索 SERP 结果。
- 按域名或页面找出确切的关键词、页面、排名、搜索量、CPC、意图和流量数据。
- 在一组给定关键词上对比 SERP 竞争对手。
- 搜索坐标附近的本地商家，按评分、评价数或认领状态过滤。
- 抓取一个 Maps 或 Local Finder SERP，需要时读取 Google Business 问答。
- 审计 Google Business Profile：品类、评分、营业时间、照片和认领状态。
- 收集 Google 评价（包括来自其他网站的评价）和 Google Business 帖子。
- 查询有效的 Google Business 品类 slug。
- 检查商家周围网格每个点上的 Google Maps 排名。
- 给关键词填充搜索量、难度、意图、CPC 和趋势数据。
- 列出 OpenSEO 项目里已存的关键词。
- 把有用的关键词存回 OpenSEO。
- 创建和运行排名跟踪器、增删关键词、修改跟踪器的计划或归档它，以及读取最新排名和排名历史。估算一次检查的费用免费；运行一次消耗额度；每日、每周或每月计划每次检查都消耗额度。
- 概括一个域名的自然搜索版图。
- 找出一个域名已有排名的关键词。
- 查看外链和引用域名概览数据。
- 在 ChatGPT 里探索一条提示词，或跨选定的 AI 模型对比回答和可用引用。默认 ChatGPT；未缓存的回答消耗额度。
- 用 ChatGPT 的回答和引用来源研究一个关键词的相关问题（消耗额度）。
- 增删 Prompt Research 里列出的关键词（免费，不消耗额度）。
- 配置 AI 提示词跟踪、预览费用、开始或暂停定时检查。
- 读取和导出已存的 AI 回答、趋势、引用和竞争对手出现记录，不消耗额度。
- 列出你已连 Google 账户能看到的 Search Console 站点和 Google Analytics 媒体资源，并把一个绑定到项目（免费，不消耗额度）。连接 Google 账户本身仍在 Settings > Integrations 里做。
- 读取第一方 Google Search Console 表现数据（点击、展示、CTR、排名）。
- 从项目当前活跃的分析提供商读取自然流量、着陆页、流量获取和转化。把这些指标和 Search Console 里排第 4 到 20 名的页面匹配。报告最多覆盖 731 天，不消耗额度。
- 检查具体 URL 的收录状态、抓取和 canonical（每次最多 10 个）。
- 告诉 Bing 和其他 IndexNow 搜索引擎，你网站上哪些页面新增、改动或删除了（免费，不消耗额度）。项目的密钥文件托管在你的网站上，见 Settings > Integrations。Google 不使用 IndexNow。
- 读取和更新项目的共享上下文：业务、目标、定位、写作偏好、竞争对手、重点页面和研究日志。读取时还会报告 Search Console 和 Google Analytics 是否已连接，以及最新报告（免费，不消耗额度）。
- 获取当前报告格式，在项目上保存和读取 HTML 报告（免费，不消耗额度）。新报告默认私有。托管版 OpenSEO 上，明确让 agent 用 `set_report_sharing`（`public: true`）发布，或撤销链接（`public: false`）。`get_report` 对已有公开链接返回 `report.shareUrl`，没有就返回 `null`。
- 列出项目的报告模板，把可复用的报告简报存到项目（免费，不消耗额度）。

连接 agent 见 [设置 OpenSEO MCP](/docs/mcp)。
