import type { StrategyLibraryItem } from "@/lib/strategy-libraries";

/**
 * Simplified Chinese counterparts of the strategy library data in
 * `strategy-libraries.ts`. Every `href` points at the localized route under
 * /zh-cn/library; library names follow the wording used elsewhere on the
 * Chinese marketing pages (关键词研究、站点审计、排名追踪…).
 */

export const keywordResearchStrategiesZhCn: StrategyLibraryItem[] = [
  {
    title: "从对话里找种子词，不靠搜索量报表",
    description: "用客户已经在说的语言，从销售电话和支持工单里收集种子关键词。",
    href: "/zh-cn/library/keyword-research/seed-from-conversation",
  },
  {
    title: "什么是长尾关键词，以及怎么挖掘",
    description:
      "在 People Also Ask、自动补全和 Search Console 查询里找长尾关键词——这些地方你的页面本来就有排名。",
    href: "/zh-cn/library/keyword-research/long-tail-question-mining",
  },
  {
    title: "搜索意图分层（热／温／冷）",
    description: "动笔之前先按购买意愿给关键词分层，优先做高意图页面。",
    href: "/zh-cn/library/keyword-research/search-intent-mapping",
  },
  {
    title: "把关键词聚合成主题中心",
    description: "按意图分组关键词，搭出主题中心，同时不制造互相竞争的页面。",
    href: "/zh-cn/library/keyword-research/cluster-topical-hubs",
  },
  {
    title: "用 Search Console 做程序化挖掘",
    description: "用 MCP 找出 Search Console 里还有上升空间的查询和页面。",
    href: "/zh-cn/library/keyword-research/gsc-programmatic-discovery",
  },
  {
    title: "估算机会与回报",
    description: "投入之前，先估算一个关键词组的难度、流量区间和回本情景。",
    href: "/zh-cn/library/keyword-research/opportunity-sizing-forecasting",
  },
  {
    title: "Google 之外的意图（Pinterest、AI、LinkedIn）",
    description: "调研 Pinterest、LinkedIn 和 AI 助手上的需求。",
    href: "/zh-cn/library/keyword-research/intent-beyond-google",
  },
  {
    title: "把定位对应到真实需求",
    description: "检查你的品类用语和客户搜索的词是不是一回事。",
    href: "/zh-cn/library/keyword-research/positioning-to-demand",
  },
];

export const KEYWORD_RESEARCH_LIBRARY_ZH_CN = {
  name: "关键词研究",
  path: "/zh-cn/library/keyword-research",
};

export const COMPETITIVE_ANALYSIS_LIBRARY_ZH_CN = {
  name: "竞争分析",
  path: "/zh-cn/library/competitive-analysis",
};

export const competitiveAnalysisStrategiesZhCn: StrategyLibraryItem[] = [
  {
    title: "找出你真正的竞争对手",
    description:
      "和你共用 SERP 的域名，很少是战情板上的那几家公司。对比一组关键词，读出你实际在跟谁竞争。",
    href: "/zh-cn/library/competitive-analysis/find-your-real-competitors",
  },
  {
    title: "关键词差距分析：先减掉品牌词",
    description:
      "排名关键词列表里大部分是品牌词。两边都去掉品牌词，差距就变成一份简短、可执行的清单。",
    href: "/zh-cn/library/competitive-analysis/keyword-gap-analysis",
  },
  {
    title: "竞争对手流量估算有多准？",
    description:
      "读域名概览时，别被近义变体堆叠和另一个业务线的头条流量数字骗到。",
    href: "/zh-cn/library/competitive-analysis/competitor-traffic-estimates",
  },
  {
    title: "复制外链档案之前，先读懂它",
    description:
      "引用域、垃圾分数和失效链接，会告诉你对方的权重优势是真实的还是刷出来的。",
    href: "/zh-cn/library/competitive-analysis/backlink-gap-analysis",
  },
];

export const SITE_AUDIT_LIBRARY_ZH_CN = {
  name: "站点审计",
  path: "/zh-cn/library/site-audit",
};

export const siteAuditStrategiesZhCn: StrategyLibraryItem[] = [
  {
    title: "以修复收尾的技术 SEO 审计清单",
    description:
      "一次抓爬返回 1,180 条发现，真正要紧的只有 35 条。按严重程度排序、按成因分组，每个问题都附上可执行的修复。",
    href: "/zh-cn/library/site-audit/technical-seo-audit-checklist",
  },
  {
    title: "写一份客户真的会照做的审计报告",
    description:
      "六段式结构：每条发现都对应一个页面、一项成本和一个业务数字，外加哪些内容不该写进去。",
    href: "/zh-cn/library/site-audit/seo-audit-report-template",
  },
  {
    title: "索引膨胀：修复方式是删页面",
    description:
      "一个站点删掉五百万个页面后恢复了。在小站点上，同样的直觉通常只会浪费一个周末。如何判断你属于哪种情况。",
    href: "/zh-cn/library/site-audit/index-bloat",
  },
];

export const RANK_TRACKING_LIBRARY_ZH_CN = {
  name: "排名追踪",
  path: "/zh-cn/library/rank-tracking",
};

export const rankTrackingStrategiesZhCn: StrategyLibraryItem[] = [
  {
    title: "追踪哪些关键词，追多少个",
    description:
      "从 Search Console 挑 20 到 50 个词，绑定到能赚钱的页面，加入追踪前先算好成本。500 行的追踪表是一份没人看的报表。",
    href: "/zh-cn/library/rank-tracking/which-keywords-to-track",
  },
  {
    title: "Search Console 算排名追踪工具吗？免费数据的边界在哪",
    description:
      "Search Console 给的是跨搜索者和设备的平均值，近期数据还是初步的。对很多站点够用。怎么判断你的站点需要更多。",
    href: "/zh-cn/library/rank-tracking/search-console-vs-rank-tracker",
  },
  {
    title: "本地排名追踪：位置取决于搜索者站在哪",
    description:
      "相距三公里的九个点位，四家不同的商家排第一。为什么本地商家需要先建网格再上追踪。",
    href: "/zh-cn/library/rank-tracking/local-rank-tracking",
  },
  {
    title: "你的 CEO 愿意看的关键词排名报告",
    description:
      "先讲业务数字，把排名变动归成四类计数，解释三行数据，说明下一步。一页纸，每月一份。",
    href: "/zh-cn/library/rank-tracking/keyword-ranking-report",
  },
];

export const AI_AGENT_SEO_LIBRARY_ZH_CN = {
  name: "AI-Agent SEO",
  path: "/zh-cn/library/ai-agent-seo",
};

export const aiAgentSeoStrategiesZhCn: StrategyLibraryItem[] = [
  {
    title: "在你的 AI 助手里做 SEO：MCP 工作流",
    description:
      "接上一个服务器，你已经在用的助手就能在同一段对话里读 Search Console、取关键词数据、查排名。头五个提示词，以及那一行说明为什么仍然需要人来读输出的数据。",
    href: "/zh-cn/library/ai-agent-seo/run-seo-from-your-ai-assistant",
  },
  {
    title: "哪些交给自动化，哪些留给人：分诊规则",
    description:
      "定时排名检查不需要人盯着。往检查里加哪些关键词这类决定不是。分三层，不是两层。",
    href: "/zh-cn/library/ai-agent-seo/what-to-automate",
  },
  {
    title: "人在回路的内容：简报才是核心工作",
    description:
      "多数团队把这个循环跑反了。人写简报，模型起草，人来编辑，再加上两个能抓住「读起来人人一样」草稿的检查。",
    href: "/zh-cn/library/ai-agent-seo/human-in-the-loop-content",
  },
  {
    title: "技能、记忆与轨迹：让好的运行可以复现",
    description:
      "把工作流存成技能，给代理一份每次运行都会读的记忆，让它写下每一步。外加两个能抓住「自信但答错」的检查。",
    href: "/zh-cn/library/ai-agent-seo/skills-memory-and-the-trace",
  },
];

export const AI_VISIBILITY_LIBRARY_ZH_CN = {
  name: "AI 可见度",
  path: "/zh-cn/library/ai-visibility",
};

export const aiVisibilityStrategiesZhCn: StrategyLibraryItem[] = [
  {
    title: "AEO 实战手册：如何让 AI 推荐你",
    description:
      "从买家问 AI 的问题开始，到每周复查，七个步骤，贯穿 Bitwarden 的 72 条真实答案。再加上 AI 选择竞争对手的五个原因，以及每个原因对应的修法。",
    href: "/zh-cn/library/ai-visibility/aeo-playbook",
  },
];

export const LINK_BUILDING_LIBRARY_ZH_CN = {
  name: "外链建设",
  path: "/zh-cn/library/link-building",
};

export const linkBuildingStrategiesZhCn: StrategyLibraryItem[] = [
  {
    title: "外链审计：先按发现时间排，再按相关性排",
    description:
      "一个真实站点最新的三条外链，是一条赌场域名和两个卖链接的。真正起作用的链接在它们下面。如何在一小时内区分它们。",
    href: "/zh-cn/library/link-building/backlink-audit",
  },
  {
    title: "看引用域，不是外链数：真正推动排名的数字",
    description:
      "2,393 条外链、308 个引用域、其中 872 条来自站长自己运营的一个站点。为什么该报的是第二个数字。",
    href: "/zh-cn/library/link-building/referring-domains",
  },
  {
    title: "怎么获得外链：从已经吸引外链的页面出发",
    description:
      "一个来自 17 个域名外链的免费计算器，一个 270 条外链的公园清洁页面。没有一个是靠推销得来的。四个有据可查的获链打法。",
    href: "/zh-cn/library/link-building/how-to-get-backlinks",
  },
];
